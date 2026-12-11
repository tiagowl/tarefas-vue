# Critérios de Aceitação — tarefas-vue

> **Agente:** Product Owner
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Formato:** Dado / Quando / Então (Given / When / Then)

---

## US01 — Criar tarefa
- **Cenário feliz:** Dado que estou na tela de tarefas, quando preencho nome, descrição e data e confirmo, então a tarefa é criada e aparece na listagem.
- **Obrigatórios:** Dado que deixo o **nome** vazio, quando tento salvar, então vejo mensagem de validação e a tarefa não é criada.
- **Caso extremo:** Dado que informo nome muito longo, quando salvo, então o sistema aceita (ou limita) sem quebrar o layout.
- **Data inválida:** Dado que informo uma data inválida, quando salvo, então vejo erro e a tarefa não é criada.
- **Persistência:** Dado que criei uma tarefa, quando recarrego o app, então a tarefa continua lá.

## US02 — Listar tarefas
- **Cenário feliz:** Dado que existem tarefas, quando abro o app, então vejo a lista com nome, descrição, data e status.
- **Vazio:** Dado que não há tarefas, quando abro o app, então vejo um estado vazio amigável com ação de criar tarefa.
- **Ordenação padrão:** Dado que existem tarefas, quando a lista carrega, então a ordenação padrão é aplicada de forma consistente.

## US03 — Editar tarefa
- **Cenário feliz:** Dado que seleciono "editar" em uma tarefa, quando altero os campos e confirmo, então a tarefa é atualizada na lista e no Kanban.
- **Cancelar:** Dado que abro a edição, quando cancelo, então nenhuma alteração é salva.
- **Persistência:** Dado que editei uma tarefa, quando recarrego, então a alteração permanece.

## US04 — Excluir tarefa
- **Cenário feliz:** Dado que seleciono "excluir", quando confirmo, então a tarefa (e suas subtarefas) é removida da lista e do Kanban.
- **Confirmação:** Dado que solicito excluir, quando a confirmação aparece e cancelo, então a tarefa permanece.
- **Persistência:** Dado que excluí uma tarefa, quando recarrego, então ela não reaparece.

## US05 — Criar subtarefa vinculada
- **Cenário feliz:** Dado uma tarefa existente, quando adiciono uma subtarefa, então ela aparece vinculada à tarefa.
- **Vínculo:** Dado que a subtarefa foi criada, quando inspeciono os dados, então ela está associada corretamente à tarefa pai.
- **Obrigatório:** Dado uma subtarefa sem descrição/nome, quando tento salvar, então vejo validação.

## US06 — Marcar/desmarcar subtarefa como feita
- **Marcar:** Dado uma subtarefa não concluída, quando a marco como feita, então seu estado muda e o status da tarefa é recalculado.
- **Desmarcar:** Dado uma subtarefa concluída, quando a desmarco, então o estado volta e o status da tarefa é recalculado.
- **Persistência:** Dado que alterei o estado, quando recarrego, então o estado permanece.

## US07 — Editar e excluir subtarefa
- **Editar:** Dado uma subtarefa, quando altero sua descrição e confirmo, então a mudança é refletida.
- **Excluir:** Dado uma subtarefa, quando a excluo, então ela some e o status da tarefa é recalculado.
- **Cancelar:** Dado que inicio uma edição, quando cancelo, então nada é alterado.

## US08 — Status automático da tarefa
- **A fazer:** Dado uma tarefa com subtarefas e **nenhuma** concluída, então o status é **A fazer**.
- **Fazendo:** Dado uma tarefa com **algumas** subtarefas concluídas (e outras não), então o status é **Fazendo**.
- **Feita:** Dado uma tarefa com **todas** as subtarefas concluídas, então o status é **Feita**.
- **Atualização dinâmica:** Dado que marco/desmarco uma subtarefa, então o status da tarefa se atualiza imediatamente.
- **Consistência:** Dado o mesmo conjunto de dados, então o status é idêntico na lista e no Kanban.
- **Sem subtarefas:** Dado uma tarefa sem subtarefas, então o comportamento de status segue a decisão do stakeholder (_decisão pendente — ver riscos_).

## US09 — Buscar por nome
- **Cenário feliz:** Dado que digito parte do nome, quando busco, então vejo apenas tarefas cujo nome corresponde.
- **Sem resultado:** Dado que busco por termo inexistente, quando busco, então vejo estado "nenhum resultado".
- **Case-insensitive:** Dado que busco ignorando maiúsculas/minúsculas, então o resultado é o mesmo.
- **Limpar:** Dado que limpo a busca, quando o campo fica vazio, então a lista completa volta a aparecer.

## US10 — Filtrar por status
- **A fazer:** Dado que filtro por "A fazer", então vejo apenas tarefas nesse status.
- **Fazendo:** Dado que filtro por "Fazendo", então vejo apenas tarefas nesse status.
- **Feita:** Dado que filtro por "Feita", então vejo apenas tarefas nesse status.
- **Combinado com busca:** Dado busca + filtro ativos, então os dois critérios são aplicados juntos.

## US11 — Ordenar por data de salvamento
- **Ascendente/Descendente:** Dado que seleciono a ordenação por data, então as tarefas são ordenadas conforme escolhido.
- **Estabilidade:** Dado que aplico ordenação, então registros com mesma data mantêm ordem consistente.

## US12 — Paginação de 8 itens
- **Tamanho da página:** Dado que há mais de 8 tarefas, então cada página exibe no máximo **8 itens**.
- **Navegação:** Dado que estou na página 1, quando avanço, então vejo a página 2 com os próximos itens.
- **Contagem correta:** Dado filtros/busca ativos, então a paginação respeita o conjunto filtrado.
- **Última página:** Dado que estou na última página, então o controle de "próxima" fica desabilitado.

## US13 — Quadro Kanban por status
- **Colunas:** Dado que abro o Kanban, então vejo as colunas **A fazer**, **Fazendo** e **Feitas**.
- **Posicionamento:** Dado uma tarefa com status X, então ela aparece na coluna correspondente a X.
- **Sincronização:** Dado que altero subtarefas, então a tarefa se move entre colunas automaticamente.
- **Carga:** Dado que há muitas tarefas, então a coluna permanece utilizável (scroll/limite definido).

## US14 — Persistir tarefas e subtarefas
- **Salvar:** Dado que crio/edito/excluo, então as operações são refletidas no Firestore.
- **Recuperar:** Dado que recarrego o app, então os dados são recuperados do Firestore.
- **Erro de conexão:** Dado falha de conexão, então vejo feedback de erro sem perder o estado atual.

## US15 — Interface bonita e profissional
- **Responsividade:** Dado diferentes tamanhos de tela, então o layout se adapta sem quebras.
- **Consistência:** Dado o uso do app, então cores, espaçamentos e tipografia são coerentes.
- **Acessibilidade:** Dado navegação por teclado, então foco e contraste são adequados.

## US16 — Feedback de estados
- **Loading:** Dado uma operação assíncrona, então vejo indicador de carregamento.
- **Vazio:** Dado lista/coluna sem itens, então vejo mensagem de estado vazio.
- **Erro:** Dado uma falha, então vejo mensagem de erro clara e ação de recuperação.

---

## Matriz de Rastreabilidade (US × Funcionalidade)

| US   | Épico | Funcionalidade            |
|------|-------|---------------------------|
| US01 | E1    | Criar tarefa              |
| US02 | E1    | Listar tarefas            |
| US03 | E1    | Editar tarefa             |
| US04 | E1    | Excluir tarefa            |
| US05 | E2    | Criar subtarefa           |
| US06 | E2    | Marcar/desmarcar subtarefa|
| US07 | E2    | Editar/excluir subtarefa  |
| US08 | E3    | Status derivado           |
| US09 | E4    | Busca por nome            |
| US10 | E4    | Filtro por status         |
| US11 | E4    | Ordenação por data        |
| US12 | E5    | Paginação (8 itens)       |
| US13 | E6    | Kanban                    |
| US14 | E7    | Persistência (Firebase)   |
| US15 | E8    | UI/UX                     |
| US16 | E8    | Feedback de estados       |
