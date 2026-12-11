# Documento de Requisitos — tarefas-vue

> **Agente:** Product Owner
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Stack:** Vue 3 + Pinia + Tailwind CSS + Firebase (Firestore) + deploy na Vercel
> **Versão:** 1.0

---

## 1. Visão do Produto

Um sistema web pessoal, bonito e elegante, para organizar tarefas e subtarefas com uma
visão de Kanban. O foco é simplicidade de uso, clareza visual do progresso e persistência
confiável dos dados, com uma experiência de UI/UX profissional.

**Proposta de valor:** organizar o dia a dia com o mínimo de atrito, mostrando de forma
imediata o que falta fazer, o que está em andamento e o que já foi concluído.

---

## 2. Objetivos de Negócio

| ID  | Objetivo                                                              | Métrica de sucesso                              |
|-----|----------------------------------------------------------------------|-------------------------------------------------|
| OB1 | Permitir gerenciar tarefas e subtarefas de forma completa (CRUD)     | 100% das operações do fluxo descritas cobertas  |
| OB2 | Refletir o progresso real de cada tarefa pelo status das subtarefas  | Status sempre coerente com o estado das subtarefas |
| OB3 | Facilitar a localização e o foco nas tarefas do dia                  | Busca/filtro retornando resultados em < 300 ms  |
| OB4 | Oferecer uma visualização clara do fluxo de trabalho (Kanban)        | Colunas A fazer / Fazendo / Feitas funcionais   |
| OB5 | Persistir os dados com segurança e disponibilidade                   | Dados salvos no Firebase e recuperáveis após reload |
| OB6 | Entregar visual profissional e agradável                             | Consistência visual e UX sem fricção            |

---

## 3. Usuários-Alvo e Personas

| Persona              | Descrição                                                        | Necessidade principal                                   |
|----------------------|------------------------------------------------------------------|---------------------------------------------------------|
| **Ana, Profissional**| Organiza projetos pessoais e profissionais; multitarefas         | Divisão de tarefas grandes em subtarefas e visão de progresso |
| **Bruno, Estudante** | Coordena estudos, trabalhos e prazos                             | Datas claras, filtros e saber o que está por fazer      |
| **Carla, Freelancer**| Gerencia demandas de vários clientes                             | Busca rápida por nome, organização por data e prioridade |

**Usuário-alvo primário:** pessoa física que gerencia suas próprias tarefas (uso individual).

---

## 4. Funcionalidades Principais (Épicos)

### E1 — Gestão de Tarefas
- Criar tarefa com **nome**, **descrição** e **data**.
- Editar e excluir tarefas.
- Listar tarefas existentes.

### E2 — Gestão de Subtarefas
- Criar subtarefas vinculadas a uma tarefa.
- Editar e excluir subtarefas.
- Marcar/desmarcar subtarefas como concluídas.

### E3 — Status Derivado da Tarefa
Regra de negócio central (baseada nas subtarefas):
- **A fazer:** nenhuma subtarefa concluída.
- **Fazendo:** ao menos uma subtarefa concluída e nem todas concluídas.
- **Feita:** todas as subtarefas concluídas.
- Comportamento para tarefa **sem subtarefas** deve ser definido com stakeholder (ver Restrições).

### E4 — Busca, Filtros e Ordenação
- Filtrar por **nome**.
- Filtrar por **status** (A fazer / Fazendo / Feita).
- Ordenar por **data de salvamento**.

### E5 — Paginação
- Exibir **8 itens por página** na listagem de tarefas.

### E6 — Visão Kanban
- Três colunas: **A fazer**, **Fazendo**, **Feitas**.
- Cada tarefa aparece na coluna correspondente ao seu status derivado.

### E7 — Persistência de Dados
- Armazenar tarefas e subtarefas no **Firebase (Firestore)**.

### E8 — Experiência Visual (UI/UX)
- Layout bonito, elegante e profissional.
- Boas práticas de UX/UI (hierarquia, espaçamento, feedback, estados vazios).

---

## 5. Jornada do Usuário (fluxo principal)

1. Usuário abre o app e vê a lista/quadro de tarefas.
2. Cria uma nova tarefa informando nome, descrição e data.
3. Adiciona subtarefas à tarefa.
4. Marca subtarefas conforme avança.
5. O status da tarefa muda automaticamente (A fazer → Fazendo → Feita).
6. Usa busca/filtros para encontrar tarefas e alterna para a visão Kanban.
7. Navega entre páginas (8 itens por página) na listagem.
8. Os dados permanecem salvos ao recarregar (Firebase).

---

## 6. Requisitos Não Funcionais

| ID   | Requisito                                                          | Categoria     |
|------|--------------------------------------------------------------------|---------------|
| RNF1 | Frontend em Vue 3 com Pinia (estado) e Tailwind CSS (estilo)       | Técnico       |
| RNF2 | Persistência no Firebase (Firestore)                               | Técnico       |
| RNF3 | Layout responsivo, bonito e profissional                           | Usabilidade   |
| RNF4 | Feedback visual para ações (loading, sucesso, vazio, erro)         | UX            |
| RNF5 | Operações de busca/filtro responsivas (percepção imediata)         | Performance   |
| RNF6 | Dados consistentes entre lista e Kanban (fonte única de verdade)   | Consistência  |
| RNF7 | Acessibilidade básica (contraste, foco, navegação por teclado)     | Acessibilidade|

---

## 7. Restrições e Limitações

- **Stack fixa:** Vue 3 + Pinia + Tailwind CSS + Firebase.
- **Uso pessoal:** não há requisito de multiusuário/autenticação nesta versão (a confirmar com stakeholder).
- **Tarefa sem subtarefas:** a regra de status não cobre esse caso explicitamente — decisão pendente
  (sugestão: tratar como "A fazer" até ganhar subtarefas, ou permitir concluir diretamente).
- **Paginação:** aplica-se à listagem (8 itens/página); o Kanban exibe por coluna (definir limite/scroll).
- **Persistência:** depende de configuração válida do projeto Firebase.

---

## 8. Premissas

- O usuário tem acesso ao app via navegador (deploy na Vercel).
- Conexão com internet disponível para persistência no Firestore (offline é desejável, não obrigatório no MVP).
- Volume esperado de tarefas por usuário é moderado (centenas, não milhões).

---

## 9. Escopo Fora do MVP

- Multiusuário, autenticação e compartilhamento.
- Notificações/lembretes.
- Anexos e comentários em tarefas.
- Histórico/auditoria de alterações.

---

## 10. Definição de Pronto (DoD) do Produto

- CRUD completo de tarefas e subtarefas funcionando.
- Status derivado correto nos três cenários.
- Busca por nome, filtro por status e ordenação por data funcionando.
- Paginação de 8 itens por página.
- Visão Kanban com três colunas sincronizada com a lista.
- Dados persistidos no Firebase e recuperados após reload.
- Visual profissional, responsivo e com boa UX.
