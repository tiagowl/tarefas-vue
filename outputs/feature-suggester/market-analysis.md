# Análise de Mercado — Gestão Pessoal de Tarefas

> **Agente:** Feature Suggester
> **Projeto:** tarefas-vue (sistema web pessoal de tarefas)
> **Escopo:** Tendências e oportunidades aplicáveis a um app individual, gratuito, Vue + Firebase na Vercel.

---

## 1. Panorama do Mercado

O mercado de **task management / produtividade pessoal** é maduro, mas continua crescendo e se diversificando. Ele se divide em três grandes famílias:

| Família | Exemplos | Proposta central |
|---------|----------|------------------|
| Listas/checklists leves | Microsoft To Do, Google Tasks, Apple Reminders | Captura rápida e simplicidade |
| Gerenciadores de projeto | Trello, Asana, ClickUp, Notion | Quadros, fluxos, colaboração |
| Produtividade "opinativa" | Todoist, TickTick, Things 3 | Método, recorrência, foco |

**Leitura para o projeto:** existe espaço para um app **pessoal, minimalista e opinativo**, que combine a leveza de uma lista com a clareza visual de um Kanban — exatamente o que o `tarefas-vue` já esboça.

---

## 2. Tendências Relevantes (2025–2026)

### 2.1 Offline-first e "local-first"
- Usuários esperam que apps de tarefas funcionem **sem internet** e sincronizem depois.
- Ferramentas como Firestore oferecem persistência offline nativa — vantagem de baixo custo para o projeto.
- **Oportunidade:** percepção de app nativo sem backend dedicado.

### 2.2 Simplicidade contra "feature bloat"
- Reação clara ao excesso de funcionalidades (ClickUp/Notion são poderosos, mas pesados).
- Movimento "calm technology": menos ruído, foco no que importa hoje.
- **Oportunidade:** posicionar o app como **rápido e sem distração** (Modo Hoje/Foco).

### 2.3 Kanban pessoal
- Kanban deixou de ser só para equipes e virou técnica pessoal (limitar WIP, fluxo visual).
- Status derivado de subtarefas é uma automação "inteligente" que reduz trabalho manual.
- **Oportunidade:** fluxo que se move sozinho conforme você marca subtarefas.

### 2.4 Gamificação e hábitos
- Streaks, conquistas e micro-recompensas dominam apps de hábito (Duolingo, Habitica).
- Aplicado a tarefas: reforço positivo leve aumenta consistência sem virar "jogo".
- **Oportunidade:** ofensiva de conclusão + badges simples, quase sem custo.

### 2.5 IA assistiva embutida
- Assistentes que quebram tarefas em subtarefas e priorizam o dia estão se popularizando.
- No free tier, pode começar com heurísticas e evoluir para IA sob demanda.
- **Oportunidade:** diferencial futuro de "planejamento assistido".

### 2.6 PWA e experiência mobile
- PWAs instaláveis com notificações reduzem a necessidade de app nativo.
- **Oportunidade:** instalar na home e receber lembretes a custo zero.

### 2.7 Privacidade e dados do usuário
- Usuários valorizam controle sobre seus dados; apps pessoais ganham com isso.
- **Oportunidade:** single-user + Firebase Auth = simplicidade e dados sob controle.

---

## 3. Padrões de Engajamento Observados

| Padrão | Como aparece | Aplicação no projeto |
|--------|--------------|----------------------|
| Captura sem fricção | Quick add, atalhos, voz | Quick Capture (#10), Command Palette (#17) |
| Feedback imediato | Check animado, som/vibração | Microinterações (#16) |
| Senso de progresso | Barras, contadores, streaks | Progresso por subtarefas (#7), Streak (#13) |
| Redução de decisão | "O que fazer agora" | Modo Hoje/Foco (#12) |
| Revisão periódica | Weekly review, retrospectiva | Weekly Review (#14) |
| Personalização | Temas, densidade | Tema/Personalização (#15) |

---

## 4. Oportunidades Não Exploradas (Gaps de Mercado)

1. **Status que se move sozinho** — poucos apps derivam o status da tarefa a partir do progresso das subtarefas. O projeto já tem a regra; falta expor visualmente (barra de progresso).
2. **Kanban pessoal de baixa fricção** — a maioria dos Kanbans é pesada/colaborativa. Um Kanban leve para "só eu" é nicho real.
3. **Custo zero com boa experiência** — difícil achar app gratuito, bonito e offline-first sem paywall agressivo.
4. **Onboarding instantâneo** — sem login complexo; autenticação simples e direto ao ponto.
5. **Calma visual** — interfaces com menos ruído que ClickUp/Notion, mais foco que Trello.

---

## 5. Ameaças e Riscos de Mercado

- **Comoditização:** tarefas é um mercado cheio; sem diferencial claro, vira "mais um app".
- **Gigantes gratuitos:** Microsoft To Do, Google Tasks e Apple Reminders já vêm "de graça" no ecossistema.
- **Limite do free tier:** uso intenso de Firestore pode gerar custo; features devem ser econômicas em leituras/escritas.
- **Escopo pessoal:** sem ambição de colaboração, o TAM é o próprio usuário — o "sucesso" é uso diário consistente, não mercado.

**Mitigação:** foco obsessivo em **eficiência + intuitividade + prazer de uso** para o único usuário, usando o Kanban derivado e o offline-first como assinatura.

---

## 6. Conclusão de Mercado

O mercado valida a direção do projeto: **simplicidade, offline-first, foco no "hoje" e feedback de progresso** são tendências fortes. O maior diferencial disponível e barato de implementar é **transformar o status derivado de subtarefas em progresso visual e automação de fluxo**, combinado com **captura ultrarrápida** e **Kanban pessoal leve**. IA, integrações e colaboração ficam como evolução natural, não como pré-requisito.
