# Wireframe 02 — Lista de Tarefas

> **Tela:** View Lista (default)
> **User Stories:** US02, US12 (+ US08, US09, US10, US11 no nível de card)
> **Objetivo:** Exibir tarefas de forma clara, com status/progresso à vista e paginação de 8 itens.

---

## 1. Wireframe — Desktop

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  Resumo:  ● A fazer 5   ● Fazendo 2   ● Feitas 8        Exibindo 1–8 de 15     │
├──────────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────────────────┐ │
│ │ [✓]  Nome da tarefa                                    ● Fazendo           │ │
│ │      Descrição curta da tarefa em uma ou duas linhas…                     │ │
│ │      ▓▓▓▓▓▓▓░░░  2/3 subtarefas         📅 12/12/2026     ✎ Editar  🗑     │ │
│ └──────────────────────────────────────────────────────────────────────────┘ │
│ ┌──────────────────────────────────────────────────────────────────────────┐ │
│ │ [ ]  Outra tarefa                                       ● A fazer           │ │
│ │      Descrição…                                                           │ │
│ │      ░░░░░░░░░░░  0/2 subtarefas        📅 15/12/2026     ✎ Editar  🗑     │ │
│ └──────────────────────────────────────────────────────────────────────────┘ │
│ ┌──────────────────────────────────────────────────────────────────────────┐ │
│ │ [✓]  Tarefa concluída                                   ● Feita            │ │
│ │      …                                                                    │ │
│ │      ▓▓▓▓▓▓▓▓▓▓  4/4 subtarefas         📅 08/12/2026     ✎ Editar  🗑     │ │
│ └──────────────────────────────────────────────────────────────────────────┘ │
│                                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│              ‹ Anterior     Página 1 de 2     Próxima ›                        │
└──────────────────────────────────────────────────────────────────────────────┘
```

> O checkbox `[✓]` à esquerda do card representa uma ação rápida de **concluir/expandir subtarefas**
> (a definir: marcar a tarefa inteira só é permitido se a regra "sem subtarefas" permitir). Por padrão,
> clicar no card abre o **Detalhe da tarefa** (wireframe 05).

---

## 2. Anatomia do Task Card

```
┌─────────────────────────────────────────────────────────┐
│ ┌──┐  Título da tarefa                    [ Status ]     │  ← linha 1: título + badge
│ │▣ │  Descrição (truncada em 2 linhas)…                 │  ← linha 2: descrição
│ └──┘  ▓▓▓▓▓░░░  2/3        📅 12/12/2026   ✎  🗑         │  ← linha 3: progresso + data + ações
└─────────────────────────────────────────────────────────┘
```

| Elemento | Regra |
|----------|-------|
| **Título** | 1 linha, truncar com tooltip se necessário |
| **Status badge** | Cor + rótulo (A fazer / Fazendo / Feita); consistente com Kanban |
| **Descrição** | Até 2 linhas, truncada com reticências |
| **Progresso** | Barra + "feitas/total subtarefas"; se 0 subtarefas, mostrar "Sem subtarefas" |
| **Data** | Formato local claro; destaque sutil se no passado/atrasada (se decisão confirmar) |
| **Ações** | Editar e Excluir; aparecem no hover (desktop) e sempre no mobile |
| **Clique no card** | Abre Detalhe da tarefa |

---

## 3. Resumo por status (topo)

- Chips/contadores clicáveis que funcionam como **filtro rápido** (reforça US10).
- Contagem reflete o dataset completo (não só a página).
- Estado ativo do chip sincronizado com o filtro do header.

---

## 4. Paginação (US12)

```
              ‹ Anterior     Página 1 de 2     Próxima ›
```

- **8 itens por página** (fixo no MVP).
- Mostrar "Exibindo X–Y de N".
- "Anterior"/"Próxima" desabilitados nas extremidades.
- Ao mudar busca/filtro/ordenação → volta para página 1.
- Preservar página ao abrir/fechar detalhe e ao voltar de edição.

---

## 5. Estados da tela

| Estado | Comportamento |
|--------|--------------|
| Carregando | Skeleton de 3–8 cards (ver wireframe 06) |
| Vazio (sem tarefas) | Empty state com CTA "Criar primeira tarefa" |
| Sem resultado (busca/filtro) | "Nenhuma tarefa encontrada" + "Limpar filtros" |
| Erro de carregamento | Mensagem + "Tentar novamente" |
| Muitas tarefas | Paginação; contadores no topo |

---

## 6. Responsividade

| Breakpoint | Card |
|------------|------|
| ≥ 640px | Linha 3 com progresso, data e ações lado a lado |
| < 640px | Data/progresso empilham; ações viram menu "⋯"; card ocupa largura total |

---

## 7. Acessibilidade

- Lista como `ul`/`li`; cada card é um item focável com rótulo acessível.
- Badge de status com **texto**, não apenas cor (não depender de cor).
- Barra de progresso com `role="progressbar"`, `aria-valuenow/min/max` e rótulo "2 de 3 subtarefas".
- Ações Editar/Excluir com `aria-label` ("Editar tarefa X", "Excluir tarefa X").
- Paginação como `nav` com rótulos claros; foco visível.

---

## 8. Critérios de sucesso

- Usuário entende status/progresso sem abrir a tarefa (H3).
- Encontra ação de editar/excluir intuitivamente.
- Paginação previsível e sem perda de contexto (US12).
