# Backlog Priorizado — tarefas-vue

> **Agente:** Product Owner
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Método de priorização:** MoSCoW + valor de negócio × esforço × dependências × risco

---

## 1. Critérios de Priorização

| Critério          | Peso | Descrição                                              |
|-------------------|------|--------------------------------------------------------|
| Valor de negócio  | 40%  | Impacto para o usuário/objetivo do produto             |
| Esforço           | 25%  | Complexidade de desenvolvimento (menor = melhor)       |
| Dependências      | 20%  | Bloqueia outras entregas?                             |
| Risco             | 15%  | Incerteza técnica ou de produto                         |

**Escala de esforço:** Fibonacci (1, 2, 3, 5, 8, 13) em pontos de história.
**Escala de valor:** Alto / Médio / Baixo.

---

## 2. Épicos e Ordem de Entrega (Sprint Mapping)

| Sprint | Tema                        | Stories                          |
|--------|-----------------------------|----------------------------------|
| **S0** | Fundação                    | US15, US14 (setup Firebase), US01 |
| **S1** | CRUD completo de tarefas    | US02, US03, US04, US05           |
| **S2** | Progresso e status          | US06, US08, US13 (Kanban)        |
| **S3** | Encontrar e organizar       | US09, US10, US11, US12           |
| **S4** | Refinamento de UX           | US07, US16                       |

> Sprints indicativas para uso individual. A ordem respeita dependências técnicas.

---

## 3. Backlog Ordenado (por prioridade de execução)

| Prioridade | ID   | Story                          | Épico | Valor  | Esforço | Dep.             | MoSCoW |
|-----------:|------|--------------------------------|-------|--------|---------|------------------|--------|
| 1  | US01 | Criar tarefa                   | E1    | Alto   | 3       | —                | Must   |
| 2  | US14 | Persistir (Firebase)           | E7    | Alto   | 3       | US01, US05       | Must   |
| 3  | US02 | Listar tarefas                 | E1    | Alto   | 2       | US01             | Must   |
| 4  | US05 | Criar subtarefa                | E2    | Alto   | 3       | US01             | Must   |
| 5  | US06 | Marcar/desmarcar subtarefa     | E2    | Alto   | 2       | US05             | Must   |
| 6  | US08 | Status automático              | E3    | Alto   | 3       | US05, US06       | Must   |
| 7  | US03 | Editar tarefa                  | E1    | Alto   | 2       | US01             | Must   |
| 8  | US04 | Excluir tarefa                 | E1    | Alto   | 2       | US01             | Must   |
| 9  | US13 | Kanban por status              | E6    | Alto   | 5       | US08             | Must   |
| 10 | US15 | Interface bonita/profissional  | E8    | Alto   | 5       | transversal      | Must   |
| 11 | US09 | Buscar por nome                | E4    | Médio  | 2       | US02             | Should |
| 12 | US10 | Filtrar por status             | E4    | Médio  | 2       | US08             | Should |
| 13 | US11 | Ordenar por data de salvamento | E4    | Médio  | 2       | US02             | Should |
| 14 | US12 | Paginação (8 itens)            | E5    | Médio  | 2       | US02, US09, US11 | Should |
| 15 | US07 | Editar/excluir subtarefa       | E2    | Médio  | 3       | US05             | Should |
| 16 | US16 | Feedback de estados            | E8    | Médio  | 3       | US15             | Should |

**Total de pontos:** Must = 30 · Should = 16 · **Total = 46**

---

## 4. Definition of Ready (DoR)

Uma história está pronta para desenvolvimento quando:
- Tem formato "Como / Eu quero / Para que" e valor claro.
- Possui critérios de aceitação definidos (ver `acceptance-criteria.md`).
- Dependências identificadas e resolvidas ou planejadas.
- Estimada em pontos pela equipe.
- Sem bloqueios abertos (decisões de produto tomadas).

---

## 5. Definition of Done (DoD)

Uma história está concluída quando:
- Critérios de aceitação atendidos e verificados.
- Funciona nos estados previstos (feliz, vazio, erro).
- Dados persistidos corretamente quando aplicável.
- UI consistente com o padrão visual (Tailwind) e responsiva.
- Revisão de código aprovada.

---

## 6. Riscos e Mitigações

| ID  | Risco                                              | Impacto | Prob. | Mitigação                                                  |
|-----|----------------------------------------------------|---------|-------|------------------------------------------------------------|
| R1  | Regra de status para tarefa **sem subtarefas** indefinida | Médio   | Alta  | Decidir com stakeholder antes do S2; documentar na US08    |
| R2  | Sincronização lista × Kanban (dados divergentes)   | Alto    | Média | Fonte única de verdade no Pinia + Firestore (US14/US13)    |
| R3  | Configuração/quotas do Firebase                     | Médio   | Média | Configurar projeto cedo (S0); validar regras de segurança  |
| R4  | Paginação x Kanban (limites diferentes)            | Baixo   | Média | Definir limite/scroll por coluna no S2                      |
| R5  | Escopo de UI crescer demais                        | Médio   | Média | Fixar componentes base no S0 (US15) e reutilizar           |

---

## 7. Decisões Pendentes (ações de stakeholder)

1. **Status de tarefa sem subtarefas** — tratar como "A fazer" ou permitir concluir diretamente?
2. **Escopo de autenticação/multiusuário** — confirmar que fica fora do MVP.
3. **Limite de itens por coluna no Kanban** — definir número fixo ou scroll infinito.
4. **Comportamento de datas** — apenas informativa ou também vencimento/alerta?

---

## 8. Próximos Passos

1. Validar este backlog e as decisões pendentes com o stakeholder.
2. Detalhar critérios de aceitação com o time (QA/Tester).
3. Passar `requirements.md` e `user-stories.md` para arquitetura (architect/ddd/solution-architect).
