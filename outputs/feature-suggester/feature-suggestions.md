# Sugestões de Features — Tarefas (tarefas-vue)

> **Agente:** Feature Suggester
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Público-alvo:** Uso individual (single-user)
> **Objetivo de negócio:** Gerenciar tarefas a fazer com eficiência e intuitividade
> **Base existente:** CRUD de tarefas e subtarefas, status derivado automático, visão Kanban (A fazer / Fazendo / Feitas)
> **Restrições:** Hospedagem gratuita na Vercel + persistência no Firebase

---

## Contexto Analisado

- **Domínio:** Produtividade pessoal / gestão de tarefas (PKM leve).
- **Necessidades do público:** Rapidez para capturar e organizar tarefas, clareza de progresso, baixa fricção, interface intuitiva.
- **Restrição técnica decisiva:** Custo zero (free tier Vercel + Firebase) ⇒ features devem ser client-first, com uso econômico de leituras/escritas no Firestore.
- **Status derivado das subtarefas** já é um diferencial conceitual: transforma subtarefas em "checklist que move o card" — base ideal para automações e gamificação simples.

---

## 🌟 Features Core (Essenciais)

Funcionalidades fundamentais esperadas para consolidar o MVP atual.

### 1. Edição inline de tarefas e subtarefas
- **Descrição:** Permitir editar nome, descrição e data diretamente no card/lista, sem abrir modal.
- **Benefício:** Reduz cliques e fricção — "eficiência e intuitividade" na prática.
- **Impacto no negócio:** Alto · **Complexidade:** Baixa · **Prioridade:** P1

### 2. Reordenação por arrastar e soltar (drag & drop no Kanban)
- **Descrição:** Arrastar cards entre colunas (A fazer / Fazendo / Feitas) e reordenar dentro da coluna.
- **Benefício:** Organização visual imediata e controle manual da prioridade.
- **Impacto no negócio:** Alto · **Complexidade:** Média · **Prioridade:** P1

### 3. Datas com sinalização de prazo
- **Descrição:** Destacar tarefas atrasadas, para hoje e próximas, com cores/ícones.
- **Benefício:** Priorização instantânea sem precisar ler cada data.
- **Impacto no negócio:** Alto · **Complexidade:** Baixa · **Prioridade:** P1

### 4. Filtros e busca rápida
- **Descrição:** Filtrar por status, data e texto; busca instantânea no título/descrição.
- **Benefício:** Encontrar qualquer tarefa em segundos à medida que a lista cresce.
- **Impacto no negócio:** Médio · **Complexidade:** Baixa · **Prioridade:** P1

### 5. Estado de carregamento e vazio bem definidos
- **Descrição:** Skeletons, mensagens de "nenhuma tarefa aqui" e estados de erro amigáveis.
- **Benefício:** Percepção de qualidade e confiança no app.
- **Impacto no negócio:** Médio · **Complexidade:** Baixa · **Prioridade:** P2

### 6. Persistência offline-first
- **Descrição:** Cache local (Firestore offline persistence / IndexedDB) para usar sem internet e sincronizar depois.
- **Benefício:** Funciona em qualquer lugar; sensação de app nativo.
- **Impacto no negócio:** Alto · **Complexidade:** Média · **Prioridade:** P1

---

## 🚀 Features Diferenciadoras

Funcionalidades que destacam o produto frente a apps "genéricos" de tarefas.

### 7. Progresso automático por subtarefas (consolidação do status derivado)
- **Descrição:** Barra de progresso (ex.: 3/5 subtarefas) no card, além do status; regra já existente exposta visualmente.
- **Benefício:** Transparência do avanço e sensação de conquista contínua.
- **Impacto no negócio:** Alto · **Complexidade:** Baixa · **Prioridade:** P1

### 8. Modelos de tarefa (templates)
- **Descrição:** Salvar conjuntos de tarefa + subtarefas recorrentes para reutilizar (ex.: "planejar semana", "viagem").
- **Benefício:** Elimina retrabalho de recriar checklists repetitivos.
- **Impacto no negócio:** Médio · **Complexidade:** Média · **Prioridade:** P2

### 9. Tarefas recorrentes
- **Descrição:** Regras de repetição (diária, semanal, dias da semana) com recriação automática.
- **Benefício:** Cobre rotinas sem cadastro manual constante.
- **Impacto no negócio:** Médio · **Complexidade:** Alta · **Prioridade:** P2

### 10. Quick Capture (captura instantânea)
- **Descrição:** Campo/atalho para criar tarefa em 1 passo, com parsing de data natural ("amanhã", "sexta").
- **Benefício:** Captura sem fricção — a tarefa entra antes de você esquecer.
- **Impacto no negócio:** Alto · **Complexidade:** Média · **Prioridade:** P1

### 11. Prioridade e etiquetas (tags)
- **Descrição:** Níveis de prioridade e tags livres (ex.: trabalho, pessoal, saúde) com cores.
- **Benefício:** Contexto visual e agrupamento flexível sem hierarquia rígida.
- **Impacto no negócio:** Médio · **Complexidade:** Baixa · **Prioridade:** P2

### 12. Modo foco / "Hoje"
- **Descrição:** Visão enxuta com as tarefas do dia e uma tarefa em destaque, escondendo o resto.
- **Benefício:** Combate a sobrecarga visual e aumenta conclusão diária.
- **Impacto no negócio:** Alto · **Complexidade:** Média · **Prioridade:** P2

---

## 💎 Features Premium / Wow

Funcionalidades de encantamento, engajamento e "delight" (mesmo em uso pessoal).

### 13. Gamificação leve (ofensiva/"streak" e conquistas)
- **Descrição:** Contador de dias consecutivos concluindo ao menos 1 tarefa + badges por marcos.
- **Benefício:** Motivação e hábito; recompensa o uso consistente.
- **Impacto no negócio:** Médio · **Complexidade:** Baixa · **Prioridade:** P2

### 14. Resumo semanal ("Weekly Review")
- **Descrição:** Painel automático: tarefas concluídas, tempo médio, ofensiva, foco da próxima semana.
- **Benefício:** Sensação de progresso e reflexão; fecha o ciclo de produtividade.
- **Impacto no negócio:** Médio · **Complexidade:** Média · **Prioridade:** P3

### 15. Tema e personalização visual
- **Descrição:** Modo claro/escuro/automático, cor de destaque e densidade da interface.
- **Benefício:** Conforto visual e sensação de "meu app".
- **Impacto no negócio:** Baixo · **Complexidade:** Baixa · **Prioridade:** P2

### 16. Animações de conclusão e microinterações
- **Descrição:** Feedback satisfatório ao marcar subtarefa/tarefa (check animado, confete sutil, transição de coluna).
- **Benefício:** Reforço positivo e prazer de uso.
- **Impacto no negócio:** Baixo · **Complexidade:** Baixa · **Prioridade:** P2

### 17. Comando por teclado (Command Palette)
- **Descrição:** Atalho (ex.: Ctrl/Cmd+K) para criar, buscar e navegar rapidamente.
- **Benefício:** Velocidade de power-user e sensação de app profissional.
- **Impacto no negócio:** Médio · **Complexidade:** Média · **Prioridade:** P3

---

## 🔮 Features Futuras

Visão de longo prazo e tecnologias emergentes a considerar.

### 18. Assistente de IA para organizar e quebrar tarefas
- **Descrição:** Sugerir subtarefas a partir do título da tarefa e priorizar o dia automaticamente.
- **Benefício:** Reduz o esforço mental de planejar e decompor.
- **Impacto no negócio:** Alto · **Complexidade:** Alta · **Prioridade:** P3

### 19. Colaboração / compartilhamento de listas (opcional)
- **Descrição:** Compartilhar uma lista com outra pessoa (futuro, caso o uso deixe de ser individual).
- **Benefício:** Abre caminho para uso compartilhado (família/dupla).
- **Impacto no negócio:** Médio (muda o público) · **Complexidade:** Alta · **Prioridade:** P3

### 20. Integrações externas (calendário, voz, e-mail)
- **Descrição:** Sincronizar prazos com Google Calendar, captura por voz e criação por e-mail.
- **Benefício:** Traz tarefas de onde elas nascem, sem trocar de app.
- **Impacto no negócio:** Médio · **Complexidade:** Alta · **Prioridade:** P3

### 21. PWA instalável + notificações
- **Descrição:** Instalar na tela inicial e receber lembretes de prazo.
- **Benefício:** Experiência próxima de app nativo a custo zero.
- **Impacto no negócio:** Alto · **Complexidade:** Média · **Prioridade:** P2

---

## Matriz de Priorização

| # | Feature | Valor p/ Usuário | Valor p/ Negócio | Esforço | Prioridade |
|---|---------|------------------|------------------|---------|------------|
| 1 | Edição inline | Alto | Alto | Baixo | **P1** |
| 2 | Drag & drop no Kanban | Alto | Alto | Médio | **P1** |
| 3 | Datas com prazo | Alto | Alto | Baixo | **P1** |
| 4 | Filtros e busca | Médio | Médio | Baixo | **P1** |
| 6 | Offline-first | Alto | Alto | Médio | **P1** |
| 7 | Progresso por subtarefas | Alto | Alto | Baixo | **P1** |
| 10 | Quick Capture | Alto | Alto | Médio | **P1** |
| 5 | Estados de loading/vazio | Médio | Médio | Baixo | P2 |
| 8 | Templates de tarefa | Médio | Médio | Médio | P2 |
| 9 | Tarefas recorrentes | Médio | Médio | Alto | P2 |
| 11 | Prioridade e tags | Médio | Médio | Baixo | P2 |
| 12 | Modo foco / Hoje | Alto | Alto | Médio | P2 |
| 13 | Gamificação (streak/badges) | Médio | Médio | Baixo | P2 |
| 15 | Tema/personalização | Baixo | Baixo | Baixo | P2 |
| 16 | Microinterações | Baixo | Baixo | Baixo | P2 |
| 21 | PWA + notificações | Alto | Alto | Médio | P2 |
| 14 | Weekly Review | Médio | Médio | Médio | P3 |
| 17 | Command Palette | Médio | Médio | Médio | P3 |
| 18 | IA para organizar | Alto | Alto | Alto | P3 |
| 19 | Colaboração | Médio | Médio | Alto | P3 |
| 20 | Integrações externas | Médio | Médio | Alto | P3 |

---

## Categorias por Objetivo

- **Ativação:** Quick Capture, Templates, estados vazios acolhedores.
- **Retenção:** Offline-first, Recorrência, Modo foco/Hoje, Gamificação (streak).
- **Encantamento:** Microinterações, Tema, Weekly Review, Command Palette.
- **Evolução:** IA, PWA, Integrações, Colaboração.
- **Receita:** N/A no curto prazo (uso pessoal, custo zero). Monetização só faria sentido se houver abertura para multiusuário.

---

## Recomendação de MVP (o mínimo que gera valor)

1. Edição inline (#1)
2. Drag & drop no Kanban (#2)
3. Datas com prazo (#3)
4. Filtros e busca (#4)
5. Progresso por subtarefas (#7)
6. Offline-first (#6)
7. Quick Capture (#10)

> Essas 7 features tornam o app **eficiente e intuitivo** sem estourar o free tier nem o escopo.
