# Arquitetura do Sistema — tarefas-vue

> **Agente:** Arquiteto de Software
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas (tarefas + subtarefas + Kanban)
> **Etapas do template:** 1 — Analisar requisitos técnicos · 3 — Criar diagramas de arquitetura
> **Base:** `outputs/product-owner/*` (requirements, user-stories, backlog, acceptance-criteria), `outputs/ux/*`, `outputs/feature-suggester/tech-stack-suggestions.md`
> **Versão:** 1.0

---

## 1. Visão geral

O `tarefas-vue` é um **SPA client-first** construído em **Vue 3 + TypeScript**, com estado
centralizado em **Pinia**, estilização em **Tailwind CSS** e persistência via **Firebase
(Firestore + Auth anônima)**. O app é publicado na **Vercel** e entregue como **PWA**.

**Princípios arquiteturais**

1. **Fonte única de verdade** — o estado das tarefas vive no Pinia; Lista e Kanban são apenas
   projeções diferentes do mesmo dataset (RNF6).
2. **Status é derivado, nunca armazenado** — `status = f(subtarefas)` calculado em getters puros
   (E3 / US08). Elimina divergência entre views.
3. **Cliente enxuto, BaaS como backend** — sem servidor de longa duração no MVP; Firestore é a
   persistência. Serverless só entra para segredos/integrações futuras.
4. **Offline-first tolerante** — cache persistente do Firestore e atualização otimista para
   percepção imediata (RNF5), reconciliando via `onSnapshot`.
5. **Segurança por padrão** — Auth anônima + Security Rules por `uid`, mesmo em uso individual.
6. **Baixo custo** — free tier da Vercel + Firebase; volume moderado (centenas de tarefas).

**Estilo arquitetural:** camadas no frontend (apresentação → aplicação/estado → domínio →
infraestrutura) sobre uma arquitetura de **BaaS (Backend-as-a-Service)**.

---

## 2. Diagrama de contexto (C4 — Nível 1)

```mermaid
flowchart LR
    U(["Usuário<br/>(pessoa individual)"])
    SPA["tarefas-vue<br/>(SPA Vue 3 / PWA)"]
    VER["Vercel<br/>(hosting + CI/CD)"]
    FS["Cloud Firestore<br/>(persistência)"]
    AUTH["Firebase Auth<br/>(anônima)"]
    FUT["Integrações futuras<br/>(Serverless / IA / Web Push)"]

    U -->|"HTTPS (navegador/PWA)"| SPA
    VER -->|"serve estáticos"| SPA
    SPA -->|"SDK modular: ler/escrever"| FS
    SPA -->|"login anônimo (uid)"| AUTH
    FS -.->|"regras validam uid"| AUTH
    SPA -.->|"opcional (pós-MVP)"| FUT
```

| Elemento | Responsabilidade | Observação |
|----------|------------------|------------|
| **Usuário** | Gerencia suas tarefas | Uso individual; sem multiusuário no MVP |
| **SPA tarefas-vue** | UI, regras de domínio, orquestração de estado | Executa no navegador |
| **Vercel** | Hospedagem estática + deploy automático | Preview por branch |
| **Cloud Firestore** | Persistência de tarefas/subtarefas | Fonte durável |
| **Firebase Auth** | Identidade para regras de segurança | Anônima por padrão |
| **Futuro (opcional)** | IA, push, recorrência | Fora da fronteira do MVP |

---

## 3. Diagrama de containers (C4 — Nível 2)

```mermaid
flowchart TB
    subgraph Browser["Navegador do usuário"]
        SPA["SPA Vue 3 + Vite<br/>(TypeScript)"]
        PINIA[("Pinia Store<br/>(estado em memória)")]
        CACHE[("Cache persistente<br/>Firestore (IndexedDB)")]
        SW["Service Worker<br/>(PWA / vite-plugin-pwa)"]
        SPA <--> PINIA
        PINIA <--> CACHE
    end

    subgraph Firebase["Projeto Firebase"]
        FS[("Cloud Firestore")]
        AUTHS["Firebase Auth"]
    end

    VERCEL["Vercel<br/>static hosting"]

    VERCEL -->|"assets / build"| SPA
    SPA -->|"Firebase SDK (HTTPS/WebChannel)"| FS
    SPA -->|"signInAnonymously()"| AUTHS
    SW -.->|"precache shell"| SPA
```

| Container | Tecnologia | Responsabilidade |
|-----------|------------|------------------|
| SPA | Vue 3 + Vite + TS | Render, roteamento, interação |
| Store | Pinia | Estado de tarefas, filtros, UI |
| Cache | Firestore persistence (IndexedDB) | Leitura offline, fila de escrita |
| Service Worker | vite-plugin-pwa | Instalação, precache, offline shell |
| Firestore | Cloud Firestore | Persistência durável e sync |
| Auth | Firebase Auth (anônima) | Identidade para Security Rules |

---

## 4. Componentes do frontend (C4 — Nível 3)

Organização em **camadas**. A regra de dependência aponta sempre para baixo
(presentação → aplicação → domínio → infraestrutura); o domínio não conhece Vue nem Firebase.

```mermaid
flowchart TB
    subgraph Presentation["Apresentação (Vue)"]
        SHELL["AppShell / Header"]
        LIST["TasksListView"]
        KANBAN["KanbanView"]
        FORM["TaskFormModal"]
        DETAIL["TaskDetailDrawer<br/>(subtarefas)"]
        UI["Componentes UI<br/>TaskCard · StatusBadge · ProgressBar<br/>Pagination · Toast · EmptyState"]
    end

    subgraph Application["Aplicação / Estado (Pinia)"]
        TS["useTasksStore<br/>(CRUD, filtros, paginação)"]
        US["useUiStore<br/>(toasts, tema, modais)"]
        COMP["composables<br/>useTaskFilters · usePagination · useToast"]
    end

    subgraph Domain["Domínio (TS puro)"]
        STATUS["deriveStatus()<br/>(status derivado)"]
        VALID["validators<br/>(nome, data, descrição)"]
        MODEL["models/types<br/>Task · Subtask · Status"]
        SORT["sorters / filters"]
    end

    subgraph Infra["Infraestrutura (adapters)"]
        REPO["taskRepository<br/>(interface)"]
        FIREPO["firestoreTaskRepository"]
        AUTHADP["authService (anon)"]
        FB["firebase.ts<br/>(init SDK)"]
    end

    Presentation --> Application
    Application --> Domain
    Application --> REPO
    REPO -.->|"implementa"| FIREPO
    FIREPO --> FB
    AUTHADP --> FB
    Presentation --> UI
```

| Componente | Camada | Responsabilidade |
|------------|--------|------------------|
| `AppShell` | Apresentação | Header, toggle Lista/Kanban, busca/filtro/ordenação |
| `TasksListView` | Apresentação | Lista paginada (8 itens), ações por card |
| `KanbanView` | Apresentação | 3 colunas agrupadas por status derivado |
| `TaskFormModal` | Apresentação | Criar/editar tarefa + validação |
| `TaskDetailDrawer` | Apresentação | Detalhe + gestão de subtarefas + progresso |
| `useTasksStore` | Aplicação | Fonte única de verdade; ações de CRUD |
| `useUiStore` | Aplicação | Toasts, tema claro/escuro, estado de modais |
| `deriveStatus()` | Domínio | Função pura que calcula o status |
| `validators` | Domínio | Regras de validação de entrada |
| `taskRepository` | Infra (contrato) | Abstrai acesso a dados |
| `firestoreTaskRepository` | Infra (impl.) | Implementação Firestore + `onSnapshot` |
| `authService` | Infra | Login anônimo e `uid` |
| `firebase.ts` | Infra | Inicialização do SDK modular |

---

## 5. Fluxo de dados

### 5.1 Inicialização e leitura (subscribe)

```mermaid
sequenceDiagram
    participant U as Usuário
    participant V as View (Lista/Kanban)
    participant S as useTasksStore
    participant R as firestoreTaskRepository
    participant A as Firebase Auth
    participant F as Firestore

    U->>V: abre o app
    V->>S: bootstrap()
    S->>A: signInAnonymously()
    A-->>S: uid
    S->>R: watchTasks(uid)
    R->>F: onSnapshot(tasks)
    F-->>R: snapshot inicial
    R-->>S: Task[] (com subtasks)
    S-->>V: state reativo
    V-->>U: render (status via getters derivados)
    F-->>R: mudanças posteriores
    R-->>S: patch de estado
    S-->>V: re-render automático
```

### 5.2 Escrita (mutation + atualização otimista)

```mermaid
sequenceDiagram
    participant U as Usuário
    participant V as View
    participant S as useTasksStore
    participant R as firestoreTaskRepository
    participant F as Firestore

    U->>V: salva/edita/exclui
    V->>S: action (addTask/updateTask/...)
    S->>S: valida (domínio) + aplica estado otimista
    S-->>V: UI atualiza imediatamente
    S->>R: persist(uid, payload)
    alt sucesso
        R->>F: write
        F-->>R: onSnapshot confirma
        R-->>S: reconcile (remove marca otimista)
    else erro
        R-->>S: erro
        S->>S: rollback + toast de erro (US16)
    end
```

### 5.3 Derivação de status

```mermaid
flowchart LR
    SUB["Subtasks[]"] --> D{"deriveStatus()"}
    D -->|"0 concluídas"| TODO["A fazer"]
    D -->|"≥1 e nem todas"| DOING["Fazendo"]
    D -->|"todas (≥1)"| DONE["Feita"]
    D -->|"sem subtarefas"| TODO
    TODO & DOING & DONE --> GET["getter no Pinia<br/>(statusById)"]
    GET --> L["Lista"]
    GET --> K["Kanban"]
```

> O status **não é persistido**. É recalculado a cada mudança de subtarefa, garantindo
> consistência idêntica entre Lista e Kanban (RNF6 / US08 / US13).

---

## 6. Integrações externas

| Integração | Direção | Protocolo | Segredo? | MVP? |
|------------|---------|-----------|----------|------|
| Cloud Firestore | leitura/escrita | HTTPS / WebChannel (SDK) | Não (config pública) | Sim |
| Firebase Auth (anônima) | login | HTTPS (SDK) | Não | Sim |
| Vercel Hosting | entrega de assets | HTTPS | Não | Sim |
| Firebase Analytics / Sentry | telemetria | HTTPS | Chave pública/DNS | Opcional |
| Vercel Serverless Functions | chamadas pontuais | HTTPS | Sim (env vars) | Pós-MVP |
| IA (quebrar tarefa em subtarefas) | API | HTTPS | Sim | Pós-MVP |
| Web Push (lembretes) | notificação | Push API | Sim (VAPID) | Pós-MVP |

**Regra:** configuração do Firebase via **variáveis de ambiente** na Vercel; nunca versionar
chaves. Segredos de serverless/IA ficam **somente** no servidor, nunca no bundle.

---

## 7. Modelo de dados (Firestore)

**Estratégia:** subtarefas **embutidas** no documento da tarefa (ver ADR-004).

```mermaid
erDiagram
    USER ||--o{ TASK : possui
    TASK ||--|{ SUBTASK : contem

    USER {
        string uid PK
    }
    TASK {
        string id PK
        string nome
        string descricao
        string data "ISO yyyy-MM-dd"
        array  subtasks "Subtask[]"
        int    order
        string createdAt "ISO timestamp"
        string updatedAt "ISO timestamp"
    }
    SUBTASK {
        string id
        string nome
        bool   completed
        int    order
    }
```

**Caminho:** `users/{uid}/tasks/{taskId}`

```jsonc
{
  "nome": "Preparar apresentação",
  "descricao": "Slides do trimestre",
  "data": "2026-12-15",
  "order": 1,
  "createdAt": "2026-12-08T10:00:00.000Z",
  "updatedAt": "2026-12-08T10:30:00.000Z",
  "subtasks": [
    { "id": "s1", "nome": "Rascunho", "completed": true, "order": 1 },
    { "id": "s2", "nome": "Revisão", "completed": false, "order": 2 }
  ]
}
```

**Security Rules (referência):**

```js
function isOwner(uid) {
  return request.auth != null && request.auth.uid == uid;
}

match /users/{uid}/tasks/{taskId} {
  allow read, write: if isOwner(uid);
}
```

**Índices:** consultas ordenam por `createdAt` (data de salvamento) no cliente; volume moderado
dispensa índices compostos. Se a ordenação migrar para o servidor, criar índice em
`createdAt` (asc/desc).

---

## 8. Requisitos não funcionais → decisões arquiteturais

| RNF | Requisito | Como a arquitetura atende |
|-----|-----------|---------------------------|
| RNF1 | Vue 3 + Pinia + Tailwind | Stack padrão definida em `tech-stack.md` |
| RNF2 | Persistência no Firebase | Repositório Firestore + `onSnapshot` |
| RNF3 | Layout responsivo | Tailwind + breakpoints do `design-system` |
| RNF4 | Feedback de estados | `useUiStore` (toasts) + componentes de estado (US16) |
| RNF5 | Busca/filtro responsivos | Filtro/ordenação/paginação no cliente + debounce (~250 ms) |
| RNF6 | Consistência Lista × Kanban | Fonte única (Pinia) + status derivado (getter) |
| RNF7 | Acessibilidade | Componentes com ARIA, foco, contraste (ver guidelines) |
| — | Escalabilidade | BaaS horizontal; escopo single-user (centenas de tarefas) |
| — | Manutenibilidade | Camadas + repositório + TypeScript estrito |
| — | Segurança | Auth anônima + Security Rules por `uid` |

---

## 9. Riscos arquiteturais e mitigações

| ID | Risco | Impacto | Mitigação |
|----|-------|---------|-----------|
| AR1 | Divergência Lista × Kanban | Alto | Fonte única + status derivado (nunca persistido) |
| AR2 | Regra de tarefa sem subtarefas indefinida | Médio | Default provisório `todo` isolado em `deriveStatus` (ADR-012) |
| AR3 | Quotas/custos do Firestore | Médio | Evitar listeners globais; `onSnapshot` só na tela ativa; calcular no cliente |
| AR4 | Escrita offline conflitante | Médio | Persistência offline do Firestore + reconciliação via snapshot |
| AR5 | Regras de segurança abertas | Alto | Auth anônima obrigatória + regras por `uid` revisadas no S0 |
| AR6 | Acoplamento ao Firebase | Baixo | `taskRepository` abstrai a implementação (troca futura possível) |

---

## 10. Rastreabilidade (User Stories → arquitetura)

| US | Componentes / decisões |
|----|------------------------|
| US01–US04 | `TaskFormModal`, `useTasksStore`, `taskRepository` |
| US05–US07 | `TaskDetailDrawer`, submodelo `Subtask`, ações de store |
| US08 | `deriveStatus()` (domínio) + getter `statusById` |
| US09–US11 | `useTaskFilters` / sorters (cliente) |
| US12 | `usePagination` (8/página) |
| US13 | `KanbanView` (projeção por status derivado) |
| US14 | Repositório Firestore + `onSnapshot` + offline cache |
| US15 | `AppShell` + design system (Tailwind) |
| US16 | `useUiStore` (toasts) + EmptyState/Loading/Error |

---

## 11. Próximos passos

1. Revisar este documento com `frontend-dev` e `devops` antes do setup (S0).
2. Implementar `deriveStatus` e validadores como módulos de domínio testáveis.
3. Configurar Firebase (Auth anônima + Firestore + Rules) e variáveis na Vercel.
4. Seguir `tech-stack.md`, `design-patterns.md` e `development-guidelines.md`.
5. Registrar/validar decisões pendentes em `adr.md` (ADR-012 com stakeholder).
