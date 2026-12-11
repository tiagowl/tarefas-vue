# Roadmap Sugerido — tarefas-vue

> **Agente:** Feature Suggester
> **Projeto:** Sistema web pessoal de tarefas (Vue + Firebase na Vercel)
> **Estratégia:** entregar valor rápido em fases pequenas, sempre funcionando e barato.

---

## Visão Geral das Fases

| Fase | Tema | Foco | Duração estimada |
|------|------|------|------------------|
| **F0** | MVP Consolidado | Base atual + essenciais de usabilidade | 1–2 semanas |
| **F1** | Fluidez | Drag & drop, progresso visual, quick capture | 1–2 semanas |
| **F2** | Encantamento | Tema, microinterações, gamificação, Modo Hoje | 1–2 semanas |
| **F3** | Produtividade | Recorrência, templates, PWA/notificações | 2–3 semanas |
| **F4** | Inteligência & Evolução | IA, integrações, revisão semanal | Contínuo |

> Prazos são indicativos para uso individual. A ordem respeita dependências técnicas e valor incremental.

---

## F0 — MVP Consolidado

**Objetivo:** transformar o CRUD + Kanban existentes em experiência confiável.

- [x] CRUD de tarefas (nome, descrição, data)
- [x] CRUD de subtarefas vinculadas
- [x] Marcar subtarefas como feitas
- [x] Status derivado (A fazer / Fazendo / Feita)
- [x] Visão Kanban com três colunas
- [ ] Edição inline de tarefas/subtarefas (#1)
- [ ] Sinalização de prazo nas datas (#3)
- [ ] Filtros e busca (#4)
- [ ] Estados de carregamento e vazio (#5)
- [ ] Offline-first com Firestore (#6)

**Critério de saída:** consigo criar, editar, filtrar e concluir tarefas com o app funcionando mesmo offline.

---

## F1 — Fluidez

**Objetivo:** reduzir cliques e dar sensação de progresso.

- [ ] Drag & drop no Kanban (#2)
- [ ] Progresso automático por subtarefas (barra + contador) (#7)
- [ ] Quick Capture com parsing de data natural (#10)

**Critério de saída:** criar uma tarefa leva segundos e o card "anda sozinho" conforme as subtarefas são marcadas.

---

## F2 — Encantamento

**Objetivo:** tornar o uso prazeroso e viciante de forma saudável.

- [ ] Tema claro/escuro/automático e cor de destaque (#15)
- [ ] Microinterações de conclusão (#16)
- [ ] Gamificação leve: streak de conclusão + badges (#13)
- [ ] Modo foco / "Hoje" (#12)
- [ ] Prioridade e tags (#11)

**Critério de saída:** abrir o app dá satisfação; o "Hoje" guia o dia; a ofensiva motiva a constância.

---

## F3 — Produtividade

**Objetivo:** cobrir rotinas e ampliar a presença do app.

- [ ] Templates de tarefa (#8)
- [ ] Tarefas recorrentes (#9)
- [ ] PWA instalável + notificações de prazo (#21)
- [ ] Command Palette (#17)

**Critério de saída:** rotinas se repetem sozinhas, o app está instalado na home e me lembra dos prazos.

---

## F4 — Inteligência & Evolução

**Objetivo:** diferencial de longo prazo.

- [ ] IA para sugerir subtarefas e priorizar o dia (#18)
- [ ] Weekly Review automatizado (#14)
- [ ] Integrações: Google Calendar, captura por voz/e-mail (#20)
- [ ] (Opcional) Colaboração/compartilhamento de listas (#19)

**Critério de saída:** o app ajuda a **planejar**, não só a registrar.

---

## Dependências e Sequenciamento

```
F0 (base + usabilidade)
   └─► F1 (drag&drop, progresso, captura)
          └─► F2 (tema, gamificação, Modo Hoje)
                 └─► F3 (recorrência, templates, PWA)
                        └─► F4 (IA, integrações, review)
```

- **Progresso visual (#7)** depende do status derivado (já pronto) → pode entrar já em F1.
- **Recorrência (#9)** depende de uma camada de agendamento → depois do core estável.
- **PWA/notificações (#21)** depende de service worker → alinhar com Vercel.
- **IA (#18)** depende de decisão de custo (free tier) → última fase.

---

## Backlog Priorizado (resumo P1 → P3)

| Prioridade | Itens |
|-----------|-------|
| **P1 (MVP/F0–F1)** | Edição inline, Drag & drop, Datas com prazo, Filtros/busca, Offline-first, Progresso por subtarefas, Quick Capture |
| **P2 (F2–F3)** | Estados vazio/loading, Templates, Recorrência, Prioridade/tags, Modo Hoje, Gamificação, Tema, Microinterações, PWA |
| **P3 (F4)** | Weekly Review, Command Palette, IA, Colaboração, Integrações |

---

## Métricas de Sucesso (uso pessoal)

- **Consistência:** dias com ≥1 tarefa concluída por semana (streak).
- **Eficiência:** tempo médio para criar uma tarefa (< 10s).
- **Intuitividade:** uso sem consultar ajuda (zero fricção).
- **Adoção:** app instalado (PWA) e aberto diariamente.
