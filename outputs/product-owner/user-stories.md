# User Stories — tarefas-vue

> **Agente:** Product Owner
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Formato:** Como [tipo de usuário] / Eu quero [funcionalidade] / Para que [benefício]
> **Prioridade:** MoSCoW (Must / Should / Could / Won't nesta versão)

---

## Épico E1 — Gestão de Tarefas

### US01 — Criar tarefa  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** criar uma tarefa informando nome, descrição e data,
**para que** eu registre o que preciso fazer e quando.

**Pontos de história:** 3 · **Dependências:** nenhuma

---

### US02 — Listar tarefas  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** ver a lista das minhas tarefas,
**para que** eu tenha visão geral do que existe.

**Pontos de história:** 2 · **Dependências:** US01

---

### US03 — Editar tarefa  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** editar nome, descrição e data de uma tarefa,
**para que** eu mantenha as informações corretas e atualizadas.

**Pontos de história:** 2 · **Dependências:** US01

---

### US04 — Excluir tarefa  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** excluir uma tarefa,
**para que** eu remova itens que não são mais relevantes.

**Pontos de história:** 2 · **Dependências:** US01

---

## Épico E2 — Gestão de Subtarefas

### US05 — Criar subtarefa vinculada  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** adicionar subtarefas a uma tarefa existente,
**para que** eu decomponha tarefas grandes em passos menores.

**Pontos de história:** 3 · **Dependências:** US01

---

### US06 — Marcar/desmarcar subtarefa como feita  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** marcar e desmarcar subtarefas como concluídas,
**para que** eu acompanhe meu progresso passo a passo.

**Pontos de história:** 2 · **Dependências:** US05

---

### US07 — Editar e excluir subtarefa  `Should`
**Como** pessoa que organiza tarefas,
**eu quero** editar e excluir subtarefas,
**para que** eu ajuste o detalhamento conforme necessário.

**Pontos de história:** 3 · **Dependências:** US05

---

## Épico E3 — Status Derivado da Tarefa

### US08 — Status automático da tarefa  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** que o status da tarefa seja calculado automaticamente pelas subtarefas
(nenhuma feita = A fazer; algumas feitas = Fazendo; todas feitas = Feita),
**para que** eu veja o progresso real sem atualizar o status manualmente.

**Pontos de história:** 3 · **Dependências:** US05, US06

---

## Épico E4 — Busca, Filtros e Ordenação

### US09 — Buscar por nome  `Should`
**Como** pessoa que organiza tarefas,
**eu quero** buscar tarefas pelo nome,
**para que** eu encontre rapidamente um item específico.

**Pontos de história:** 2 · **Dependências:** US02

---

### US10 — Filtrar por status  `Should`
**Como** pessoa que organiza tarefas,
**eu quero** filtrar tarefas por status (A fazer / Fazendo / Feita),
**para que** eu foque no que é relevante no momento.

**Pontos de história:** 2 · **Dependências:** US08

---

### US11 — Ordenar por data de salvamento  `Should`
**Como** pessoa que organiza tarefas,
**eu quero** ordenar as tarefas por data de salvamento,
**para que** eu veja as mais recentes ou antigas conforme a necessidade.

**Pontos de história:** 2 · **Dependências:** US02

---

## Épico E5 — Paginação

### US12 — Paginação de 8 itens  `Should`
**Como** pessoa que organiza tarefas,
**eu quero** navegar entre páginas com 8 itens cada,
**para que** a listagem permaneça organizada e leve.

**Pontos de história:** 2 · **Dependências:** US02, US09, US11

---

## Épico E6 — Visão Kanban

### US13 — Quadro Kanban por status  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** ver as tarefas em um quadro com as colunas A fazer, Fazendo e Feitas,
**para que** eu visualize o fluxo de trabalho de forma clara.

**Pontos de história:** 5 · **Dependências:** US08

---

## Épico E7 — Persistência de Dados

### US14 — Persistir tarefas e subtarefas  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** que meus dados sejam salvos no Firebase,
**para que** eu não perca informações ao recarregar ou reabrir o app.

**Pontos de história:** 3 · **Dependências:** US01, US05

---

## Épico E8 — Experiência Visual (UI/UX)

### US15 — Interface bonita e profissional  `Must`
**Como** pessoa que organiza tarefas,
**eu quero** uma interface elegante, responsiva e com boa usabilidade,
**para que** usar o app seja agradável e sem fricção.

**Pontos de história:** 5 · **Dependências:** transversal

---

### US16 — Feedback de estados (vazio, loading, erro)  `Should`
**Como** pessoa que organiza tarefas,
**eu quero** receber feedback visual nas ações e estados vazios,
**para que** eu entenda o que está acontecendo no app.

**Pontos de história:** 3 · **Dependências:** US15

---

## Resumo por Prioridade

| Prioridade | Stories                                   | Soma de pontos |
|------------|-------------------------------------------|----------------|
| **Must**   | US01–US06, US08, US13, US14, US15          | 27             |
| **Should** | US07, US09–US12, US16                      | 16             |
| **Won't (MVP)** | Multiusuário, notificações, anexos     | —              |

> **Won't nesta versão** = itens fora de escopo do MVP (ver `requirements.md`, seção 9).
