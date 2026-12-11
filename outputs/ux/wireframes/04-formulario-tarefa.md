# Wireframe 04 — Formulário de Tarefa (Criar/Editar)

> **Tela:** Modal "Nova tarefa" / "Editar tarefa"
> **User Stories:** US01 (criar), US03 (editar), US04 (excluir — confirmação relacionada)
> **Objetivo:** Capturar nome, descrição e data com o mínimo de atrito e validação clara.

---

## 1. Wireframe — Modal (criar)

```
┌───────────────────────────────────────────────────────────────┐
│  Nova tarefa                                             ✕     │
├───────────────────────────────────────────────────────────────┤
│  Nome *                                                        │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Ex.: Finalizar relatório mensal                          │  │
│  └─────────────────────────────────────────────────────────┘  │
│  ⚠ Informe um nome para a tarefa.        ← erro inline         │
│                                                                │
│  Descrição                                                     │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Detalhe o que precisa ser feito…                         │  │
│  │                                                          │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                │
│  Data                                                          │
│  ┌──────────────────┐                                          │
│  │ dd/mm/aaaa    📅 │                                          │
│  └──────────────────┘                                          │
│                                                                │
├───────────────────────────────────────────────────────────────┤
│                                        [ Cancelar ]  [ Salvar ]│
└───────────────────────────────────────────────────────────────┘
```

### Anotações
1. **Campo Nome** — obrigatório, autofocus, contador/limite de caracteres (ex.: 120).
2. **Descrição** — textarea opcional (ex.: até 500 caracteres), autoexpansível.
3. **Data** — datepicker com máscara `dd/mm/aaaa`; padrão = hoje **ou** vazio (a confirmar com stakeholder). Sem datas no passado obrigatórias.
4. **Validação inline** — mensagem logo abaixo do campo, sem alert bloqueante.
5. **Rodapé** — `Cancelar` (secundário) e `Salvar` (primário). Salvar desabilitado durante envio.

---

## 2. Wireframe — Editar (mesmo modal, pré-preenchido)

```
┌───────────────────────────────────────────────────────────────┐
│  Editar tarefa                                           ✕     │
├───────────────────────────────────────────────────────────────┤
│  Nome *     [Finalizar relatório mensal                     ]  │
│  Descrição  [Revisar dados e enviar para a diretoria…       ]  │
│  Data       [12/12/2026 📅]                                    │
├───────────────────────────────────────────────────────────────┤
│                          [ Cancelar ]   [ Salvar alterações ] │
└───────────────────────────────────────────────────────────────┘
```

- Campos pré-preenchidos; foco inicial no Nome.
- Botão primário "Salvar alterações".
- Opcional: ação "Excluir" no rodapé (ghost/danger) — ver confirmação abaixo.

---

## 3. Confirmação de exclusão (US04)

```
┌───────────────────────────────────────────────┐
│  Excluir tarefa?                          ✕    │
├───────────────────────────────────────────────┤
│  A tarefa "Finalizar relatório mensal" e suas  │
│  subtarefas serão removidas. Esta ação não pode │
│  ser desfeita.                                  │
├───────────────────────────────────────────────┤
│                    [ Cancelar ]  [ Excluir ]   │  ← Excluir = danger
└───────────────────────────────────────────────┘
```

- Ação **destrutiva** com cor de perigo e descrição do impacto (inclui subtarefas).
- Nome da tarefa citado para evitar engano.
- Idealmente oferecer **Desfazer** via toast após excluir (soft delete/undo).

---

## 4. Validação e mensagens

| Campo | Regra | Mensagem |
|-------|-------|----------|
| Nome | Obrigatório, não vazio | "Informe um nome para a tarefa." |
| Nome | Limite de caracteres | "Máximo de X caracteres." (contador) |
| Data | Formato válido | "Informe uma data válida (dd/mm/aaaa)." |
| Data | (Se aplicável) não anterior a hoje | "A data não pode estar no passado." |
| Descrição | Limite | Contador; sem erro bloqueante |

- Validação no **blur** e no **submit** (não a cada tecla, para não irritar).
- Foco automático no primeiro campo inválido ao tentar salvar.

---

## 5. Estados do modal

| Estado | Comportamento |
|--------|--------------|
| Aberto (criar) | Campos vazios, Nome em foco |
| Aberto (editar) | Campos preenchidos |
| Inválido | Erros inline; botão Salvar ainda clicável (revela erros) |
| Salvando | Botão "Salvando…" + spinner; inputs desabilitados |
| Sucesso | Fecha + toast "Tarefa criada/atualizada" |
| Erro ao salvar | Mantém modal aberto + mensagem de erro + "Tentar novamente" |
| Fechar/cancelar | Se houver alterações, confirmar descarte ("Descartar alterações?") |

---

## 6. Responsividade

| Breakpoint | Layout |
|------------|--------|
| ≥ 640px | Modal centralizado, largura ~520px |
| < 640px | Bottom sheet / tela cheia; botões fixos no rodapé |

---

## 7. Acessibilidade

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` no título.
- **Foco preso** (focus trap) dentro do modal; Esc fecha (com confirmação se houver mudanças).
- Foco retorna ao botão que abriu o modal ao fechar.
- Labels associados por `for`/`id`; erros com `aria-describedby` e `aria-invalid`.
- Datepicker navegável por teclado.

---

## 8. Decisão pendente ligada à UX

- **Tarefa sem subtarefas:** o formulário pode ou não expor um controle "concluir diretamente". As duas variantes devem ser prototipadas (ver `prototypes/04-maquina-de-estados-status.md`) até a decisão do stakeholder.

---

## 9. Critérios de sucesso

- Criar tarefa em < 30 s com apenas 1 campo obrigatório (US01).
- Erros compreensíveis sem perda de dados digitados.
- Edição sem surpresas; exclusão com confirmação clara (US03/US04).
