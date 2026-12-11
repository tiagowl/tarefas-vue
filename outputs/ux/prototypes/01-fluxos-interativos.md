# Protótipo 01 — Fluxos Interativos

> **Etapa do template:** 3 — Interações funcionais
> **Objetivo:** Descrever, passo a passo, o comportamento de cada fluxo principal, com gatilhos e resultados.

---

## Convenções

- **[Gatilho]** = ação do usuário/sistema que inicia o passo.
- **→** = resultado esperado.
- **⌛** = estado assíncrono/loading.
- **✓/⚠** = feedback de sucesso/erro.

---

## Fluxo A — Criar tarefa (US01)

1. **[Gatilho]** Clique em "+ Nova tarefa" (header) ou CTA do empty state.
   → Abre modal "Nova tarefa"; foco no campo Nome; fundo escurecido; `aria-modal`.
2. **[Gatilho]** Usuário digita Nome, (opcional) Descrição e Data.
   → Validação leve no blur; contador de caracteres.
3. **[Gatilho]** Clique em "Salvar".
   → Se inválido: mostra erros inline e foca o primeiro campo inválido (fim do fluxo).
   → Se válido: botão vira "Salvando…" ⌛; inputs desabilitados.
4. **[Resultado]** Persistência ok.
   → Modal fecha; toast "Tarefa criada."; nova tarefa aparece na **ordem atual** (lista) e na coluna **A fazer** (Kanban).
5. **[Resultado]** Falha ao salvar.
   → Modal permanece aberto; mensagem de erro; "Tentar novamente"; dados preservados.

**Regras**
- Nome é o único campo obrigatório.
- Sem subtarefas no momento da criação → status inicial = "A fazer".
- Fechar com alterações pede confirmação de descarte.

---

## Fluxo B — Editar tarefa (US03)

1. **[Gatilho]** Editar no card (hover) ou "Editar tarefa" no detalhe.
   → Abre modal pré-preenchido ("Editar tarefa"); foco no Nome.
2. **[Gatilho]** Altera campos e "Salvar alterações".
   → Estado "Salvando…" ⌛.
3. **[Resultado]** ✓ Toast "Tarefa atualizada."; card e detalhe atualizados; sem recarregar.
4. **[Resultado]** ⚠ Falha → mantém modal; retry; dados preservados.
5. **[Gatilho]** Cancelar.
   → Se houve mudanças: confirma "Descartar alterações?"; senão fecha direto.

**Regra:** edição **não** altera status derivado (status depende só de subtarefas).

---

## Fluxo C — Excluir tarefa (US04)

1. **[Gatilho]** Excluir no card / detalhe.
   → Abre confirmação citando o nome e o impacto ("e suas subtarefas serão removidas").
2. **[Gatilho]** "Excluir" (danger).
   → ⌛ remoção; itens desaparecem da lista e do Kanban.
3. **[Resultado]** ✓ Toast "Tarefa excluída." **com "Desfazer"** (janela ~5 s).
4. **[Gatilho]** "Desfazer".
   → Restaura tarefa (e subtarefas) ao estado anterior.
5. **[Gatilho]** Cancelar na confirmação → nada acontece.

**Regra:** exclusão é soft-por-janela (undo); após o prazo, confirmar no Firestore.

---

## Fluxo D — Adicionar subtarefa (US05)

1. **[Gatilho]** Abrir detalhe da tarefa → campo "Nova subtarefa…" (fim da lista) ou "+ Adicionar".
2. **[Gatilho]** Digita e pressiona **Enter** (ou ✓).
   → Subtarefa adicionada ao fim; campo limpo e **refocado** (entrada em fluxo).
3. **[Resultado]** Status recalculado (ver Fluxo F); progresso atualizado.

**Regras**
- Vazio não cria; mensagem leve.
- Enter salva; Esc cancela a linha.

---

## Fluxo E — Marcar/desmarcar subtarefa (US06)

1. **[Gatilho]** Clique no checkbox (ou Space quando focado).
   → Atualização **otimista** imediata (check aparece já); barra e status recalculam.
   → Se vira todas-feitas: animação sutil + badge "Feita".
2. **[Resultado]** ✓ Persistência ok → nada extra (silencioso) ou toast discreto de status.
3. **[Resultado]** ⚠ Falha → rollback do check; toast "Não foi possível salvar. Tente novamente."
   → `aria-live` anuncia o novo status.

---

## Fluxo F — Status derivado e movimento no Kanban (US08, US13)

1. **[Gatilho]** Qualquer mudança em subtarefas (marcar/desmarcar/adicionar/excluir).
2. **[Processamento]** Recalcula: 0 feitas → "A fazer"; algumas → "Fazendo"; todas (>0) → "Feita".
3. **[Resultado]** Card move de coluna **automaticamente** (transição suave); contadores atualizam.
   → Consistência garantida: lista e Kanban refletem o mesmo status no mesmo tick.

**Regra:** não existe edição manual de status; o Kanban não é fonte de verdade.

---

## Fluxo G — Buscar por nome (US09)

1. **[Gatilho]** Usuário digita na busca.
   → Debounce ~250 ms; filtra por nome (case-insensitive, trim).
2. **[Resultado]** Lista/quadro mostram apenas correspondências; contadores ajustam; **volta à página 1**.
3. **[Resultado]** Sem correspondência → estado "Nenhuma tarefa encontrada" + "Limpar filtros".
4. **[Gatilho]** "x" limpa o termo → lista completa (respeitando filtro de status, se ativo).

---

## Fluxo H — Filtrar por status (US10)

1. **[Gatilho]** Clique em chip "A fazer"/"Fazendo"/"Feita" (ou "Todas").
   → Aplica filtro; chip ativo destacado; combina com a busca; volta à página 1.
2. **[Resultado]** Lista/quadro filtrados; contadores de resultado coerentes.
3. **[Gatilho]** "Limpar filtros" / "Todas".
   → Remove filtros; mantém busca (se houver).

**Regra:** busca e filtro são **cumulativos** (E lógico).

---

## Fluxo I — Ordenar por data de salvamento (US11)

1. **[Gatilho]** Seleciona ordenação (mais recentes / mais antigas).
   → Reordena o dataset; mantém filtros/busca; volta à página 1.
2. **[Resultado]** Ordem estável para datas iguais (desempate por id/criação).

---

## Fluxo J — Paginar (US12)

1. **[Gatilho]** "Próxima"/"Anterior".
   → Troca a página (8 itens); scroll ao topo da lista; skeleton breve se necessário.
2. **[Resultado]** "Exibindo X–Y de N" atualizado; botões desabilitados nas extremidades.
3. **[Gatilho]** Alterar busca/filtro/ordenação → reseta para página 1.

---

## Fluxo K — Alternar Lista ↔ Kanban (US13)

1. **[Gatilho]** Clique no toggle.
   → Troca de view SEM perder busca/filtro/ordenação.
2. **[Resultado]** Kanban agrupa pelo status derivado; lista mostra o mesmo dataset.
3. **[Gatilho]** Abrir tarefa e fechar → retorna à view anterior no mesmo contexto.

---

## Fluxo L — Persistir e recuperar (US14)

1. **[Gatilho]** Carregar o app.
   → ⌛ Skeleton; busca dados no Firestore.
2. **[Resultado]** ✓ Dados renderizados (lista default); contadores corretos.
3. **[Resultado]** ⚠ Erro de conexão → estado de erro + "Tentar novamente"; dados em cache (se houver) exibidos como "offline".
4. **[Gatilho]** Recarregar após operações → dados persistem.

---

## Matriz fluxo × feedback

| Fluxo | Estado de carregamento | Sucesso | Erro |
|-------|------------------------|---------|------|
| Criar | Botão "Salvando…" | Toast + item aparece | Inline + retry |
| Editar | Botão "Salvando…" | Toast | Inline + retry |
| Excluir | Item saindo (fade) | Toast + Desfazer | Inline + retry |
| Subtarefa | Otimista (sem spinner) | Silencioso/aria-live | Rollback + toast |
| Buscar | Nenhum (debounce) | Resultado em <300 ms | — |
| Paginar | Skeleton breve | Conteúdo | Banner + retry |
| Alternar view | Nenhum | Troca instantânea | — |
| Persistir | Skeleton inicial | Render | Banner + retry |
