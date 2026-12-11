# Análise Competitiva — Gestão Pessoal de Tarefas

> **Agente:** Feature Suggester
> **Projeto:** tarefas-vue
> **Observação:** O usuário informou **não ter concorrentes específicos** a superar. Esta análise usa players representativos do mercado de gestão de tarefas pessoais como **referência de paridade e de gaps**, não como alvos diretos.

---

## 1. Players de Referência

| App | Categoria | Força principal | Fraqueza para uso pessoal |
|-----|-----------|-----------------|---------------------------|
| **Todoist** | Produtividade opinativa | Linguagem natural, recorrência forte, tags | Paywall em features-chave, sem Kanban nativo leve |
| **TickTick** | All-in-one | Kanban + calendário + pomodoro no mesmo app | Interface densa, muita configuração |
| **Microsoft To Do** | Lista leve | Gratuito, sincroniza, "Meu Dia" | Pouco visual, sem Kanban real |
| **Google Tasks** | Lista mínima | Integração Gmail/Calendar | Muito limitado (sem subtarefas ricas) |
| **Apple Reminders** | Lista nativa | Integração iOS, tags, localização | Preso ao ecossistema Apple |
| **Trello** | Kanban | Quadros visuais icônicos, drag & drop | Voltado a times, pesado para individual |
| **Things 3** | Produtividade premium | Design impecável, foco e "Hoje" | Pago, só Apple, sem web/Firebase |
| **Notion** | Workspace flexível | Personalização total | Lento, complexo, "feature bloat" |

---

## 2. Features Comuns (Paridade Competitiva Necessária)

Estas são **esperadas** por qualquer usuário; sem elas o app parece incompleto:

- CRUD de tarefas e subtarefas ✅ *(já existente)*
- Marcar subtarefas/tarefas como concluídas ✅ *(já existente)*
- Datas e vencimentos ⚠️ *(parcial — falta sinalização de prazo)*
- Visão em colunas/quadro (Kanban) ✅ *(já existente)*
- Busca e filtros ⚠️ *(a implementar)*
- Prioridades / tags ⚠️ *(a implementar)*
- Recorrência ❌ *(gap comum — Todoist/TickTick têm)*
- Notificações/lembretes ❌ *(gap comum)*
- Offline ⚠️ *(a implementar via Firestore)*
- Sincronização entre dispositivos ⚠️ *(Firebase já habilita)*

---

## 3. Features Diferenciadas de Cada Player

| Player | Diferenciais notáveis |
|--------|-----------------------|
| **Todoist** | Parsing de linguagem natural, filtros poderosos, karma/gamificação |
| **TickTick** | Pomodoro integrado, hábitos, calendário + Kanban juntos |
| **Things 3** | "Hoje", "Próximos", áreas, design e microinterações premiados |
| **Trello** | Drag & drop perfeito, power-ups, colaboração |
| **Notion** | Bancos de dados totalmente customizáveis |
| **Microsoft To Do** | "Meu Dia" e sugestões inteligentes |

---

## 4. Gaps e Oportunidades Não Exploradas

1. **Status derivado de subtarefas (automação de fluxo)**
   - Quase nenhum app move o card automaticamente com base no progresso das subtarefas.
   - **Oportunidade única do projeto**, já implementada conceitualmente.

2. **Kanban pessoal verdadeiramente leve**
   - Trello é colaborativo/pesado; Todoist não tem Kanban nativo.
   - **Oportunidade:** quadro rápido, sem times, sem complexidade.

3. **Gratuito + offline-first + bonito**
   - Combinação rara. TickTick e Things 3 são pagos; Trello é pesado; To Do é sem graça.
   - **Oportunidade:** experiência premium a custo zero.

4. **Calma visual e foco em "Hoje"**
   - Poucos concorrentes oferecem um modo foco realmente minimalista.
   - **Oportunidade:** Modo Hoje/Foco como identidade.

5. **Onboarding instantâneo**
   - Apps grandes pedem cadastro e configuração. Um app pessoal entra direto ao ponto.
   - **Oportunidade:** login simples → criar tarefa em menos de 10s.

6. **Progresso visual explícito**
   - Barra de progresso por subtarefas falta até em players fortes.
   - **Oportunidade:** mostrar "3/5" e barra no card.

---

## 5. Features "que Poderíamos Fazer Melhor"

| Área | Como os concorrentes fazem | Como podemos superar |
|------|----------------------------|----------------------|
| Status de tarefa | Manual (muda coluna à mão) | **Automático** via subtarefas |
| Captura | Formulários com vários campos | Quick Capture de 1 passo |
| Kanban | Completo, mas pesado | Minimalista, focado em fluxo pessoal |
| Foco diário | Embutido em menus | Tela "Hoje" de primeira classe |
| Gamificação | Karma complexo (Todoist) | Streak + badges simples e discretos |
| Performance | Web apps pesados | Vue 3 + Vite, carregamento instantâneo |

---

## 6. Inovações que Nenhum Concorrente Oferece (juntas)

- **Fluxo automático por progresso** + **progresso visual** + **Kanban pessoal leve** + **offline-first gratuito** numa única experiência enxuta.
- **"Planejar o dia em 1 clique"** baseado em prazos e subtarefas pendentes (feature futura, mas diferenciável).

---

## 7. Posicionamento Competitivo

> O `tarefas-vue` não precisa "vencer" Trello ou Todoist. Ele precisa ser o **melhor app possível para uma única pessoa**: mais **rápido e visual** que listas simples, mais **leve e gratuito** que gerenciadores de projeto, e com uma **automação de fluxo (status derivado)** que o mercado ainda trata como manual.

**Espaço competitivo escolhido:** "Lista simples ↔ Kanban leve", com offline-first e fluxo automático como assinatura.
