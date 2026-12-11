# Wireframes — tarefas-vue

> **Agente:** UX Designer
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Etapa do template:** 2 — Criar wireframes (fluxo de navegação, hierarquia, interações, responsividade)
> **Base:** `user-research.md` + artefatos do Product Owner
> **Fidelidade:** Baixa/média (estrutura e hierarquia, sem cor final)

---

## 1. Arquitetura da Informação

```
tarefas-vue (single page)
│
├── App Shell (Header fixo)
│   ├── Logo / Marca
│   ├── Toggle de visão: [Lista] [Kanban]
│   ├── Busca por nome
│   ├── Filtro por status (A fazer · Fazendo · Feita)
│   ├── Ordenação por data de salvamento
│   └── Botão primário: "+ Nova tarefa"
│
├── View: Lista (default)
│   ├── Resumo por status (chips/contadores)
│   ├── Lista de tarefas (cards)
│   │   └── Ação por card: editar · excluir · abrir subtarefas
│   └── Paginação (8 itens/página)
│
├── View: Kanban
│   ├── Coluna "A fazer"
│   ├── Coluna "Fazendo"
│   ├── Coluna "Feitas"
│   └── Cards arrastáveis (drag & drop opcional)
│
├── Modal: Criar/Editar tarefa (nome, descrição, data)
└── Drawer/Modal: Detalhe da tarefa
    ├── Dados da tarefa
    └── Gestão de subtarefas (adicionar, marcar, editar, excluir)
```

**Princípio de fonte única:** lista e Kanban leem o **mesmo estado** (Pinia) — o que muda é só a projeção visual.

---

## 2. Fluxo de navegação (mapa)

```
                 ┌──────────────────────────────┐
                 │        App Shell (header)      │
                 └───────────────┬──────────────┘
        ┌────────────────────────┼────────────────────────┐
        │                        │                         │
   [Toggle Lista]          [Busca/Filtro/Ord.]        [+ Nova tarefa]
        │                        │                         │
   ┌────▼─────────┐       filtra/ordena            ┌───────▼────────┐
   │  View Lista  │◀───── (mesmo dataset) ────────▶│ Modal Tarefa   │
   │  + Paginação │                                  │ (criar/editar) │
   └────┬─────────┘                                  └───────┬────────┘
        │ abrir card                                         │ salvar
        ▼                                                    │
   ┌──────────────────┐   marcar subtarefa     ┌─────────────▼────────┐
   │ Detalhe Tarefa   │ ─────────────────────▶ │ Status recalculado    │
   │ + Subtarefas     │ ◀───────────────────── │ (A fazer/Fazendo/Feita)│
   └──────────────────┘                        └──────────┬───────────┘
        │ alterna visão                                  │ reflete
        ▼                                                ▼
   ┌──────────────────────────────────────────────────────────────┐
   │                         View Kanban                            │
   │  A fazer           Fazendo             Feitas                  │
   │  (mesmo dataset, agrupado por status derivado)                 │
   └──────────────────────────────────────────────────────────────┘
```

**Regras de navegação**
- Toggle Lista ↔ Kanban **preserva** busca, filtro, ordenação e o item aberto.
- Criar/editar/excluir sempre retorna ao contexto anterior (view + página).
- Detalhe da tarefa é acessível por clique no card (qualquer view).
- Toda ação destrutiva passa por confirmação.

---

## 3. Grid, layout e breakpoints

| Breakpoint | Largura | Layout da lista | Layout do Kanban | Header |
|------------|---------|-----------------|------------------|--------|
| **Mobile** | < 640px | 1 coluna, cards empilhados | Colunas em swipe horizontal (ou tabs de status) | Header 2 linhas; busca em linha própria |
| **Tablet** | 640–1024px | 1–2 colunas | 3 colunas comprimidas, scroll horizontal | Busca inline, filtros recolhíveis |
| **Desktop** | ≥ 1024px | Lista centrada (max ~960px) | 3 colunas fixas lado a lado | Tudo em uma linha |

- Container máximo para a lista: ~960px, centralizado, para leitura confortável.
- Kanban ocupa largura total com 3 colunas iguais e gap consistente.
- Espaçamento base: múltiplos de 4px (ver `design-system.md`).

---

## 4. Inventário de componentes de tela

| Componente | Aparece em |
|------------|-----------|
| App Shell / Header | Todas as views |
| View Toggle (segmented) | Header |
| Search Input | Header |
| Status Filter (chips/select) | Header |
| Sort Control | Header |
| Task Card | Lista, Kanban |
| Status Badge | Task Card, Detalhe |
| Progress Bar | Task Card, Detalhe |
| Button (primary/secondary/ghost/danger) | Global |
| Modal / Drawer | Criar/editar tarefa, Detalhe |
| Form Field (input, textarea, date) | Modal tarefa |
| Subtask Row (checkbox + label + ações) | Detalhe |
| Pagination | Lista |
| Toast | Global |
| Empty State / Skeleton / Error State | Lista, Kanban, Detalhe |

---

## 5. Índice dos wireframes

| Arquivo | Tela / Tema |
|---------|-------------|
| [01-layout-base-e-navegacao.md](01-layout-base-e-navegacao.md) | App shell, header, toggle de visão, busca/filtro/ordenação |
| [02-lista-de-tarefas.md](02-lista-de-tarefas.md) | Lista de tarefas + card + paginação |
| [03-kanban.md](03-kanban.md) | Quadro com 3 colunas e cards |
| [04-formulario-tarefa.md](04-formulario-tarefa.md) | Modal de criar/editar tarefa + validação |
| [05-detalhe-subtarefas.md](05-detalhe-subtarefas.md) | Detalhe da tarefa + gestão de subtarefas + progresso |
| [06-estados-vazios-carregamento.md](06-estados-vazios-carregamento.md) | Estados vazios, loading (skeleton), erro, sem-resultado |

---

## 6. Princípios de wireframe aplicados

1. **Hierarquia clara:** título da tarefa > status/progresso > data > ações.
2. **Ações primárias visíveis:** "+ Nova tarefa" sempre acessível no header.
3. **Densidade controlada:** 8 itens/página, cards respiráveis, sem poluição.
4. **Feedback em toda ação:** hover/focus, estados de salvar, toasts.
5. **Mobile-first:** alvos de toque ≥ 44px; Kanban adaptado a telas pequenas.
6. **Acessível por teclado:** ordem de foco lógica; foco visível; rótulos ARIA.

---

## 7. Rastreabilidade (wireframe × US)

| Wireframe | User Stories |
|-----------|--------------|
| 01 Layout e navegação | US02, US09, US10, US11, US15 |
| 02 Lista de tarefas | US02, US12 |
| 03 Kanban | US13 |
| 04 Formulário tarefa | US01, US03, US04 |
| 05 Detalhe/subtarefas | US05, US06, US07, US08 |
| 06 Estados | US16, US14 |
