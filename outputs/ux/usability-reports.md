# Relatório de Usabilidade e Refinamento — tarefas-vue

> **Agente:** UX Designer
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Etapas do template:** 4 — Testar usabilidade · 5 — Refinar o design (implementar feedback, otimizar fluxos, melhorar acessibilidade, documentar decisões)
> **Base:** `wireframes/`, `prototypes/`, `user-research.md`, critérios de aceitação do PO

---

## 1. Plano de teste de usabilidade

| Item | Definição |
|------|-----------|
| **Objetivo** | Validar se os fluxos centrais são compreensíveis, rápidos e sem fricção |
| **Método** | Teste moderado, presencial/remoto, think-aloud |
| **Participantes** | 5 (3 perfis Ana/Bruno/Carla + 2 variados); recrutar por perfil de uso pessoal |
| **Material** | Protótipo navegável (Figma) ou build Vue do MVP |
| **Duração** | 30–40 min por sessão |
| **Facilitação** | Roteiro fixo; sem induzir a resposta; encorajar a "pensar em voz alta" |
| **Registro** | Gravação (com consentimento), notas por tarefa, métricas e observações |
| **Sessões** | 5–8 (parar quando padrões se repetirem) |

> **Status atual deste relatório:** a seção 4 traz uma **avaliação heurística** (especialista, sobre os wireframes/protótipos)
> como linha de base. As métricas da seção 3 e os resultados de teste com usuários devem ser **preenchidos após as sessões reais**.

---

## 2. Cenários e tarefas de teste

| # | Cenário (instrução ao participante) | US | Sucesso esperado | Tempo-alvo |
|---|-------------------------------------|----|------------------|-----------|
| T1 | "Crie uma tarefa chamada 'Entregar relatório' para 20/12." | US01 | Tarefa criada e visível | < 30 s |
| T2 | "Adicione três subtarefas a essa tarefa." | US05 | 3 subtarefas vinculadas | < 40 s |
| T3 | "Marque uma subtarefa como concluída e me diga o que mudou." | US06/US08 | Status vira "Fazendo" + explica | < 15 s |
| T4 | "Conclua todas as subtarefas e observe o status." | US08 | Status vira "Feita" | < 15 s |
| T5 | "Encontre a tarefa 'Entregar relatório' pelo nome." | US09 | Encontra rapidamente | < 20 s |
| T6 | "Mostre apenas as tarefas 'A fazer' e ordene pelas mais recentes." | US10/US11 | Filtro+ordenação corretos | < 25 s |
| T7 | "Navegue para a próxima página da lista." | US12 | Página 2 com 8 itens | < 10 s |
| T8 | "Vá para o quadro Kanban e localize a tarefa que você concluiu." | US13 | Encontra em "Feitas" | < 15 s |
| T9 | "Exclua uma tarefa e depois desfaça, se possível." | US04 | Confirmação + undo | < 20 s |
| T10 | "Recarregue a página e confira se seus dados continuam lá." | US14 | Dados persistem | < 15 s |

**Cenário de recuperação de erro (opcional):** simular queda de rede ao marcar subtarefa → verificar feedback e rollback (US14/US16).

---

## 3. Métricas e metas

| Métrica | Definição | Meta (MVP) |
|---------|-----------|-----------|
| **Taxa de sucesso** | % de tarefas concluídas sem ajuda | ≥ 90% |
| **Tempo por tarefa** | Mediana de conclusão | ≤ tempos-alvo da seção 2 |
| **Erros críticos** | Ações que impedem conclusão | 0 por tarefa |
| **Cliques/taps** | Passos para concluir | Mínimo viável (ex.: criar ≤ 4) |
| **SUS** | System Usability Scale (0–100) | ≥ 80 ("excelente") |
| **Compreensão do status** | % que explica corretamente A fazer/Fazendo/Feita | ≥ 90% |
| **Satisfação (1–5)** | Percepção de leveza/clareza | ≥ 4.2 |
| **Acessibilidade** | Conclusão por teclado das tarefas T1–T10 | 100% |

### 3.1 Planilha de resultados (preencher após testes)

| Participante | Perfil | T1 | T2 | … | T10 | Sucesso% | SUS | Notas |
|--------------|--------|----|----|---|-----|----------|-----|-------|
| P1 | Ana | ☐ | ☐ | ☐ | ☐ | — | — | — |
| P2 | Bruno | ☐ | ☐ | ☐ | ☐ | — | — | — |
| P3 | Carla | ☐ | ☐ | ☐ | ☐ | — | — | — |
| P4 | — | ☐ | ☐ | ☐ | ☐ | — | — | — |
| P5 | — | ☐ | ☐ | ☐ | ☐ | — | — | — |

---

## 4. Avaliação heurística (linha de base — 10 heurísticas de Nielsen)

| # | Heurística | Observação nos wireframes/protótipos | Severidade |
|---|------------|--------------------------------------|------------|
| 1 | Visibilidade do status do sistema | Status derivado + barra + toasts + skeletons cobrem bem | Baixa |
| 2 | Correspondência com o mundo real | Rótulos claros ("A fazer/Fazendo/Feitas", "Subtarefas") | Baixa |
| 3 | Controle e liberdade do usuário | Cancelar, "Limpar filtros", "Desfazer" exclusão | Baixa |
| 4 | Consistência e padrões | Lista ↔ Kanban na mesma fonte; tokens no design system | Baixa |
| 5 | Prevenção de erro | Confirmação de exclusão; validação inline | Média |
| 6 | Reconhecer em vez de lembrar | Filtros/busca visíveis; resumo por status | Baixa |
| 7 | Flexibilidade e eficiência | Adição em fluxo (Enter), busca incremental, atalhos | Média |
| 8 | Estética e minimalismo | Cards respiráveis, 8/página, header enxuto | Baixa |
| 9 | Recuperação de erro | Retry + rollback + mensagens claras | Média |
| 10 | Ajuda e documentação | Empty states educativos; falta ajuda contextual | Média |

### 4.1 Problemas potenciais identificados (pré-teste)

| ID | Problema | Heurística | Severidade | Recomendação |
|----|----------|------------|------------|--------------|
| P1 | Caso "tarefa sem subtarefas" indefinido pode confundir | 1/4 | **Alta** | Decidir A/B antes do S2; prototipar ambos |
| P2 | Drag & drop no Kanban pode sugerir edição manual de status | 4 | Média | Não permitir setar status; usar abas no mobile |
| P3 | Ações editar/excluir só no hover são invisíveis no toque | 7 | Média | Menu "⋯" sempre visível no mobile |
| P4 | Texto truncado de descrição pode esconder contexto | 6 | Baixa | Tooltip/expandir no detalhe |
| P5 | Falta de confirmação ao fechar modal com alterações | 5 | Média | Dialog de descarte |
| P6 | Sem feedback quando busca não retorna | 1/9 | Média | Empty state "sem resultado" + limpar |
| P7 | Datas no passado sem tratamento visual | 1 | Baixa | Definir destaque de atraso (se decidido) |
| P8 | Falta ajuda contextual para iniciantes | 10 | Baixa | Microcopy nos empty states (já previsto) |

> As severidades são estimadas por especialista e devem ser revalidadas com dados reais dos testes.

---

## 5. Feedback qualitativo — temas esperados (validar com usuários)

| Tema | Hipótese de feedback | Ação de design associada |
|------|----------------------|--------------------------|
| Progresso | "Gostei de ver a barra andar" | Reforçar animação de conclusão |
| Velocidade | "Busca tem que ser na hora" | Manter debounce curto + resultado <300ms |
| Status | "Não quero pensar em status" | Status 100% derivado |
| Simplicidade | "Formulário curto é ótimo" | 1 campo obrigatório |
| Confiança | "Recarregar não pode sumir nada" | Persistência + retry |
| Mobile | "Ações escondidas no hover incomodam" | Menu sempre visível |

---

## 6. Refinamento do design (etapa 5)

### 6.1 Feedback implementado nos artefatos

| Achado/Heurística | Refinamento aplicado | Onde |
|-------------------|----------------------|------|
| Ações invisíveis no mobile (P3) | Menu "⋯" sempre visível em telas pequenas | `wireframes/02`, `03` |
| Fechar modal com perda de dados (P5) | Confirmação de descarte | `prototypes/01` (Fluxo B) |
| Sem resultado de busca (P6) | Empty state dedicado + "Limpar filtros" | `wireframes/06` |
| Exclusão irreversível | Toast com "Desfazer" (soft delete por janela) | `prototypes/01` (Fluxo C) |
| Status confuso (P1) | Duas opções prototipadas (A/B) + recomendação | `prototypes/04` |
| Movimento sem propósito | Tokens de movimento + reduced-motion | `prototypes/03` |

### 6.2 Otimização de fluxos

- **Criação rápida:** Nome como único obrigatório; data opcional; Enter para salvar.
- **Adição em fluxo:** Enter adiciona subtarefa e refoca o campo.
- **Contexto preservado:** busca/filtro/ordenação e página sobrevivem à troca de view e à abertura/fechamento de detalhe.
- **Resposta imediata:** marcação de subtarefa otimista com rollback em falha.
- **Menos cliques:** filtro rápido por chips de status no topo da lista.

### 6.3 Melhorias de acessibilidade

- Foco preso e retorno de foco em modais/drawer.
- `aria-live` para mudança de status e toasts.
- `role="progressbar"` com valores textuais.
- Status com ícone + texto (não só cor).
- Contraste AA e anel de foco visível.
- Alvos de toque ≥ 44px; navegação por teclado de T1–T10.

### 6.4 Registo de decisões de design

| ID | Decisão | Justificativa | Status |
|----|---------|---------------|--------|
| DD1 | Status derivado como **função pura** (nunca editável) | Confiança e consistência lista×Kanban (UX-N1/N7) | Aprovado |
| DD2 | Kanban é **projeção**, não fonte de verdade | Evita divergência de dados | Aprovado |
| DD3 | Marcação de subtarefa **otimista** | Percepção de velocidade | Aprovado |
| DD4 | Exclusão com **Desfazer** (soft delete por janela) | Reduz erro irreversível | Aprovado |
| DD5 | **Mobile:** Kanban em **abas** por status | Usabilidade em telas pequenas | Recomendado |
| DD6 | **1 campo obrigatório** (Nome) na criação | Leveza (H3/formulário curto) | Aprovado |
| DD7 | Caso **sem subtarefas:** Opção B (concluir direto) | Uso pessoal/trivial; pendente de validação | **Pendente** |
| DD8 | Datas: apenas informativas no MVP | Escopo (decisão do PO pendente) | Pendente |
| DD9 | Limite do Kanban: **scroll por coluna** + contadores | UX-N8/R4 | Recomendado |

---

## 7. Checklist de acessibilidade (WCAG 2.1 AA — base)

- [ ] Contraste texto ≥ 4.5:1 / UI e foco ≥ 3:1
- [ ] Navegação completa por teclado
- [ ] Foco visível e lógico
- [ ] Rótulos e nomes acessíveis em todos os controles
- [ ] Mensagens de erro associadas ao campo (`aria-describedby`)
- [ ] Estados dinâmicos anunciados (`aria-live`)
- [ ] Informação não só por cor
- [ ] `prefers-reduced-motion` respeitado
- [ ] Zoom 200% sem perda de conteúdo/funcionalidade
- [ ] Modal com focus trap e restauração de foco

---

## 8. Próximos passos

1. **Executar** as sessões (5–8) com protótipo navegável; preencher a planilha (3.1).
2. **Analisar** sucesso, tempo, erros e SUS; atualizar severidades da seção 4.1.
3. **Priorizar** correções por severidade × esforço; registrar decisões em 6.4.
4. **Re-testar** após refinamentos (mín. 3 participantes) para confirmar melhorias.
5. **Handoff:** repassar `wireframes/`, `prototypes/`, `design-system.md` e este relatório para `ui-designer` e `frontend-dev`.
6. **Decisões de produto pendentes** (com PO/stakeholder): sem-subtarefas (DD7), datas (DD8), limite do Kanban (DD9).

---

## 9. Resumo executivo

- Os fluxos centrais estão bem definidos e cobrem os estados felizes, vazios, de carregamento e de erro.
- O maior risco de UX é o **caso "tarefa sem subtarefas"** (severidade alta) — requer decisão antes da implementação.
- Consistência lista ↔ Kanban e feedback otimista são as alavancas de confiança e percepção de leveza.
- Acessibilidade está tratada como requisito desde o wireframe, não como retrabalho.
- Falta apenas a **validação com usuários reais** para converter esta linha de base em evidências e fechar o ciclo de refinamento.
