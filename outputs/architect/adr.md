# Architecture Decision Records (ADRs) — tarefas-vue

> **Agente:** Arquiteto de Software
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Etapa do template:** 5 — Documentar decisões arquiteturais
> **Base:** `architecture-diagram.md`, `tech-stack.md`, `design-patterns.md`, artefatos do Product Owner
> **Versão:** 1.0

---

## Índice

| ADR | Título | Status |
|-----|--------|--------|
| [ADR-001](#adr-001) | SPA Vue 3 client-first sobre BaaS (Firebase) | Aceito |
| [ADR-002](#adr-002) | TypeScript estrito + Vite | Aceito |
| [ADR-003](#adr-003) | Pinia como fonte única e status derivado em getters | Aceito |
| [ADR-004](#adr-004) | Subtarefas embutidas no documento da tarefa | Aceito |
| [ADR-005](#adr-005) | Auth anônima para Security Rules no MVP | Aceito |
| [ADR-006](#adr-006) | Persistência offline do Firestore | Aceito |
| [ADR-007](#adr-007) | Atualização otimista com reconciliação via snapshot | Aceito |
| [ADR-008](#adr-008) | Tailwind CSS em vez de biblioteca de componentes | Aceito |
| [ADR-009](#adr-009) | Filtro/ordenação/paginação no cliente | Aceito |
| [ADR-010](#adr-010) | Entrega como PWA (vite-plugin-pwa) | Aceito |
| [ADR-011](#adr-011) | Repositório (adapter) sobre o Firestore | Aceito |
| [ADR-012](#adr-012) | Status de tarefa sem subtarefas | **Provisório** (pendente de stakeholder) |

> **Formato:** Contexto · Decisão · Consequências · Alternativas.

---

## ADR-001
### SPA Vue 3 client-first sobre BaaS (Firebase)
**Status:** Aceito

**Contexto.** O PO fixa Vue 3 + Pinia + Tailwind + Firebase + deploy na Vercel, para uso
individual e volume moderado. A lógica é majoritariamente reativa e local ao navegador; não há
requisito de SEO nem multiusuário no MVP.

**Decisão.** Adotar um SPA client-first em Vue 3, com Firestore como backend (BaaS) e Firebase
Auth anônima. Sem servidor de longa duração; serverless apenas para segredos/integrações futuras.

**Consequências.**
- (+) Simples e barato; entrega rápida; reatividade nativa; free tier suficiente.
- (+) Sem infraestrutura de backend para operar; deploy estático na Vercel.
- (−) Lógica de segurança concentrada em Security Rules; sem SSR/SEO (irrelevante aqui).
- (−) Acoplamento ao ecossistema Firebase (mitigado por ADR-011).

**Alternativas.** Nuxt 3 + backend próprio (descartado: complexidade/SSR desnecessários);
Supabase (fora das restrições do PO).

---

## ADR-002
### TypeScript estrito + Vite
**Status:** Aceito

**Contexto.** O domínio tem regras (status derivado, validação) que se beneficiam de tipagem.
É preciso DX rápido e build otimizado.

**Decisão.** TypeScript `strict: true` em todo o projeto, com Vite como build/dev server e
`vue-tsc` para checagem de tipos.

**Consequências.**
- (+) Menos bugs em modelos/payloads; refactors seguros; autocompletar robusto.
- (+) HMR instantâneo e build enxuto.
- (−) Curva inicial e custo de tipar (aceitável; domínio pequeno).

**Alternativas.** JavaScript puro (descartado: perde segurança de tipos).

---

## ADR-003
### Pinia como fonte única e status derivado em getters
**Status:** Aceito

**Contexto.** RNF6 exige consistência entre Lista e Kanban; E3/US08 define status derivado das
subtarefas. Armazenar `status` duplicado criaria divergência.

**Decisão.** `useTasksStore` centraliza as tarefas; Lista e Kanban são projeções. O status é
calculado por `deriveStatus(subtarefas)` e exposto em **getters/computed** — **nunca** persistido
nem editado manualmente.

**Consequências.**
- (+) Lista e Kanban sempre coerentes por construção.
- (+) Regra central testável e isolada (função pura).
- (−) Recalcular status a cada render/mutação (custo desprezível para centenas de tarefas).

**Alternativas.** Persistir `status` em campo (descartado: viola fonte única e regra do PO).

---

## ADR-004
### Subtarefas embutidas no documento da tarefa
**Status:** Aceito

**Contexto.** Cada tarefa tem poucas subtarefas; o status depende do conjunto completo. Listar
tarefas com status exige as subtarefas de todas as tarefas visíveis. Volume é moderado.

**Decisão.** Modelar subtarefas como **array embutido** no documento `users/{uid}/tasks/{taskId}`
(`subtasks: Subtask[]`).

**Consequências.**
- (+) Uma leitura traz tarefa + subtarefas (sem N+1); status calculável de imediato.
- (+) Atualizações atômicas da tarefa e suas subtarefas.
- (+) Simplicidade de queries (uma coleção).
- (−) Limite de 1 MB por documento (irrelevante para o volume esperado).
- (−) Atualização concorrente de subtarefas exige cuidado (single-user, baixo risco).

**Alternativas.** Subcoleção `subtasks` (descartada: múltiplas leituras/agregações e complexidade
desnecessárias para este volume; decisão difere da sugestão do feature-suggester por eficiência
de leitura e atomicidade).

---

## ADR-005
### Auth anônima para Security Rules no MVP
**Status:** Aceito

**Contexto.** O PO afirma uso individual e deixa autenticação/multiusuário fora do MVP, mas as
Security Rules precisam de identidade para restringir o acesso aos dados por dono.

**Decisão.** Usar `signInAnonymously()` no bootstrap, gerando um `uid` estável, e proteger a
coleção `users/{uid}/...` por regras que comparam `request.auth.uid`. **Sem telas de login** no MVP.

**Consequências.**
- (+) Dados protegidos por `uid` sem fricção ao usuário.
- (+) Caminho pronto para vincular conta (Google/Email) depois, preservando o `uid`.
- (−) Sessão anônima pode ser perdida ao limpar dados do navegador (documentar; opção de vincular conta).
- (−) Exige tratamento do estado de autenticação no bootstrap.

**Alternativas.** Banco público sem auth (descartado: inseguro); login obrigatório (descartado:
fricção fora do escopo do MVP).

---

## ADR-006
### Persistência offline do Firestore
**Status:** Aceito

**Contexto.** A premissa deseja offline como "desejável"; RNF4 pede feedback claro; RNF5 pede
percepção imediata. Conexões instáveis não devem quebrar a experiência.

**Decisão.** Habilitar cache persistente do Firestore (IndexedDB), com leitura offline e fila de
escritas sincronizadas ao reconectar.

**Consequências.**
- (+) App utilizável offline; inicialização rápida com cache.
- (+) Escritas offline são reconciliadas automaticamente.
- (−) Possíveis conflitos/estado "pendente" visível; exige indicador de sincronização.
- (−) Cache versionado — atenção em mudanças de schema.

**Alternativas.** Sem offline (descartado: pior UX em rede instável); Dexie custom (descartado:
redundante).

---

## ADR-007
### Atualização otimista com reconciliação via snapshot
**Status:** Aceito

**Contexto.** Ações de marcação de subtarefa e CRUD devem parecer instantâneas (RNF5), mas a
verdade é o Firestore. Precisamos de responsividade sem divergir do servidor.

**Decisão.** Aplicar a mudança no estado imediatamente (otimista), persistir via repositório e
reconciliar quando o `onSnapshot` chegar. Em erro, **rollback** + toast (US16).

**Consequências.**
- (+) UI ágil mesmo com latência.
- (+) Convergência garantida pelo snapshot.
- (−) Complexidade de rollback e de evitar "piscar" (reconciliação deve ser idempotente).
- (−) Necessita ids gerados no cliente (`crypto.randomUUID`).

**Alternativas.** Esperar confirmação do servidor (descartado: latência perceptível).

---

## ADR-008
### Tailwind CSS em vez de biblioteca de componentes
**Status:** Aceito

**Contexto.** O PO exige visual bonito/profissional e o UX definiu tokens e identidade próprios
("look calmo"). Bibliotecas impõem estilo e peso.

**Decisão.** Usar **Tailwind CSS** com tokens do design system; componentes base próprios em
`components/ui/`.

**Consequências.**
- (+) Controle total do visual; bundle leve; consistência via tokens.
- (−) Mais trabalho para montar componentes (mitigado por componentes base reutilizáveis).

**Alternativas.** Vuetify/PrimeVue (descartados: estilo imposto e peso).

---

## ADR-009
### Filtro, ordenação e paginação no cliente
**Status:** Aceito

**Contexto.** Volume moderado (centenas de tarefas). Status é derivado no cliente. Paginação de
8 itens e ordenação por data de salvamento são regras de UI. Combinar status derivado com queries
do Firestore exigiria índice/campo persistido.

**Decisão.** Carregar as tarefas do usuário e executar **busca, filtro por status, ordenação e
paginação (8/página)** no cliente, via `computed`/composables.

**Consequências.**
- (+) Simplicidade; sem índices compostos nem status persistido; resposta imediata (< 300 ms).
- (+) Busca incremental com debounce e resultados instantâneos.
- (−) Carrega o conjunto completo do usuário em memória (aceitável no escopo).
- (−) Se o volume crescer muito, migrar para queries/paginação no servidor.

**Alternativas.** Paginação/filtros no servidor (descartado: complexidade e conflito com status
derivado no MVP).

---

## ADR-010
### Entrega como PWA (vite-plugin-pwa)
**Status:** Aceito

**Contexto.** Uso pessoal, frequentemente no celular; instalação sem loja e boa performance são
desejáveis.

**Decisão.** Entregar como PWA instalável com `vite-plugin-pwa` (manifest, service worker,
precache do app shell), estendendo o offline do Firestore.

**Consequências.**
- (+) Instalável sem custo de loja; shell offline; sensação nativa.
- (−) Necessita versionamento de cache e cuidado com updates do SW.
- (−) Sem acesso total a APIs nativas (aceitável).

**Alternativas.** Capacitor/app nativo (descartado: fora do escopo).

---

## ADR-011
### Repositório (adapter) sobre o Firestore
**Status:** Aceito

**Contexto.** Evitar que componentes/stores acoplem-se ao Firestore e permitir testes e evolução
(troca de persistência). O feature-suggester e o PO assumem Firebase, mas o domínio não deve
depender disso.

**Decisão.** Definir `TaskRepository` (contrato) e implementar `FirestoreTaskRepository`. O resto
do app depende apenas do contrato, injetado na store.

**Consequências.**
- (+) Testes com repositório fake/in-memory; domínio e store desacoplados.
- (+) Troca/migração futura sem reescrever UI.
- (−) Uma camada extra de mapeamento (`mappers.ts`) a manter.
- (−) Leve indireção (aceitável).

**Alternativas.** Chamadas diretas ao SDK nos componentes (descartado: acoplamento e testes frágeis).

---

## ADR-012
### Status de tarefa sem subtarefas
**Status:** Provisório — pendente de decisão do stakeholder

**Contexto.** E3/US08 definem o status apenas quando há subtarefas. O PO sinaliza decisão
pendente (risco R1): tarefa **sem subtarefas** deve ser "A fazer" ou permitir conclusão direta?

**Decisão (provisória).** Tratar tarefa sem subtarefas como **`todo` ("A fazer")**, isolando a
regra em `deriveStatus` para permitir mudança sem impacto no resto do código.

**Consequências.**
- (+) Comportamento previsível e simples; alinhado ao default atual do UX (`04-maquina-de-estados-status`).
- (−) Não permite concluir uma tarefa sem criar subtarefas.
- (−) Requer revisão quando o stakeholder decidir.

**Alternativas.** Permitir conclusão direta (flag `completed` na tarefa), com regra de precedência
sobre o derivado das subtarefas. **Ação:** validar com stakeholder antes do S2 (ver backlog,
decisões pendentes).

---

## Decisões correlatas herdadas do Product Owner (a confirmar)

Estas não são decisões arquiteturais, mas afetam o desenho e permanecem **pendentes** no backlog:

1. Escopo de autenticação/multiusuário — confirmado **fora do MVP** (ADR-005 prepara o caminho).
2. Limite de itens por coluna no Kanban — definir fixo vs scroll (impacta apenas `KanbanView`).
3. Comportamento de datas — informativa vs vencimento/alerta (impacta modelo/validação).
