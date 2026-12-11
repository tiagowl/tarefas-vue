# Wireframe 03 — Quadro Kanban

> **Tela:** View Kanban
> **User Stories:** US13 (+ US08, US06)
> **Objetivo:** Visualizar o fluxo de trabalho em 3 colunas, com posicionamento automático pelo status derivado.

---

## 1. Wireframe — Desktop (≥ 1024px)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  [ Lista | Kanban ]     🔎 Buscar…     Filtros: [Todas][A fazer][Fazendo][Feitas]  + Nova │
├───────────────────────┬───────────────────────┬───────────────────────────────┤
│ ● A fazer         (5) │ ● Fazendo         (2) │ ● Feitas                  (8) │
├───────────────────────┼───────────────────────┼───────────────────────────────┤
│ ┌───────────────────┐ │ ┌───────────────────┐ │ ┌───────────────────────────┐ │
│ │ Nome da tarefa    │ │ │ Nome da tarefa    │ │ │ Tarefa concluída          │ │
│ │ desc…  0/2  📅    │ │ │ desc…  2/3  📅    │ │ │ desc…  4/4  📅            │ │
│ └───────────────────┘ │ └───────────────────┘ │ └───────────────────────────┘ │
│ ┌───────────────────┐ │ ┌───────────────────┐ │ ┌───────────────────────────┐ │
│ │ Outra tarefa      │ │ │ Em andamento…     │ │ │ Outra feita…              │ │
│ └───────────────────┘ │ └───────────────────┘ │ └───────────────────────────┘ │
│        ⋮              │        ⋮              │        ⋮                       │
│   (scroll vertical)   │   (scroll vertical)   │   (scroll vertical)           │
└───────────────────────┴───────────────────────┴───────────────────────────────┘
```

### Anotações
1. **3 colunas fixas** e de **mesma largura** com gap consistente.
2. **Cabeçalho de coluna** com cor/indicador de status, rótulo e **contador** de itens.
3. **Scroll vertical por coluna** (independente) — evita página infinitamente longa (R4/UX-N8).
4. **Card compacto**: título, trecho de descrição, progresso (mini), data. Ações no hover/menu.
5. Clique no card abre **Detalhe da tarefa**.

---

## 2. Regra de posicionamento (fonte única)

| Status derivado | Coluna |
|-----------------|--------|
| Nenhuma subtarefa feita | **A fazer** |
| Algumas feitas (nem todas) | **Fazendo** |
| Todas feitas | **Feitas** |

> O Kanban **não** permite mover manualmente entre colunas como fonte de verdade: o status é derivado das
> subtarefas. O "arrastar" (opcional) só pode **marcar/desmarcar subtarefas** ou é apenas reordenação visual —
> nunca editar status diretamente. (Ver `prototypes/04-maquina-de-estados-status.md`.)

---

## 3. Interações

| Ação | Resultado |
|------|-----------|
| Marcar subtarefa (no detalhe) | Card move de coluna automaticamente (com animação) |
| Clicar no card | Abre Detalhe da tarefa |
| Hover no card | Revela Editar/Excluir + leve elevação |
| Filtrar/buscar | Colunas mostram apenas cards correspondentes; contadores ajustam |
| Nova tarefa | Cria (status "A fazer" por padrão) e surge na coluna correta |

### Feedback de movimento
- Ao mudar de coluna, o card faz transição suave (fade/slide) e um toast discreto confirma ("Tarefa movida para Fazendo").
- Estado da coluna vazia: mensagem local ("Nada em andamento").

---

## 4. Estados da tela

| Estado | Comportamento |
|--------|--------------|
| Carregando | Skeleton de cards por coluna |
| Coluna vazia | Mensagem curta no corpo da coluna |
| Quadro totalmente vazio | Empty state global com CTA "Criar primeira tarefa" |
| Sem resultado de filtro | Cada coluna informa "Nenhum resultado" |
| Erro | Banner de erro + "Tentar novamente" |

---

## 5. Responsividade

| Breakpoint | Layout |
|------------|--------|
| ≥ 1024px | 3 colunas lado a lado |
| 640–1023px | 3 colunas com **scroll horizontal**; snap por coluna |
| < 640px | **Abas por status** (A fazer / Fazendo / Feitas) OU swipe horizontal entre colunas |

### Mobile — opção por abas (recomendada)
```
┌───────────────────────────────┐
│ [A fazer 5][Fazendo 2][Feitas 8]│  ← tabs
├───────────────────────────────┤
│ ┌───────────────────────────┐ │
│ │ Card…                     │ │
│ └───────────────────────────┘ │
│ ┌───────────────────────────┐ │
│ │ Card…                     │ │
│ └───────────────────────────┘ │
└───────────────────────────────┘
```

---

## 6. Acessibilidade

- Estrutura com headings por coluna (`h2`) e listas (`ul`/`li`).
- Contadores anunciados ("Coluna Fazendo, 2 tarefas").
- Se houver drag & drop, oferecer **alternativa por teclado** (botões "mover" ou edição via subtarefas) — obrigatório.
- Contraste do cabeçalho de coluna e dos badges adequado (WCAG AA).
- Foco visível ao navegar entre cards e colunas.

---

## 7. Critérios de sucesso

- Usuário entende o fluxo A fazer → Fazendo → Feitas (H2).
- Movimentação automática é perceptível e confiável (H1).
- Colunas permanecem utilizáveis com muitos itens (UX-N8).
