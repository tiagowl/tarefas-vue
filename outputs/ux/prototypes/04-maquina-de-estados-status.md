# Protótipo 04 — Máquina de Estados do Status

> **Etapa do template:** 3 — Comportamento funcional (status derivado)
> **Objetivo:** Especificar a regra central do produto (status derivado das subtarefas), os movimentos no Kanban e os casos-limite, incluindo o caso pendente "tarefa sem subtarefas".
> **Base:** `requirements.md` (E3), `acceptance-criteria.md` (US08), `user-research.md` (H7/UX-N1)

---

## 1. Definição do status (fonte: PO)

| Condição das subtarefas | Status |
|-------------------------|--------|
| Nenhuma subtarefa concluída | **A fazer** |
| ≥ 1 concluída **e** nem todas concluídas | **Fazendo** |
| Todas concluídas (e existe ≥ 1) | **Feita** |
| **Nenhuma subtarefa** | **Pendente de decisão** |

> O status **nunca** é editado manualmente. É uma função pura:
> `status = f(subtarefas)`.

---

## 2. Função de derivação (pseudo-código)

```ts
type Status = 'todo' | 'doing' | 'done'

function derivedStatus(subtasks: Subtask[]): Status {
  const total = subtasks.length
  const done = subtasks.filter(s => s.completed).length
  if (total === 0) return 'todo'          // opção A (default provisório) — ver seção 6
  if (done === 0) return 'todo'
  if (done === total) return 'done'
  return 'doing'
}
```

- Implementar como **getter derivado** no Pinia (ex.: `getters.statusById`), sem armazenar status duplicado.
- Recalcular a cada mutação de subtarefa (add/edit/delete/toggle).

---

## 3. Máquina de estados (com subtarefas)

```
              todas concluídas
      ┌───────────────────────────────────────┐
      │                                       ▼
 ┌─────────┐  marca 1ª subtarefa      ┌──────────┐  conclui a última  ┌────────┐
 │ A FAZER │ ───────────────────────▶ │ FAZENDO  │ ─────────────────▶ │ FEITA  │
 └─────────┘                          └──────────┘                    └────────┘
      ▲                                    │   ▲                          │
      │        desmarca (volta a 0)        │   │ desmarca 1 (de todas)    │
      └────────────────────────────────────┘   └──────────────────────────┘
```

| De → Para | Gatilho |
|-----------|---------|
| A fazer → Fazendo | marcar ≥ 1 subtarefa (sem ser todas) |
| Fazendo → Feita | marcar a última subtarefa |
| Feita → Fazendo | desmarcar 1 subtarefa (ainda há outras feitas) |
| Fazendo → A fazer | desmarcar a(s) última(s) feita(s) até 0 |
| Feita → A fazer | desmarcar todas (ou remover todas as subtarefas) |
| Qualquer → A fazer | excluir todas as subtarefas |

### Efeito colateral em cada transição
- Atualiza **badge**, **barra de progresso** e **posição no Kanban** no mesmo tick.
- Dispara `aria-live` com o novo status ("Status atualizado para Fazendo").

---

## 4. Regras do Kanban (projeção)

| Status | Coluna |
|--------|--------|
| A fazer | A fazer |
| Fazendo | Fazendo |
| Feita | Feitas |

- Kanban é **projeção** do mesmo dataset; não é editável como fonte de verdade.
- Se houver drag & drop, ele deve **concluir/desmarcar subtarefas** ou ser apenas reordenação visual — **nunca** setar status direto (isso quebraria a regra derivada).
- Alternativa recomendada para mobile: **abas por status** (sem arrastar).

---

## 5. Casos-limite

| Caso | Comportamento (provisório) | Observação |
|------|----------------------------|------------|
| Tarefa **sem subtarefas** | Status = "A fazer" (opção A) | **Pendente** — ver seção 6 |
| Adiciona 1ª subtarefa a tarefa vazia | Permanece "A fazer" (0 feitas) | — |
| Exclui todas as subtarefas | Volta a "A fazer" | regra consistente |
| Adiciona subtarefa já concluída (se permitido) | Pode ir direto a "Fazendo"/"Feita" | depende de UX de criação |
| Marca/desmarca rapidamente | Otimista + debounce de persistência; estado final vence | evitar corrida |
| Falha de rede ao marcar | Rollback para estado anterior + toast de erro | consistência |
| Duas abas abertas | Reconciliar via listener do Firestore | evitar divergência |

---

## 6. Decisão pendente — tarefa sem subtarefas

Duas opções prototipadas; a decisão é do stakeholder (R1/H7).

### Opção A — "A fazer" até ganhar subtarefas *(default provisório)*
- **Prós:** regra única e previsível; força o uso de subtarefas.
- **Contras:** tarefa simples não pode ser concluída sem criar subtarefa (atrito).
- **UI:** sem checkbox de tarefa; CTA "Adicionar subtarefa" em destaque.

### Opção B — permitir concluir a tarefa diretamente
- **Prós:** atende tarefas triviais (ex.: "comprar pilhas").
- **Contras:** introduz um segundo caminho de status (estado "concluída sem subtarefas"), quebrando a pureza de `f(subtarefas)`.
- **UI:** checkbox no card/cabeçalho habilitado só quando `total === 0`; ao adicionar subtarefa, o status volta a ser derivado.

```
Opção B — modelo estendido:
  status = (total === 0) ? (manualDone ? 'done' : 'todo')
                         : derivarDasSubtarefas(subtarefas)
```

| Critério | Opção A | Opção B |
|----------|---------|---------|
| Simplicidade da regra | Alta | Média |
| Atende tarefas triviais | Baixa | Alta |
| Consistência lista×kanban | Alta | Alta (se bem implementado) |
| Risco de confusão | Baixo | Médio |

> **Recomendação UX (tentativa):** Opção B para uso pessoal, com UI explícita ("Concluir tarefa" só quando não há subtarefas). Validar no teste de usabilidade antes de congelar.

---

## 7. Contrato para implementação (handoff → frontend-dev)

- [ ] `derivedStatus(subtasks)` como função pura + getter no Pinia.
- [ ] Nenhum campo `status` persistido como verdade (opcional cache somente leitura).
- [ ] Recalcular em `addSubtask`, `toggleSubtask`, `editSubtask`, `deleteSubtask`, `deleteTask`.
- [ ] Kanban lê o mesmo getter; sem lógica paralela.
- [ ] `aria-live` ao mudar status.
- [ ] Testes unitários cobrindo a matriz da seção 3 e os casos-limite da seção 5.
- [ ] Documentar a decisão de "sem subtarefas" (A/B) assim que aprovada.

---

## 8. Critérios de aceitação (espelham US08)

- 0 feitas → "A fazer" · algumas → "Fazendo" · todas → "Feita".
- Atualização imediata ao marcar/desmarcar.
- Status idêntico na lista e no Kanban.
- Recuperação após reload mantém o status coerente (derivado dos dados persistidos).
