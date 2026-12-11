# Guia de Desenvolvimento — tarefas-vue

> **Agente:** Arquiteto de Software
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Etapa do template:** 4 — Definir padrões de desenvolvimento (estrutura, convenções, boas práticas)
> **Base:** `architecture-diagram.md`, `tech-stack.md`, `design-patterns.md`
> **Versão:** 1.0

---

## 1. Estrutura de código

```
tarefas-vue/
├── public/
│   └── icons/                     # ícones do PWA
├── src/
│   ├── main.ts                    # bootstrap (app, pinia, router, firebase)
│   ├── App.vue                    # AppShell + <router-view>
│   ├── router/
│   │   └── index.ts               # /tasks, /kanban
│   ├── domain/                    # TS puro — SEM Vue/Firebase
│   │   ├── models.ts              # Task, Subtask, Status, TaskInput
│   │   ├── task-status.ts         # deriveStatus()
│   │   ├── validators.ts          # regras de validação
│   │   ├── filters.ts             # filtro busca/status
│   │   ├── sorters.ts             # ordenação por data de salvamento
│   │   ├── factories.ts           # createTask(), createSubtask()
│   │   └── repositories/
│   │       └── task-repository.ts # contrato (interface)
│   ├── infra/
│   │   ├── firebase.ts            # init SDK modular + offline cache
│   │   ├── auth-service.ts        # signInAnonymously / uid
│   │   └── firestore/
│   │       ├── firestore-task-repository.ts
│   │       └── mappers.ts         # doc <-> Task
│   ├── stores/
│   │   ├── tasks.ts               # useTasksStore
│   │   └── ui.ts                  # useUiStore (toasts, tema, modais)
│   ├── composables/
│   │   ├── useTaskFilters.ts
│   │   ├── usePagination.ts
│   │   └── useToast.ts
│   ├── components/                # presentational (UI)
│   │   ├── ui/                    # Button, Input, Modal, Toast...
│   │   ├── tasks/                 # TaskCard, StatusBadge, ProgressBar
│   │   ├── layout/                # AppHeader, ViewToggle
│   │   └── states/                # EmptyState, Skeleton, ErrorState
│   ├── views/                     # containers
│   │   ├── TasksListView.vue
│   │   └── KanbanView.vue
│   ├── assets/
│   │   └── styles/                # tailwind.css + tokens
│   └── env.d.ts
├── tests/
│   ├── unit/                      # deriveStatus, validators, stores
│   └── e2e/                       # Playwright (opcional)
├── .env.example
├── tailwind.config.cjs
├── vite.config.ts
├── eslint.config.js
├── .prettierrc
└── package.json
```

**Regra de dependência:** `views/components → stores/composables → domain → (infra via contrato)`.
`domain/` **não** importa `vue`, `pinia` nem `firebase`.

---

## 2. Convenções de nomenclatura

| Elemento | Convenção | Exemplo |
|----------|-----------|---------|
| Componentes (arquivo) | PascalCase `.vue` | `TaskCard.vue` |
| Views | PascalCase + sufixo `View` | `TasksListView.vue` |
| Composables | `use` + camelCase `.ts` | `usePagination.ts` |
| Stores | `use` + PascalCase `.ts` | `useTasksStore` em `tasks.ts` |
| Funções/variáveis | camelCase | `deriveStatus`, `pageItems` |
| Tipos/interfaces | PascalCase | `Task`, `Subtask`, `Status` |
| Constantes | UPPER_SNAKE | `PAGE_SIZE`, `STATUS_LABELS` |
| Arquivos utilitários | kebab-case | `task-status.ts` |
| Módulos de infra | kebab-case | `firestore-task-repository.ts` |
| Props/emits | camelCase | `defineProps<{ task: Task }>()` |
| Eventos | kebab-case no template | `@toggle-subtask` |
| Campos Firestore | camelCase (consistente no app) | `createdAt`, `subtasks` |

- **Um componente por arquivo.** Nada de `index.vue` genérico.
- **Status** usa os literais `'todo' | 'doing' | 'done'` no código; rótulos PT-BR só na UI
  (`STATUS_LABELS`), nunca como valor de domínio.

---

## 3. Padrões de código (TypeScript + Vue)

### 3.1 TypeScript
- `strict: true`; proibido `any` (use `unknown` + narrowing; tipos precisos).
- Tipar props, emits, retornos de funções públicas e payloads do Firestore.
- Preferir `readonly`/`ReadonlyArray` em domínio; não mutar entradas de funções puras.
- Evitar `as` (type assertion); validar em fronteiras (dados do Firestore → mappers).

### 3.2 Componentes Vue
- **Composition API** + `<script setup lang="ts">`. **Sem Options API.**
- Ordem no SFC: `<script setup>`, `<template>`, `<style>` (estilo só quando Tailwind não cobre).
- Props declaradas com tipo; `emits` tipados; eventos no passado (`saved`, `deleted`).
- **Sem lógica de negócio no template** — use computed/handlers.
- Presentational não acessa store/repositório diretamente; recebe props e emite eventos.

```vue
<script setup lang="ts">
import type { Task } from '@/domain/models'
const props = defineProps<{ task: Task; status: 'todo' | 'doing' | 'done' }>()
const emit = defineEmits<{ (e: 'open', id: string): void }>()
</script>
```

### 3.3 Estilo (Tailwind)
- Usar tokens/papéis do `outputs/ux/design-system.md` (cores, espaçamento múltiplos de 4px).
- Classes condicionais via helper (`clsx`/função local); evitar strings gigantes repetidas.
- Componentes base em `components/ui/` para não duplicar padrões (Botão, Input, Modal).
- Garantir contraste AA e foco visível (RNF7).

---

## 4. Estado (Pinia)

- **Setup stores**; estado mínimo; **getters puros** para qualquer derivação.
- **Nunca** armazenar `status` — sempre derivar (`deriveStatus`).
- Ações são o **único** ponto que chama o repositório.
- Persistir apenas dados de domínio; filtros/ordenação/página são estado volátil de UI
  (podem ir na query string, não no Firestore).
- Ações devem ser **idempotentes** quando possível e tratar erro (rollback + toast).
- Reset limpo (`$reset` ou função) para testes.

---

## 5. Persistência (Firestore)

- Acesso **somente** via `taskRepository`; nenhum componente importa `firebase/firestore`.
- `onSnapshot` aberto na tela ativa e cancelado ao sair; um listener por coleção.
- Escritas usam `setDoc/updateDoc/deleteDoc`; `serverTimestamp()` para `updatedAt` quando
  aplicável, mantendo `createdAt` estável.
- Mapear documentos em `mappers.ts` (normaliza tipos, trata campos ausentes).
- Nunca confiar em dados do cliente: Security Rules validam `uid` e formato básico.

---

## 6. Tratamento de erros e feedback

Mapeamento direto com os critérios de aceitação (US16 / RNF4):

| Estado | Padrão |
|--------|--------|
| Loading inicial | Skeleton na lista/colunas |
| Salvando ação | Botão em estado `loading` (desabilita duplo clique) |
| Sucesso | Toast curto de confirmação |
| Vazio | `EmptyState` com CTA ("+ Nova tarefa") |
| Sem resultado (busca/filtro) | Mensagem "nenhum resultado" + limpar filtros |
| Erro de escrita/rede | Toast de erro + rollback do otimista + opção de tentar de novo |
| Erro de leitura | `ErrorState` com ação "recarregar" |

- Erros técnicos são logados (sem PII) e convertidos em mensagens amigáveis.
- Não usar `alert()`/`confirm()` nativos para fluxos do produto (usar componentes).
- Confirmação obrigatória em exclusões (tarefa e subtarefa).

---

## 7. Validação

- Regras centralizadas em `domain/validators.ts` (reutilizadas por formulário e store).
- **Tarefa:** `nome` obrigatório (não vazio, limite máximo definido), `descricao` opcional,
  `data` válida (ISO `yyyy-MM-dd`).
- **Subtarefa:** `nome` obrigatório.
- Validação no cliente deixa o botão de salvar desabilitado **e** exibe mensagem acessível;
  a store revalida antes de persistir (defesa em profundidade).
- Mensagens em PT-BR, próximas ao campo, ligadas por `aria-describedby`.

---

## 8. Acessibilidade (RNF7)

- HTML semântico; `button`/`form`/`label` corretos; não usar `div` clicável.
- Foco visível em todos os elementos interativos; ordem de tab lógica.
- Modais: focus trap, fechar com `Esc`, retornar foco ao gatilho.
- Kanban e status comunicados por **texto** (não só cor); contraste AA.
- Checkbox de subtarefa com rótulo associado; ações com `aria-label` quando só ícone.
- Alvos de toque ≥ 44px no mobile (alinhado ao UX).

---

## 9. Responsividade

- Breakpoints do design system: mobile `< 640px`, tablet `640–1024px`, desktop `≥ 1024px`.
- Mobile-first; Kanban adapta para scroll horizontal ou tabs de status.
- Lista centralizada (max ~960px); Kanban em largura total.
- Testar em 360px, 768px e 1280px no mínimo.

---

## 10. Performance

- Busca com **debounce ~250 ms** (RNF5); filtro/ordenação/paginação no cliente.
- `computed` para derivações (cache reativo); evitar recalcular em métodos de render.
- Code-splitting de rotas (`() => import(...)`); componentes grandes sob demanda.
- Imagens/ícones otimizados; ícones via `lucide-vue-next` (tree-shakeable).
- Não abrir listeners globais; `onSnapshot` só na tela ativa.
- Meta de percepção: busca/filtro < 300 ms (OB3).

---

## 11. Segurança

- Firebase config via env (`VITE_FIREBASE_*`); **nunca** versionar `.env` (usar `.env.example`).
- Segredos de serverless/IA ficam **no servidor**, nunca no bundle.
- Security Rules por `uid` + Auth anônima; revisar antes do primeiro dado real.
- Não logar dados sensíveis/PII; sanitizar conteúdo exibido (Vue já escapa por padrão — não
  usar `v-html` com dados do usuário).
- Dependências: revisar `npm audit` no CI; fixar versões de major.

---

## 12. Testes

| Nível | Ferramenta | O que cobrir |
|-------|------------|--------------|
| Unitário (domínio) | Vitest | `deriveStatus` (todos os cenários + sem subtarefas), validators, sorters, paginação |
| Store | Vitest | Ações CRUD, rollback otimista, getters (filtro+ordenação+página) |
| Componente | @vue/test-utils | Form (validação), TaskCard, Pagination |
| E2E (opcional MVP) | Playwright | Criar→subtarefas→status→recarregar (persistência) |

- **Meta de cobertura do domínio:** ~90%+ (é o núcleo das regras).
- Casos obrigatórios de `deriveStatus` (US08): 0 subtarefas → `todo`; nenhuma feita → `todo`;
  algumas feitas → `doing`; todas feitas → `done`.
- Comandos esperados: `npm run test`, `npm run test:unit`, `npm run test:e2e`.

---

## 13. Git, revisão e qualidade

**Branches:** `main` (protegida) · `feat/<slug>` · `fix/<slug>` · `chore/<slug>`.

**Commits:** Conventional Commits — `feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:`.

**Pipeline (obrigatório antes do merge):**
```bash
npm run type-check   # vue-tsc --noEmit
npm run lint         # eslint
npm run test:unit    # vitest run
npm run build        # vite build
```

**Checklist de PR:**
- [ ] Type-check, lint e testes verdes.
- [ ] Sem `any`/supressões novas.
- [ ] Status sempre derivado (sem campo `status` persistido).
- [ ] Nenhum acesso direto ao Firestore fora do repositório.
- [ ] Estados vazio/loading/erro tratados na tela afetada.
- [ ] Responsivo (360/768/1280) e acessível (teclado/contraste).
- [ ] Dados persistem após reload (quando aplicável).
- [ ] Critérios de aceitação da US atendidos.

---

## 14. Definition of Done (dev)

Uma entrega está pronta quando:
1. Implementa a US e passa em seus critérios de aceitação.
2. Domínio coberto por testes; store sem regressões.
3. Sem violação dos padrões (`design-patterns.md`) nem dos anti-padrões.
4. UI consistente com o design system, responsiva e acessível.
5. Persistência validada (salvar → recarregar).
6. Pipeline verde e revisão aprovada.

---

## 15. Setup local (referência)

```bash
npm install
cp .env.example .env          # preencher VITE_FIREBASE_*
npm run dev                   # Vite dev server
npm run type-check && npm run lint && npm run test:unit
```

- Usar **Firebase Emulator Suite** para desenvolvimento/teste sem tocar dados reais.
- Documentar qualquer decisão técnica nova em `adr.md` antes de implementar.
