# Recomendações de Stack Tecnológica — tarefas-vue

> **Agente:** Feature Suggester
> **Projeto:** Sistema web pessoal de tarefas
> **Escala esperada:** Pequena (usuário único; dezenas/centenas de tarefas)
> **Restrições:** Hospedagem gratuita na **Vercel** + persistência no **Firebase**
> **Nome do projeto sugere:** **Vue.js**

---

## Resumo da Stack Recomendada (MVP)

| Camada | Escolha principal | Alternativa |
|--------|--------------------|-------------|
| **Frontend** | Vue 3 + Vite + `<script setup>` | Nuxt 3 |
| **State management** | Pinia | VueUse + composables |
| **UI library** | Vuetify **ou** Tailwind CSS + headless | PrimeVue / shadcn-vue |
| **Drag & drop** | Vue Draggable (SortableJS) | dnd-kit (wrapper) |
| **Backend** | Vercel Serverless Functions (opcional) | Firebase Cloud Functions |
| **Autenticação** | Firebase Auth (Google/Email) | Anonymous Auth (single-user) |
| **Banco de dados** | Cloud Firestore | Realtime Database |
| **Cache/offline** | Firestore offline persistence | IndexedDB via Dexie |
| **Infraestrutura** | Vercel (deploy + CI/CD via Git) | Firebase Hosting |
| **Mobile** | PWA (instalável) | Capacitor (se virar app nativo) |
| **Ferramentas** | Vitest, ESLint, Prettier, Firebase Analytics | Sentry, Playwright |

---

## 1. Frontend

### Principal: **Vue 3 + Vite + `<script setup>` + TypeScript**
- **Justificativa:** nome do projeto (`tarefas-vue`); Vue 3 é reativo, leve e ideal para UIs interativas de Kanban. Vite entrega dev server instantâneo e build otimizado. `<script setup>` + TypeScript dão DX excelente e menos bugs.
- **Por que encaixa:** drag & drop, atualização de status em tempo real e reatividade das subtarefas são triviais com reatividade do Vue.
- **Alternativa:** **Nuxt 3** se quiser SSR/SEO/routing pronto — mas para app pessoal autenticado, SPA com Vue Router basta e é mais simples/barato.

### State management: **Pinia**
- **Justificativa:** oficial, simples, devtools ótimas. Centraliza tarefas, filtros e UI state.
- **Alternativa:** composables puros (`ref`/`computed`) + VueUse para apps ainda menores.

### UI library
- **Opção A — Tailwind CSS + componentes headless (recomendado para identidade própria):** controle total do visual, bundle pequeno, fácil criar o "look calmo".
- **Opção B — Vuetify:** componentes prontos (cards, dialogs, kanban com listas), produtividade alta.
- **Alternativa:** PrimeVue, shadcn-vue.
- **Trade-off:** Vuetify acelera, mas impõe estilo; Tailwind dá liberdade e leveza, porém exige montar componentes.

### Drag & drop
- **Vue Draggable (SortableJS):** maduro, suporte a colunas e reordenação, integra bem com Vue 3.
- **Alternativa:** dnd-kit wrapper.

---

## 2. Backend

### Principal: **Vercel Serverless Functions (uso pontual)**
- **Justificativa:** a maior parte da lógica é client-side + Firestore direto. Serverless na Vercel entra só para o que exige segredo/segurança (ex.: chamadas de IA, integrações, webhooks).
- **Trade-off:** free tier generoso; funções não substituem um backend de longa duração, mas atendem bem uso pessoal.

### Alternativa: **Firebase Cloud Functions**
- **Quando:** se a lógica ficar mais próxima do Firestore (triggers, agendamentos de recorrência, notificações).

### Regras de segurança
- **Firebase Security Rules** são obrigatórias mesmo em single-user (garantir que só o dono leia/escreva).
- **Trade-off:** cuidar das regras evita exposição de dados; sem elas, o banco fica aberto.

---

## 3. Autenticação

### Principal: **Firebase Auth**
- **Métodos:** Google Sign-In (1 clique) e/ou Email/Senha.
- **Alternativa:** **Anonymous Auth** para começar sem fricção (depois vincular a uma conta).
- **Justificativa:** integra nativamente com Firestore (uid), gratuito, simples.
- **Trade-off:** dependência do ecossistema Firebase, mas já é a escolha de persistência.

---

## 4. Banco de Dados

### Principal: **Cloud Firestore**
- **Modelo sugerido:**
  - `users/{uid}/tasks/{taskId}` → `{ nome, descricao, data, prioridade, tags, ordem, status, createdAt }`
  - `users/{uid}/tasks/{taskId}/subtasks/{subId}` → `{ nome, done, ordem }`
- **Status derivado** pode ser calculado no cliente (economiza escritas) e/ou mantido por Cloud Function.
- **Offline:** habilitar **persistência offline** do Firestore (`enableIndexedDbPersistence` / cache) → app funciona sem internet.
- **Alternativa:** **Realtime Database** (mais simples, custo previsível) — porém Firestore é mais flexível para queries e estrutura de subtarefas.

### Cache/offline adicional
- **IndexedDB via Dexie** se precisar de cache próprio/consultas locais avançadas.
- **Trade-off:** Firestore offline já cobre a maioria; Dexie só se quiser controle fino.

### Custos / free tier
- Firestore tem **quotas diárias gratuitas**; para single-user o risco é baixo, mas **evite listeners globais desnecessários** e escritas em loop.
- **Boas práticas:** usar `onSnapshot` apenas na tela ativa; calcular status no cliente.

---

## 5. Infraestrutura

### Principal: **Vercel**
- **Deploy:** conexão com GitHub → deploy automático por push (CI/CD incluso).
- **Preview deployments** por branch (grátis).
- **Serverless Functions** para endpoints eventuais.
- **Justificativa:** atende 100% a restrição de hospedagem gratuita e integra com SPA Vue/Vite perfeitamente.

### Alternativa: **Firebase Hosting**
- Se preferir manter tudo no Firebase (Hosting + Firestore + Auth num só lugar).
- **Trade-off:** Vercel tem DX/CI superior e funções fáceis; Firebase Hosting unifica cobrança/gestão.

### Variáveis de ambiente
- Config do Firebase via **env vars** na Vercel (não versionar chaves).

---

## 6. Mobile

### Principal: **PWA (instalável)**
- **Justificativa:** instalar na home, notificações e sensação nativa **sem** custo de loja. Ideal para uso pessoal.
- **Ferramentas:** `vite-plugin-pwa` (service worker, manifest, offline).
- **Alternativa:** **Capacitor** para gerar apps iOS/Android nativos caso queira publicar em loja no futuro.
- **Trade-off:** PWA é gratuito e suficiente; Capacitor adiciona complexidade de build mobile.

---

## 7. Ferramentas Auxiliares

| Necessidade | Recomendação | Alternativa |
|-------------|--------------|-------------|
| Testes unitários | **Vitest** | Jest |
| Testes E2E | **Playwright** | Cypress |
| Lint/format | **ESLint + Prettier** | Biome |
| Analytics de uso | **Firebase Analytics** / Vercel Analytics | Umami (self-host) |
| Monitoramento de erros | **Sentry** (free tier) | LogRocket |
| Ícones/UI | **Iconify / Lucide** | Heroicons |
| Datas | **date-fns** | Day.js |
| IA (futuro) | **Vercel AI SDK** + provedor (ex.: OpenAI/Gemini) | Cloud Functions + API |

---

## 8. Stack Mínima (MVP) vs. Stack Ideal (Evolução)

### 🟢 Stack Mínima — MVP
```
Vue 3 + Vite + TypeScript
Pinia
Tailwind CSS (ou Vuetify)
Vue Draggable
Firebase Auth (Google/Email)
Cloud Firestore (+ offline persistence)
Vercel (deploy gratuito)
vite-plugin-pwa (instalável)
Vitest + ESLint/Prettier
```

### 🔵 Stack Ideal — com evolução
```
+ Vercel Serverless Functions (IA/integrações)
+ Firebase Cloud Functions (recorrência/notificações agendadas)
+ Sentry + Analytics
+ Playwright (E2E)
+ Dexie (cache local avançado, se necessário)
+ Capacitor (se publicar em lojas)
```

---

## 9. Trade-offs Consolidados

| Decisão | Ganho | Custo/Risco |
|---------|-------|-------------|
| SPA Vue (vs Nuxt) | Simples, rápido, barato | Sem SSR/SEO (irrelevante p/ app pessoal) |
| Firestore direto no cliente | Menos backend, tempo real | Exige Security Rules bem feitas |
| Status calculado no cliente | Economiza escritas (free tier) | Consistência depende do app (ok p/ single-user) |
| Tailwind (vs Vuetify) | Visual próprio e leve | Mais trabalho de componentes |
| PWA (vs Capacitor) | Grátis, sem loja | Sem acesso total a APIs nativas |
| Vercel (vs Firebase Hosting) | DX/CI excelente | Dois provedores (Vercel + Firebase) |

---

## 10. Tecnologias Emergentes a Considerar

- **Vercel AI SDK** — para a feature futura de IA quebrar tarefas em subtarefas.
- **Local-first sync engines** (ex.: evoluções do Firestore offline / CRDTs) — para sincronização ainda mais robusta.
- **Web Push (Notification API)** — lembretes de prazo no PWA.
- **View Transitions API** — microinterações fluidas no Kanban sem libs pesadas.
- **Observabilidade leve** — Vercel Analytics + Sentry para detectar problemas cedo.

---

## 11. Recomendação Final

Para o `tarefas-vue`, a stack vencedora é **Vue 3 + Vite + TypeScript + Pinia + Tailwind**, com **Firestore (offline) + Firebase Auth** e deploy na **Vercel** como **PWA**. Isso atende exatamente às restrições (grátis, Vercel + Firebase), é leve o suficiente para uso pessoal e já deixa o caminho aberto para IA, recorrência e integrações **sem retrabalho estrutural**.
