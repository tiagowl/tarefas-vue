# Padrões de Design — tarefas-vue

> **Agente:** Arquiteto de Software
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Etapa do template:** 4 — Definir padrões de desenvolvimento (padrões de design)
> **Base:** `architecture-diagram.md`, `tech-stack.md`, `adr.md`
> **Versão:** 1.0

---

## 1. Visão geral

Os padrões abaixo existem para sustentar três invariantes do produto:

1. **Fonte única de verdade** (Lista × Kanban nunca divergem).
2. **Status derivado** (nunca armazenado/editado manualmente).
3. **Desacoplamento da infraestrutura** (Firestore atrás de um contrato).

Cada padrão indica **onde** é aplicado e **por quê**. Convenções de nomes e estrutura de pastas
ficam em `development-guidelines.md`.

---

## 2. Catálogo de padrões

| # | Padrão | Onde | Objetivo |
|---|--------|------|----------|
| P1 | Arquitetura em camadas | Todo o app | Separação de responsabilidades e dependências unidirecionais |
| P2 | Repository (Adapter) | `taskRepository` ↔ Firestore | Isolar persistência, permitir mocks/troca |
| P3 | Store + Single Source of Truth | Pinia `useTasksStore` | Estado único consumido por todas as views |
| P4 | Estado derivado (computed/getters) | Status, filtros, ordenação, paginação | Evitar duplicação e inconsistência |
| P5 | Função pura de domínio | `deriveStatus`, validators | Testável, sem efeitos colaterais |
| P6 | Atualização otimista + reconciliação | Ações de CRUD | Percepção imediata + verdade do servidor |
| P7 | Observer / subscribe | `onSnapshot` → store | Sincronização em tempo real |
| P8 | Composable | `useTaskFilters`, `usePagination`, `useToast` | Reuso de lógica reativa |
| P9 | Container / Presentational | Views vs. componentes UI | Views orquestram; componentes só renderizam |
| P10 | Factory | Criação de `Task`/`Subtask` | Garantir campos/ids/defaults consistentes |
| P11 | Facade | Serviços (`authService`, repository) | API simples para o resto do app |
| P12 | Máquina de estados (implícita) | Status derivado | Modelar transições A fazer ↔ Fazendo ↔ Feita |
| P13 | Resultado/erro explícito | Ações de store/repos | Tratar falhas sem exceções soltas na UI |

---

## 3. Detalhamento

### P1 — Arquitetura em camadas
- **Camadas:** Apresentação (Vue) → Aplicação/Estado (Pinia) → Domínio (TS puro) →
  Infraestrutura (Firestore/adapter).
- **Regra de dependência:** sempre para baixo. **Domínio não importa Vue nem Firebase.**
- **Benefício:** domínio testável isoladamente; UI substituível; infraestrutura trocável.

### P2 — Repository (Adapter)
Contrato estável que esconde o Firestore:

```ts
// domain/repositories/task-repository.ts
import type { Task } from '@/domain/models'

export interface TaskRepository {
  watch(uid: string, onChange: (tasks: Task[]) => void, onError: (e: unknown) => void): () => void
  create(uid: string, task: Task): Promise<void>
  update(uid: string, task: Task): Promise<void>
  remove(uid: string, taskId: string): Promise<void>
}
```

```ts
// infra/firestore/firestore-task-repository.ts
export class FirestoreTaskRepository implements TaskRepository {
  watch(uid, onChange, onError) {
    return onSnapshot(tasksCol(uid), s => onChange(s.docs.map(toTask)), onError)
  }
  // create/update/remove via setDoc/updateDoc/deleteDoc
}
```

- **Benefício:** testes com fake/in-memory; migração (ex.: Supabase) sem tocar na store/UI.
- **Regra:** **nenhum componente** importa `firebase/firestore` diretamente. *(ADR-011)*

### P3 — Store + Single Source of Truth
- `useTasksStore` guarda `tasksById` e concentra ações (`createTask`, `updateTask`,
  `deleteTask`, `addSubtask`, `toggleSubtask`, `updateSubtask`, `deleteSubtask`).
- **Lista e Kanban não têm estado próprio** de tarefas — ambas leem o mesmo store.
- **Benefício:** RNF6 garantido por construção.

### P4 — Estado derivado (getters)
```ts
// stores/tasks.ts (setup store)
const tasks = computed(() => Object.values(tasksById.value))

const tasksWithStatus = computed(() =>
  tasks.value.map(t => ({ ...t, status: deriveStatus(t.subtasks) }))
)

const filteredSorted = computed(() => {
  const term = search.value.trim().toLowerCase()
  let list = tasksWithStatus.value
  if (term) list = list.filter(t => t.nome.toLowerCase().includes(term))
  if (statusFilter.value !== 'all') list = list.filter(t => t.status === statusFilter.value)
  return sortByCreatedAt(list, sortOrder.value)
})

const pageCount = computed(() => Math.ceil(filteredSorted.value.length / PAGE_SIZE))
const pageItems = computed(() =>
  filteredSorted.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE)
)

const byStatus = computed(() => groupByStatus(tasksWithStatus.value)) // Kanban
```

- **Regra:** filtro/ordenação/paginação/status **não** são persistidos nem setados manualmente;
  são sempre `computed`. *(ADR-003 / ADR-009)*

### P5 — Função pura de domínio (status)
```ts
// domain/task-status.ts
export type Status = 'todo' | 'doing' | 'done'

export function deriveStatus(subtasks: readonly Subtask[]): Status {
  const total = subtasks.length
  if (total === 0) return 'todo' // default provisório (ADR-012)
  const done = subtasks.filter(s => s.completed).length
  if (done === 0) return 'todo'
  if (done === total) return 'done'
  return 'doing'
}
```

- **Sem dependências de framework** → testes unitários triviais (cenários da US08).
- Máquina de estados resultante: `todo → doing → done` e retornos ao desmarcar subtarefas (P12).

### P6 — Atualização otimista + reconciliação
- Ação aplica a mudança no estado imediatamente, persiste e reconcilia pelo snapshot.
- Em erro: **rollback** do estado otimista + toast (US16).
- **Benefício:** UI responsiva (RNF5) sem duplicar o status real do servidor.

```ts
async function toggleSubtask(taskId: string, subId: string) {
  const prev = tasksById.value[taskId]
  const next = toggleIn(prev, subId)         // pura
  tasksById.value[taskId] = next             // otimista
  try {
    await repo.update(uid, next)
  } catch (e) {
    tasksById.value[taskId] = prev           // rollback
    ui.toastError('Não foi possível salvar')  // feedback
  }
}
```

### P7 — Observer / subscribe
- `watch()` do repositório abre `onSnapshot` **na tela ativa** e retorna o `unsubscribe`.
- Cancelar no `onUnmounted`/troca de tela; evitar múltiplos listeners para a mesma coleção.
- **Fonte durável** = Firestore; **fonte de leitura** = store alimentado pelo snapshot.

### P8 — Composable
- `useTaskFilters()` — encapsula busca/filtro/ordenação (debounce ~250 ms).
- `usePagination(items, pageSize=8)` — página, total, próxima/anterior, `disabled` na última.
- `useToast()` — API curta para `success/error/info`.
- **Benefício:** lógica reativa reutilizável e testável, sem inchaço de componentes.

### P9 — Container / Presentational
- **Containers (Views):** acessam store/router, coordenam modais e ações.
- **Presentational:** `TaskCard`, `StatusBadge`, `ProgressBar`, `Pagination`, `EmptyState`.
  Recebem props, emitem eventos; **sem** acesso direto a Firestore.
- **Benefício:** componentes reutilizáveis entre Lista e Kanban.

### P10 — Factory
```ts
export function createSubtask(nome: string, order: number): Subtask {
  return { id: crypto.randomUUID(), nome, completed: false, order }
}
export function createTask(input: TaskInput): Task {
  const now = new Date().toISOString()
  return { id: crypto.randomUUID(), ...input, subtasks: [], order: 0,
           createdAt: now, updatedAt: now }
}
```
- Centraliza defaults (`completed:false`, timestamps, ids) e evita campos faltando.
- `crypto.randomUUID()` disponível em navegadores modernos (PWA alvo).

### P11 — Facade
- `authService.ensureUser()` esconde `signInAnonymously()` e expõe `uid`.
- `taskRepository` esconde detalhes do Firestore.
- **Benefício:** pontos únicos de integração, fáceis de mockar.

### P12 — Máquina de estados (implícita)
| De → Para | Gatilho |
|-----------|---------|
| todo → doing | marcar ≥ 1 subtarefa (sem ser todas) |
| doing → done | marcar a última subtarefa |
| doing → todo | desmarcar até 0 concluídas |
| done → doing | desmarcar 1 subtarefa |
| (0 subtarefas) | mantém `todo` (default provisório) |

- Materializada por `deriveStatus`; **não** há `status` armazenado nem transições manuais.

### P13 — Resultado/erro explícito
- Repositório/ações retornam `Promise<void>` e lançam erros mapeados; a store converte em
  feedback (toast) e estado (`error`/`loading`) — nunca `throw` cru dentro de template.
- Opcional: `type Result<T> = { ok: true; value: T } | { ok: false; error: AppError }` para
  fluxos que precisam de decisão na UI.

---

## 4. Anti-padrões proibidos

| Anti-padrão | Por que evitar |
|-------------|----------------|
| Persistir/editar `status` manualmente | Quebra a fonte única e a regra do PO (E3) |
| Chamar Firestore direto de componentes | Fere P2; dificulta teste e troca |
| Estado de tarefas duplicado na view | Lista × Kanban divergem (viola RNF6) |
| Listeners `onSnapshot` globais/múltiplos | Custo, vazamento de memória e dados duplicados |
| Lógica de negócio em templates | Difícil de testar; mistura de camadas |
| Prop drilling profundo | Preferir store/composable |
| `any` e supressões de tipo | Perde o valor do TypeScript |
| Mutar props em componentes filhos | Quebra fluxo unidirecional |

---

## 5. Rastreabilidade (padrões → requisitos)

| Requisito | Padrões |
|-----------|---------|
| RNF6 (consistência) | P3, P4, P12 |
| US08 (status automático) | P4, P5, P12 |
| US09–US12 (busca/filtro/ordenação/paginação) | P4, P8 |
| US13 (Kanban) | P3, P4, P9 |
| US14 (persistência) | P2, P6, P7, P11 |
| US16 (feedback) | P6, P13 |
| Manutenibilidade / testes | P1, P2, P5, P8, P11 |
