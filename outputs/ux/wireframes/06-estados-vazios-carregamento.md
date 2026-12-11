# Wireframe 06 — Estados Vazios, Carregamento e Erro

> **Tela:** Estados transversais (Lista, Kanban, Detalhe)
> **User Stories:** US16 (feedback de estados), US14 (persistência/erro), US02 (vazio)
> **Objetivo:** Garantir feedback claro em todos os estados não-felizes, reduzindo ansiedade e orientando a próxima ação.

---

## 1. Estado vazio — Sem tarefas (Lista / Kanban)

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                         ┌───────────┐                         │
│                         │   ( ícone )│                        │
│                         └───────────┘                         │
│                                                              │
│                  Você ainda não tem tarefas                   │
│         Crie sua primeira tarefa para começar a organizar     │
│                      o seu dia.                               │
│                                                              │
│                   [ + Criar primeira tarefa ]                 │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

- Tom acolhedor, foco na ação primária.
- No Kanban, o empty state pode aparecer **por coluna** ("Nada por aqui") além do global.

---

## 2. Estado vazio — Sem resultado de busca/filtro

```
┌──────────────────────────────────────────────────────────────┐
│                     ( ícone de busca )                        │
│                                                              │
│                 Nenhuma tarefa encontrada                     │
│        Tente outro termo ou ajuste os filtros aplicados.      │
│                                                              │
│                   [ Limpar filtros ]                          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

- Diferenciar "vazio real" (sem tarefas) de "vazio por filtro" (há tarefas, mas nenhuma corresponde).
- Sempre oferecer caminho de saída ("Limpar filtros").

---

## 3. Estado vazio — Coluna do Kanban

```
┌───────────────────────────┐
│ ● Fazendo             (0)  │
├───────────────────────────┤
│                           │
│   Nada em andamento.      │
│   Marque uma subtarefa    │
│   para mover para cá.     │
│                           │
└───────────────────────────┘
```

- Microcopy educativa que reforça a regra de status derivado.

---

## 4. Carregamento — Lista (skeleton)

```
┌──────────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓        ░░░░░░░                          │ │  ← barra de título
│ │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░                             │ │  ← descrição
│ │ ░░░░░░░░░  ▓▓▓▓░░░      ░░░░░░░░                       │ │  ← progresso/data
│ └──────────────────────────────────────────────────────────┘ │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓        ░░░░░░░                          │ │
│ │ …                                                        │ │
│ └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

- Skeleton com **3–8 linhas** (aproximando o conteúdo real), sem spinner de tela cheia.
- Para Kanban: skeleton de 1–2 cards por coluna.
- Para detalhe: skeleton de linhas de subtarefa + cabeçalho.

### Regras de loading
- **Skeleton** para carga inicial e troca de página.
- **Spinner inline** em botões para ações pontuais (salvar, excluir).
- **Otimista** para marcar subtarefa (atualiza já; reconcilia depois).
- Evitar "flash" de skeleton para cargas < 200 ms (delay antes de exibir).

---

## 5. Erro — Falha de carregamento

```
┌──────────────────────────────────────────────────────────────┐
│                     ( ícone de alerta )                       │
│                                                              │
│            Não foi possível carregar suas tarefas             │
│      Verifique sua conexão e tente novamente.                │
│                                                              │
│                   [ Tentar novamente ]                        │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Erro — Falha ao salvar ação

```
┌──────────────────────────────────────────────────────────────┐
│  ⚠ Não foi possível salvar. Suas alterações foram mantidas.  │
│                                              [ Tentar de novo ]│
└──────────────────────────────────────────────────────────────┘
```

- Nunca descartar o que o usuário digitou.
- Mensagens em linguagem simples, sem códigos técnicos crus.
- Oferecer recuperação (retry) e, quando aplicável, modo offline com cache local.

---

## 6. Feedback de ação (toasts) — referência

| Ação | Toast |
|------|-------|
| Tarefa criada | "Tarefa criada." |
| Tarefa atualizada | "Tarefa atualizada." |
| Tarefa excluída | "Tarefa excluída. [Desfazer]" |
| Subtarefa marcada | (opcional) "Status: Fazendo" |
| Erro genérico | "Algo deu errado. Tente novamente." |

- Toasts no canto (desktop) / topo (mobile), auto-dismiss ~4 s, com ação quando útil (Desfazer).

---

## 7. Matriz estado × tela

| Estado | Lista | Kanban | Detalhe |
|--------|-------|--------|---------|
| Vazio real | Global | Global + por coluna | Bloco de subtarefas |
| Vazio por filtro | Global | Por coluna | — |
| Carregando | Skeleton de cards | Skeleton por coluna | Skeleton de linhas |
| Erro | Banner + retry | Banner + retry | Inline + retry |
| Sucesso | Toast | Toast | Toast + aria-live |

---

## 8. Acessibilidade dos estados

- Estados devem ser anunciados: região de status com `aria-live="polite"` (loading/erro/sucesso).
- Skeleton com `aria-busy="true"` no container e texto alternativo para leitores de tela.
- Ícones decorativos com `aria-hidden="true"`; mensagens sempre em **texto**.
- Erros associados ao contexto (campo/região) e focáveis para leitura.
- Não depender só de cor para indicar estado.

---

## 9. Critérios de sucesso

- Nenhum estado "em branco" sem explicação (US16).
- Usuário sempre sabe o que aconteceu e qual o próximo passo.
- Falhas permitem recuperação sem perda de dados (US14).
