# Pesquisa de Usuário — tarefas-vue

> **Agente:** UX Designer
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas (Vue 3 + Pinia + Tailwind + Firebase)
> **Fonte de entrada:** `outputs/product-owner/requirements.md`, `user-stories.md`, `acceptance-criteria.md`, `backlog.md`
> **Versão:** 1.0
> **Etapa do template:** 1 — Realizar pesquisa de usuário (personas, jornada, dores/necessidades, validação de hipóteses)

---

## 1. Objetivo da pesquisa

Entender **quem** usa o tarefas-vue, **como** organiza suas tarefas hoje e **onde sente fricção**, para orientar
wireframes, protótipos e testes de usabilidade. A pesquisa busca responder:

1. Quais necessidades reais motivam o uso de um gerenciador pessoal de tarefas?
2. Que informações precisam estar visíveis "de relance" para reduzir esforço mental?
3. Como o usuário percebe e entende o **status derivado** das subtarefas?
4. O que faz um app de tarefas parecer "leve" versus "burocrático"?
5. Quais barreiras de acessibilidade e uso diário devem ser evitadas?

---

## 2. Metodologia

| Método | Descrição | Status |
|--------|-----------|--------|
| Análise de requisitos | Leitura dos artefatos do Product Owner (personas, jornada, US, critérios de aceitação) | Concluído |
| Benchmark de concorrentes | Comparação de padrões de lista, Kanban, subtarefas e filtros em apps de tarefas | Concluído |
| Avaliação heurística | Inspeção de fluxo contra as 10 heurísticas de Nielsen (linha de base) | Concluído |
| Entrevistas com usuários | 5–8 sessões (30 min) com perfis Ana/Bruno/Carla | **A realizar** (recomendado antes do build final) |
| Teste de usabilidade | 5 participantes, cenários da seção 6, métricas da seção 7 | **A realizar** |

> **Nota de transparência:** personas, jornada e hipóteses abaixo são **sintetizadas a partir dos artefatos do PO**
> e do padrão do domínio. Devem ser validadas com entrevistas reais antes de congelar decisões de produto.

---

## 3. Personas

### 3.1 Ana — Profissional multitarefa *(persona primária)*

| Atributo | Descrição |
|----------|-----------|
| **Perfil** | Analista sênior, 32 anos, organiza projetos pessoais e profissionais |
| **Contexto de uso** | Desktop no trabalho, celular no deslocamento; sessões curtas ao longo do dia |
| **Objetivo** | Quebrar projetos grandes em subtarefas e enxergar progresso real sem esforço |
| **Dores** | "Tarefa grande parada" sem visão de avanço; perder tempo atualizando status manualmente; listas longas e poluídas |
| **Necessidades** | Subtarefas com checklist, status automático confiável, visão Kanban rápida, busca por nome |
| **Comportamento** | Cria a tarefa-mãe, detalha subtarefas, marca conforme executa; alterna entre lista e quadro |
| **Critério de sucesso** | Conseguir ver, em < 5 s, o que está em andamento e o que falta |

> *"Eu não quero gerenciar o status. Eu quero marcar o que fiz e ver a barra andar sozinha."*

### 3.2 Bruno — Estudante organizado

| Atributo | Descrição |
|----------|-----------|
| **Perfil** | Universitário, 21 anos, coordena disciplinas, trabalhos e prazos |
| **Contexto de uso** | Notebook à noite e celular entre aulas |
| **Objetivo** | Saber o que está por fazer e respeitar prazos por data |
| **Dores** | Perder prazos; não achar um trabalho específico; confundir o que já entregou |
| **Necessidades** | Data clara na tarefa, filtro por status, ordenação por data, feedback visual |
| **Comportamento** | Cadastra tudo no início da semana; revisa a lista diariamente |
| **Critério de sucesso** | Encontrar uma tarefa específica em poucos segundos e saber o que falta |

> *"Me dá uma lista limpa, com data e o que ainda falta. Só isso já resolve meu dia."*

### 3.3 Carla — Freelancer com múltiplos clientes

| Atributo | Descrição |
|----------|-----------|
| **Perfil** | Designer freelancer, 29 anos, atende vários clientes simultaneamente |
| **Contexto de uso** | Desktop em casa; alterna entre muitos contextos |
| **Objetivo** | Localizar demandas rapidamente e priorizar por data e status |
| **Dores** | Misturar clientes; esquecer demandas em andamento; retrabalho por falta de detalhe |
| **Necessidades** | Busca rápida por nome, filtro por status, organização por data, subtarefas por entrega |
| **Comportamento** | Nomeia tarefas com cliente no título; usa subtarefas como checklist de entrega |
| **Critério de sucesso** | Fechar o dia sabendo exatamente o que ficou pendente por cliente |

> *"Se eu não achar em dois cliques, eu desisto e volto pro bloco de notas."*

### 3.4 Persona anti-objetivo (quem NÃO é o alvo)

- Equipes e multiusuário com permissões (fora do MVP).
- Usuário que precisa de gestão de projetos complexa (dependências, Gantt, recursos).

---

## 4. Mapa de empatia (síntese)

| Dimensão | Ana | Bruno | Carla |
|----------|-----|-------|-------|
| **O que pensa/sente** | Quer controle sem burocracia | Ansiedade com prazos | Sobrecarga de contextos |
| **O que vê** | Muitas demandas abertas | Matérias e entregas | Pedidos de vários clientes |
| **O que fala/faz** | Detalha subtarefas, revisa progresso | Planeja a semana, revisa o dia | Nomeia por cliente, checklist de entrega |
| **Dores** | Status manual, listas poluídas | Perder prazo, não achar item | Misturar clientes, esquecer pendências |
| **Ganhos desejados** | Progresso automático e claro | Clareza de datas e pendências | Busca e filtros instantâneos |

---

## 5. Jornada do usuário

Fluxo principal do produto (baseado na jornada descrita em `requirements.md`, seção 5).

| # | Etapa | Ações | Pensamentos | Emoções | Dores | Oportunidades de design |
|---|-------|-------|-------------|---------|-------|-------------------------|
| 1 | **Abertura** | Abre o app e vê lista/quadro | "O que tenho pra hoje?" | Neutro → orientado | Lista longa confunde | Estado inicial claro, resumo por status, lembrar última visão |
| 2 | **Criar tarefa** | Informa nome, descrição e data | "Rápido, sem formulário gigante" | Foco | Formulário lento/obrigatório demais | Modal enxuto, validação inline, data opcional destacada |
| 3 | **Detalhar subtarefas** | Adiciona subtarefas à tarefa | "Vou quebrar em passos" | Engajado | Perder o contexto da tarefa | Detalhe da tarefa com subtarefas em linha, adicionar rápido |
| 4 | **Executar** | Marca/desmarca subtarefas | "Já andou!" | Satisfação | Status não refletir a realidade | Barra de progresso + status recalculado na hora |
| 5 | **Organizar** | Busca, filtra, ordena, alterna Kanban | "Achei / agora vejo o fluxo" | Controle | Filtros escondidos, resultado lento | Barra fixa, resultados < 300 ms, filtros como chips |
| 6 | **Navegar** | Pagina a lista (8/página) | "Não quero rolar pra sempre" | Neutro | Perder posição ao paginar | Paginação com contagem e estado da página |
| 7 | **Retomar** | Recarrega o app | "Cadê o que eu fiz?" | Confiança/ansiedade | Perder dados, tela de loading vazia | Persistência + skeleton + retomada de contexto |

### 5.1 Curva emocional (síntese)

```
Entusiasmo
  ▲        ●criar
  │      ╱     ╲        ●marcar     ●busca
  │    ╱        ╲      ╱      ╲    ╱    ╲
  │  ●abrir       ╲____●        ●__●      ●retomar
  └──────────────────────────────────────────▶ tempo
       (picos: criação e progresso · vales: listas longas e perda de contexto)
```

**Leitura:** os maiores riscos emocionais estão em **abertura** (sobrecarga visual) e **retomada** (confiança em dados).
As maiores oportunidades de encantamento estão em **marcar subtarefas** (progresso visível) e **buscar** (rapidez).

---

## 6. Dores e necessidades priorizadas

| ID | Dor / Necessidade | Personas | Impacto | Requisito de UX derivado |
|----|-------------------|----------|---------|--------------------------|
| UX-N1 | Status manual é chato e propenso a erro | Ana, Carla | Alto | Status 100% derivado + barra de progresso (US08) |
| UX-N2 | Listas longas sobrecarregam na abertura | Todas | Alto | Resumo por status + busca/filtros visíveis (US09/US10) |
| UX-N3 | Não achar item específico rápido | Bruno, Carla | Alto | Busca instantânea + filtro por status (US09/US10) |
| UX-N4 | Perder contexto da tarefa ao mexer em subtarefas | Ana, Carla | Médio | Detalhe da tarefa com subtarefas no mesmo painel (US05/US07) |
| UX-N5 | Falta de feedback (salvando, vazio, erro) | Todas | Alto | Loading/success/empty/error bem definidos (US16) |
| UX-N6 | Datas pouco claras | Bruno | Médio | Data visível no card + ordenação (US11) |
| UX-N7 | Quadro e lista podem divergir | Todas | Alto | Fonte única de verdade, atualização imediata (US13/US14) |
| UX-N8 | Volume por coluna no Kanban | Todas | Baixo/Médio | Scroll por coluna + contador (US13) |

---

## 7. Hipóteses e validação

| ID | Hipótese | Como validar | Métrica de sucesso | Confiança atual |
|----|----------|--------------|--------------------|-----------------|
| H1 | Usuários preferem status derivado automático a status manual | Teste de usabilidade (tarefa: marcar subtarefas) | ≥ 90% entendem o status sem explicação | Alta |
| H2 | 3 colunas (A fazer/Fazendo/Feitas) bastam para uso pessoal | Entrevista + teste de fluxo Kanban | ≥ 80% completam o fluxo sem confusão | Média/Alta |
| H3 | Barra de progresso na tarefa reduz esforço mental | Comparação antes/depois no protótipo | Redução de cliques percebida; SUS ↑ | Média |
| H4 | 8 itens por página é suficiente e não fragmenta demais | Observação de paginação | Navegação sem perder o fio; sem frustração | Média |
| H5 | Chips de filtro + busca fixa são descobríveis | Teste: "encontre a tarefa X" | Sucesso ≥ 95% em < 20 s | Média |
| H6 | Toggle Lista/Kanban deve preservar filtros e contexto | Teste de alternância de visão | Filtros/posição coerentes; sem re-trabalho | Alta |
| H7 | Tarefa sem subtarefas deve poder ser concluída diretamente | Entrevista/levantamento com stakeholder | Decisão registrada antes do S2 | **Baixa (pendente)** |

> **Decisão pendente crítica (herdada do PO):** comportamento de **tarefa sem subtarefas**. A UX deve prever
> dois desenhos alternativos (ver `wireframes/04-formulario-tarefa.md` e `prototypes/04-maquina-de-estados-status.md`):
> (a) permanece "A fazer" até ganhar subtarefas, ou (b) permite marcar a tarefa como "Feita" diretamente.

---

## 8. Insights-chave

1. **Progresso é a recompensa.** Marcar subtarefas e ver o status/barra mudarem é o principal momento de satisfação → deve ser imediato e animado.
2. **A abertura define a percepção do app.** Precisa mostrar "o que importa agora" (resumo + busca), não um mar de cards.
3. **Velocidade percebida ganha confiança.** Busca/filtro instantâneos e feedback de salvamento preservam a sensação de leveza.
4. **Consistência lista ↔ Kanban é inegociável.** Qualquer divergência destrói confiança na persistência.
5. **Formulário curto vence.** Nome, descrição e data; validação inline; nada de burocracia.
6. **Acessibilidade é parte do "bonito".** Contraste, foco e teclado tornam o app profissional, não só decorado.

---

## 9. Rastreabilidade Pesquisa → User Stories

| User Story | Insight/Dor relacionados |
|------------|--------------------------|
| US01 Criar tarefa | Formulário curto, validação inline (UX-N5) |
| US02 Listar tarefas | Abertura clara, resumo por status (UX-N2) |
| US05/US06/US07 Subtarefas | Detalhe contextual + progresso (UX-N4, UX-N1) |
| US08 Status automático | Progresso é recompensa (UX-N1) |
| US09/US10 Busca e filtro | Localização instantânea (UX-N3) |
| US11 Ordenação | Datas claras (UX-N6) |
| US12 Paginação | Não rolar sem fim (UX-N2) |
| US13 Kanban | Fluxo visual consistente (UX-N7, UX-N8) |
| US14 Persistência | Confiança nos dados (UX-N5, UX-N7) |
| US15/16 UI e feedback | Percepção de leveza e profissionalismo (UX-N5) |

---

## 10. Perguntas abertas (a validar com stakeholder/usuários)

1. **Status de tarefa sem subtarefas** — "A fazer" fixo ou concluível diretamente?
2. **Datas** — apenas informativa ou também vencimento/alerta/atraso visual?
3. **Kanban** — limite fixo por coluna ou scroll contínuo? Contadores são suficientes?
4. **Autenticação/multiusuário** — confirmar fora do MVP (impacta onboarding e estado inicial).
5. **Ordenação padrão** — mais recente primeiro (salvamento) ou por data da tarefa?
6. **Offline** — desejável; qual o comportamento esperado quando sem conexão?

---

## 11. Próximos passos

1. Rodar 5–8 entrevistas curtas para validar personas e hipóteses H1–H7.
2. Revisar `wireframes/` e `prototypes/` com base nos achados.
3. Executar o plano de teste de usabilidade de `usability-reports.md` sobre o protótipo.
4. Registrar decisões de design e repassar especificações para `ui-designer` e `frontend-dev`.
