# Stack Tecnológica — tarefas-vue

> **Agente:** Arquiteto de Software
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Etapa do template:** 2 — Escolher a stack tecnológica
> **Base:** `requirements.md` (RNF1–RNF2 + restrições), `outputs/feature-suggester/tech-stack-suggestions.md`
> **Versão:** 1.0

---

## 1. Resumo da stack

| Camada | Escolha | Versão-alvo | Alternativa descartada |
|--------|---------|-------------|------------------------|
| Linguagem | **TypeScript** (strict) | 5.x | JavaScript puro (sem type safety) |
| Framework | **Vue 3** (`<script setup>`, Composition API) | 3.4+ | Nuxt 3 |
| Build/dev server | **Vite** | 5+ | Vue CLI (obsoleto) |
| Roteamento | **Vue Router** | 4.x | Nuxt routing |
| Estado | **Pinia** | 2.x | Composables puros / Vuex |
| Estilo | **Tailwind CSS** | 3.x | Vuetify / PrimeVue |
| Ícones | **Lucide** (via `lucide-vue-next`) | atual | Heroicons |
| Datas | **date-fns** | 3.x | Day.js |
| Backend/BaaS | **Firebase** (Firestore + Auth) | SDK modular 10/11 | Backend próprio / Supabase |
| Persistência offline | **Firestore persistence** (IndexedDB) | nativo | Dexie |
| PWA | **vite-plugin-pwa** | atual | Capacitor |
| Testes unitários | **Vitest** | atual | Jest |
| Testes E2E | **Playwright** | atual | Cypress |
| Lint/format | **ESLint + Prettier** | atual | Biome |
| CI/CD + hosting | **Vercel** (Git deploy) | — | Firebase Hosting |
| Observabilidade | **Vercel Analytics** (+ Sentry opcional) | — | LogRocket |

> **Stack mínima do MVP:** Vue 3 + Vite + TS + Pinia + Tailwind + Firestore (offline) + Auth
> anônima + Vercel + PWA + Vitest/ESLint/Prettier.

---

## 2. Critérios de avaliação

A escolha considerou, em ordem de peso para este projeto:

| Critério | Peso | Justificativa |
|----------|------|---------------|
| Alinhamento às restrições fixas | 35% | PO fixa Vue 3 + Pinia + Tailwind + Firebase + Vercel |
| Produtividade / simplicidade | 25% | Uso individual, escopo enxuto, entrega rápida |
| Performance e leveza | 15% | UI interativa de Kanban e reatividade |
| Segurança | 10% | Regras do Firestore e gestão de segredos |
| Manutenibilidade | 10% | TypeScript, padrões, testes |
| Custo (free tier) | 5% | Sem custo recorrente no MVP |

---

## 3. Frontend

### 3.1 Vue 3 + Vite + TypeScript
- **Por quê:** decisão fixa do PO (RNF1); reatividade ideal para status derivado e drag & drop;
  Vite entrega HMR instantâneo e build otimizado; TypeScript reduz bugs em modelos e regras.
- **Alternativa:** Nuxt 3 — descartado. App pessoal autenticado não precisa de SSR/SEO e o SPA
  é mais simples/barato. *(ADR-001)*
- **Convenções:** Composition API com `<script setup lang="ts">`, sem Options API.

### 3.2 Vue Router
- Rotas mínimas: `/` (redireciona para `/tasks`), `/tasks` (lista), `/kanban`.
- O **toggle Lista/Kanban** pode ser rota (deep-link) ou estado de store. Recomendado rota para
  permitir recarregar mantendo a view; filtros/ordenação vivem na query string.

### 3.3 Pinia
- **Por quê:** store oficial, devtools, tipagem; centraliza tarefas, filtros e UI.
- **Uso:** setup stores; estado de tarefas normalizado por `id`; **getters** para status, filtros,
  ordenação e paginação (derivados, nunca duplicados). *(ADR-003)*

### 3.4 Tailwind CSS
- **Por quê:** visual próprio e leve, alinhado ao design system do UX; bundle pequeno.
- **Alternativa:** Vuetify — descartado para não impor identidade visual e peso. *(ADR-008)*
- **Tokens:** usar os papéis de cor/tipografia definidos em `outputs/ux/design-system.md`.

### 3.5 Bibliotecas auxiliares
- **lucide-vue-next** — ícones consistentes e tree-shakeable.
- **date-fns** — formatação/comparação de datas sem dependência pesada.
- **Vue Draggable (opcional)** — drag & drop no Kanban, **apenas se** entrar no escopo da view
  (não é requisito Must; movimentação por status continua derivada das subtarefas).

---

## 4. Backend e persistência

### 4.1 Cloud Firestore (SDK modular)
- **Por quê:** persistência fixa do PO (RNF2); tempo real via `onSnapshot`; offline nativo.
- **Modelo:** `users/{uid}/tasks/{taskId}` com subtarefas **embutidas** (ADR-004).
- **Leitura:** `onSnapshot` **somente na tela ativa**; evitar listeners globais/duplicados.
- **Escrita:** via repositório (ações da store), com atualização otimista (ADR-007).

### 4.2 Firebase Auth (anônima)
- **Por quê:** habilita Security Rules por `uid` sem fricção de login no MVP; caminho aberto para
  vincular conta (Google/Email) depois. *(ADR-005)*
- **Escopo:** sem telas de autenticação nesta versão; `signInAnonymously()` no bootstrap.

### 4.3 Persistência offline
- Habilitar **cache persistente** do Firestore (`initializeFirestore` +
  `persistentLocalCache`/`enableIndexedDbPersistence`).
- Garante leitura offline e fila de escrita; reconciliação posterior via snapshot. *(ADR-006)*

### 4.4 Security Rules
- Obrigatórias mesmo em uso individual: `allow read, write: if request.auth.uid == uid`.
- Revisar no S0 antes de qualquer dado real. Nunca deixar o banco aberto.

---

## 5. Infraestrutura e entrega

### 5.1 Vercel
- Deploy contínuo por push no GitHub; preview por branch.
- Config do Firebase via **variáveis de ambiente** (nunca no repositório).
- `vercel.json` para fallback de SPA (rewrite para `/index.html`).

### 5.2 PWA
- **vite-plugin-pwa**: manifest, service worker, precache do app shell, instalável.
- Estratégia de cache: shell em cache-first; dados vêm do Firestore (offline próprio).
- Alternativa: Capacitor — descartado (publicação em loja fora do MVP). *(ADR-010)*

### 5.3 CI/CD
- Checagens no pipeline (GitHub Actions ou Vercel): `type-check`, `lint`, `test`, `build`.
- Bloquear merge/deploy se lint/testes falharem.

---

## 6. Qualidade e ferramentas

| Necessidade | Ferramenta | Observação |
|-------------|------------|------------|
| Testes unitários | **Vitest** | Foco em domínio (`deriveStatus`, validators) e store |
| Testes de componente | **@vue/test-utils** | Componentes críticos (form, card, kanban) |
| Testes E2E | **Playwright** | Fluxos CRUD + persistência (opcional no MVP) |
| Lint | **ESLint** (`vue`, `@typescript-eslint`) | Regras do projeto |
| Formatação | **Prettier** | Consistência automática |
| Type-check | **vue-tsc** | `strict: true` |
| Datas | **date-fns** | Sem moment.js |
| Ícones | **lucide-vue-next** | Tree-shakeable |
| Analytics | **Vercel Analytics** | Leve; Sentry opcional |

> O `tester` define a estratégia detalhada; esta stack apenas habilita as ferramentas.

---

## 7. Configuração e segredos

- Variáveis públicas do Firebase (`VITE_FIREBASE_*`) ficam no `.env`/Vercel. A config do Firebase
  **não é segredo**, mas deve vir de env para evitar divergência entre ambientes.
- Segredos reais (serverless/IA) **nunca** no bundle do cliente.
- `.env` no `.gitignore`; fornecer `.env.example` documentado.
- Um projeto Firebase por ambiente quando possível (dev/prod) ou, no mínimo, coleções separadas.

---

## 8. O que NÃO será usado (e por quê)

| Descartado | Motivo |
|------------|--------|
| Nuxt 3 / SSR | App pessoal autenticado não precisa de SEO; SPA é mais simples |
| Vuetify / PrimeVue | Imporia identidade visual e peso; Tailwind dá controle |
| Vuex | Pinia é o padrão atual, mais simples e tipado |
| Backend de longa duração | Firestore cobre o MVP; serverless entra só para segredos/integrações |
| Dexie (cache extra) | Persistência offline do Firestore já cobre o caso |
| Capacitor | Fora do escopo (lojas de app) |
| moment.js | Substituído por date-fns (leve e funcional) |

---

## 9. Custos (free tier)

- **Vercel:** hosting estático + previews no plano gratuito.
- **Firebase:** quotas diárias gratuitas do Firestore e Auth; risco baixo para single-user.
- **Controle de custo:** listeners só na tela ativa, status calculado no cliente, sem escritas em
  loop, sem polling.

---

## 10. Riscos da stack e mitigações

| Risco | Mitigação |
|-------|-----------|
| Acoplamento ao Firebase | Repositório (`taskRepository`) abstrai a implementação (ADR-011) |
| Regras de segurança mal configuradas | Revisão no S0 + testes com Firebase Emulator |
| Quotas/escritas excessivas | `onSnapshot` restrito + cálculo no cliente |
| Tailwind gerar classes inconsistentes | Tokens e componentes base definidos no design system |
| PWA com cache preso | Versionamento do service worker + estratégia de update |

---

## 11. Recomendação final

Adotar **Vue 3 + Vite + TypeScript + Pinia + Tailwind**, com **Firestore (offline) + Auth
anônima**, deploy na **Vercel** como **PWA**, testes com **Vitest** e qualidade com
**ESLint/Prettier + vue-tsc**. A stack atende exatamente às restrições do PO, mantém o custo
zero no MVP e deixa o caminho aberto para IA, notificações e conta vinculada sem retrabalho
estrutural. As decisões estão formalizadas em `adr.md`.
