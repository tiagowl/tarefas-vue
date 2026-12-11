# Wireframe 01 — Layout Base e Navegação

> **Tela:** App Shell (header fixo) + área de conteúdo
> **User Stories:** US02, US09, US10, US11, US15
> **Objetivo:** Definir a estrutura persistente que hospeda Lista e Kanban, com controles de busca, filtro, ordenação e ação primária.

---

## 1. Wireframe — Desktop (≥ 1024px)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  ▣ tarefas          [ Lista | Kanban ]     🔎 Buscar tarefas…   + Nova tarefa │  ← Header fixo
├──────────────────────────────────────────────────────────────────────────────┤
│  Status: [Todas] [A fazer ●] [Fazendo ●] [Feitas ●]        Ordenar: [Data ▾]  │  ← Barra de controles
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│                                                                                │
│                         (Área de conteúdo — Lista ou Kanban)                   │
│                                                                                │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Anotações
1. **Logo/marca** (esquerda) — clicável, retorna ao estado inicial (view atual, filtros limpos? → **não** limpa por padrão; apenas rola ao topo).
2. **View Toggle** — controle segmentado `Lista | Kanban`; estado ativo evidente; preserva contexto ao trocar.
3. **Busca** — input com ícone e placeholder "Buscar tarefas…"; ícone "x" para limpar; busca incremental (debounce ~250 ms).
4. **Botão primário "+ Nova tarefa"** — sempre visível; abre modal de criação.
5. **Barra de controles** — filtro por status (chips) + ordenação (select). Em desktop pode ficar na mesma linha do header.

---

## 2. Wireframe — Mobile (< 640px)

```
┌───────────────────────────────┐
│ ▣ tarefas          [Lista|Kb] │
│ 🔎 Buscar tarefas…   [ + Nova ]│
├───────────────────────────────┤
│ [Todas][A fazer][Fazendo][Feitas]│  ← chips com scroll horizontal
│ Ordenar: [Data ▾]              │
├───────────────────────────────┤
│                                │
│      (Conteúdo empilhado)      │
│                                │
└───────────────────────────────┘
```

### Anotações mobile
- Header em **duas linhas**: marca + toggle; busca + botão.
- Chips de filtro com **scroll horizontal** (não quebram linha).
- "+ Nova tarefa" vira botão compacto (ícone + rótulo curto) ou FAB no canto, conforme espaço.
- A barra de controles **não** fica fixa (rola com a página) para liberar tela.

---

## 3. Hierarquia de informação (header)

| Nível | Elemento | Peso |
|-------|----------|------|
| 1 | Ação primária (+ Nova tarefa) | Máximo (cor de destaque) |
| 2 | Identidade do app + View Toggle | Alto |
| 3 | Busca | Alto (entrada frequente) |
| 4 | Filtro/Ordenação | Médio (secundário) |

---

## 4. Interações

| Elemento | Ação | Resultado |
|----------|------|-----------|
| View Toggle | Clicar Lista/Kanban | Alterna projeção **sem** perder busca/filtro/ordenação |
| Busca | Digitar | Filtra por nome (case-insensitive), incremental, com "x" para limpar |
| Chip de status | Clicar | Alterna filtro; combina com busca; chip ativo destacado |
| Ordenação | Selecionar | Reordena por data de salvamento (asc/desc) |
| + Nova tarefa | Clicar | Abre modal de criação (ver wireframe 04) |
| Marca | Clicar | Rola ao topo (não descarta filtros) |

### Estados do header
- **Busca ativa:** chip/indicador de termo + "x" visível.
- **Filtro ativo:** contador no chip e opção "Limpar filtros".
- **Combinação busca+filtro:** mostrar "Limpar tudo" quando houver qualquer critério ativo.

---

## 5. Responsividade

| Breakpoint | Comportamento do header |
|------------|-------------------------|
| ≥ 1024px | Tudo em uma linha; controles secundários alinhados à direita |
| 640–1023px | Busca inline; filtros podem recolher em "Filtros ▾" |
| < 640px | Duas linhas; chips com scroll; botão compacto |

---

## 6. Acessibilidade

- `header` semântico; `nav` para o toggle de visão com `aria-pressed`.
- Input de busca com `label` (visualmente oculto) e `aria-label`.
- Chips de filtro como `role="checkbox"`/botões com estado `aria-checked`.
- Toggle/segmented control navegável por setas.
- Ordem de foco: marca → toggle → busca → filtro → ordenação → nova tarefa → conteúdo.
- Alvo de toque ≥ 44×44px no mobile.

---

## 7. Critérios de sucesso da tela

- Usuário encontra busca e filtro sem instrução (H5).
- Alternar Lista/Kanban não perde contexto (H6).
- Ação "+ Nova tarefa" sempre alcançável em 1 clique/toque.
