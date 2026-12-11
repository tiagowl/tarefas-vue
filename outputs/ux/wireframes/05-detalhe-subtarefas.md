# Wireframe 05 — Detalhe da Tarefa e Subtarefas

> **Tela:** Drawer/Modal "Detalhe da tarefa"
> **User Stories:** US05 (criar), US06 (marcar/desmarcar), US07 (editar/excluir), US08 (status derivado)
> **Objetivo:** Gerenciar o progresso da tarefa sem perder o contexto, com status/barra recalculados em tempo real.

---

## 1. Wireframe — Detalhe (desktop, drawer lateral)

```
                                   ┌───────────────────────────────────────────┐
                                   │  Detalhe da tarefa                    ✕    │
                                   ├───────────────────────────────────────────┤
                                   │  Finalizar relatório mensal   ● Fazendo    │
                                   │  Revisar dados e enviar para a diretoria… │
                                   │  📅 12/12/2026                             │
                                   │                                           │
                                   │  Progresso                                 │
                                   │  ▓▓▓▓▓▓░░░░  2 de 3 subtarefas             │
                                   │                                           │
                                   │  Subtarefas                    [+ Adicionar]│
                                   │  ┌─────────────────────────────────────┐   │
                                   │  │ ☑ Coletar dados            ✎  🗑    │   │
                                   │  │ ☑ Revisar números          ✎  🗑    │   │
                                   │  │ ☐ Enviar para a diretoria  ✎  🗑    │   │
                                   │  └─────────────────────────────────────┘   │
                                   │                                           │
                                   ├───────────────────────────────────────────┤
                                   │  [ Editar tarefa ]              [ Fechar ] │
                                   └───────────────────────────────────────────┘
```

### Anotações
1. **Cabeçalho:** título, **badge de status derivado** e botão fechar.
2. **Metadados:** descrição (completa) e data.
3. **Progresso:** barra + "X de Y subtarefas concluídas".
4. **Lista de subtarefas:** checkbox (marcar/desmarcar), rótulo, ações editar/excluir.
5. **Adicionar subtarefa:** campo rápido inline ("Nova subtarefa…" + Enter/Adicionar).
6. **Rodapé:** "Editar tarefa" (abre modal 04) e "Fechar".

---

## 2. Adição rápida de subtarefa (inline)

```
  Subtarefas                                  [+ Adicionar]
  ┌───────────────────────────────────────────────────────┐
  │ + Nova subtarefa…                              [↵ add] │
  └───────────────────────────────────────────────────────┘
  ☑ Coletar dados            ✎  🗑
  ☑ Revisar números          ✎  🗑
  ☐ Enviar para a diretoria  ✎  🗑
```

- Campo sempre visível no fim da lista (ou botão que revela o campo).
- Enter adiciona e mantém o foco para adicionar a próxima (entrada em fluxo).
- Subtarefa vazia → validação leve, não cria.

---

## 3. Edição de subtarefa (inline)

```
  ☐ Enviar para a diretoria     [ Enviar p/ diretoria hoje ]  [✓] [✕]
```

- Edição vira input inline; salvar com Enter/✓; cancelar com Esc/✕.
- Não abre modal (mantém leveza).

---

## 4. Regra de status em tempo real (US08)

| Situação | Status exibido | Efeito visual |
|----------|----------------|---------------|
| 0 feitas | **A fazer** | Barra vazia; badge neutro/azul |
| 1..n-1 feitas | **Fazendo** | Barra parcial; badge em progresso |
| n feitas (n>0) | **Feita** | Barra cheia; badge de concluído; card riscado suavemente |
| Sem subtarefas | **A fazer** (padrão) *ou* concluível | **Pendente de decisão** (ver nota) |

- Recalcular **imediatamente** ao marcar/desmarcar, adicionar ou excluir subtarefa.
- Propagação para Lista e Kanban **sem reload** (fonte única no Pinia).

> **Nota:** o caso "sem subtarefas" tem dois desenhos alternativos prototipados. Até a decisão do stakeholder,
> adotar "A fazer" como default e **não** exibir checkbox de concluir tarefa no cabeçalho.

---

## 5. Estados da tela

| Estado | Comportamento |
|--------|--------------|
| Sem subtarefas | Estado vazio no bloco: "Nenhuma subtarefa ainda. Adicione a primeira." |
| Carregando subtarefas | Skeleton de linhas |
| Erro ao carregar/salvar | Mensagem inline + "Tentar novamente"; manter dados |
| Marcando (otimista) | Checkbox atualiza na hora; toast discreto; rollback se falhar |
| Muitas subtarefas | Scroll interno na lista; barra de progresso fixa no topo |

---

## 6. Responsividade

| Breakpoint | Layout |
|------------|--------|
| ≥ 1024px | Drawer lateral (direita) ~420–480px, página visível ao lado |
| 640–1023px | Drawer mais largo / modal quase cheio |
| < 640px | Tela cheia (full-screen sheet); rodapé fixo |

---

## 7. Acessibilidade

- Drawer com `role="dialog"` (ou região complementar), focus trap, Esc fecha.
- Checkbox de subtarefa com rótulo acessível (o texto da subtarefa).
- Barra de progresso com `role="progressbar"` + `aria-valuenow/min/max` e texto "2 de 3".
- Anunciar mudança de status via `aria-live="polite"` ("Status atualizado para Fazendo").
- Ações editar/excluir com `aria-label` contendo o texto da subtarefa.
- Ordem de foco: cabeçalho → descrição → progresso → adicionar → lista → rodapé.

---

## 8. Critérios de sucesso

- Marcar subtarefa atualiza status/barra de forma óbvia (H1, H3).
- Adicionar várias subtarefas em sequência é rápido (fluxo de entrada).
- Nenhuma perda de contexto ao gerenciar subtarefas (UX-N4).
