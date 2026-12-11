# Design System — tarefas-vue

> **Agente:** UX Designer *(fundamentos de interação e acessibilidade; refino visual final com `ui-designer`)*
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Etapa do template:** 5 — Refinar/documentar design (base de consistência)
> **Stack de estilo:** Tailwind CSS · **Stack de UI:** Vue 3 + Pinia

---

## 1. Princípios de design

1. **Clareza primeiro.** O que falta, o que está em andamento e o que foi feito deve ser óbvio de relance.
2. **Leveza.** Pouca burocracia, poucos cliques, formulários curtos.
3. **Progresso visível.** Status, barra e movimento comunicam avanço.
4. **Consistência.** Mesmos padrões para os mesmos conceitos (lista ↔ Kanban).
5. **Acessível por padrão.** Contraste, foco, teclado e ARIA desde o início.
6. **Beleza funcional.** Estética a serviço da legibilidade, não o contrário.

---

## 2. Tokens de cor

> Valores de referência (hex) para o MVP. `ui-designer` pode ajustar a paleta final mantendo os **papéis** e o contraste AA. Suportar **claro** e **escuro**.

### 2.1 Cores semânticas base

| Token | Papel | Claro (ref.) | Escuro (ref.) |
|-------|-------|--------------|----------------|
| `bg-canvas` | fundo do app | `#F8FAFC` | `#0F172A` |
| `bg-surface` | cards/painéis | `#FFFFFF` | `#1E293B` |
| `bg-subtle` | hover/zonas | `#F1F5F9` | `#334155` |
| `text-strong` | títulos | `#0F172A` | `#F8FAFC` |
| `text-default` | corpo | `#334155` | `#E2E8F0` |
| `text-muted` | secundário | `#64748B` | `#94A3B8` |
| `border-default` | bordas | `#E2E8F0` | `#334155` |
| `border-strong` | foco/ênfase | `#94A3B8` | `#64748B` |

### 2.2 Cor de marca e ação

| Token | Papel | Ref. |
|-------|-------|------|
| `brand` | cor de destaque/ação primária | `#4F46E5` (indigo) |
| `brand-hover` | hover | `#4338CA` |
| `brand-contrast` | texto sobre marca | `#FFFFFF` |
| `focus-ring` | anel de foco | `#6366F1` |

### 2.3 Cores de status (semânticas e distintas)

| Status | Token | Texto/fundo (claro ref.) | Ícone |
|--------|-------|--------------------------|-------|
| **A fazer** | `status-todo` | texto `#1E40AF` / fundo `#DBEAFE` | ○ |
| **Fazendo** | `status-doing` | texto `#92400E` / fundo `#FEF3C7` | ◐ |
| **Feita** | `status-done` | texto `#166534` / fundo `#DCFCE7` | ●✓ |

### 2.4 Feedback

| Token | Papel | Ref. |
|-------|-------|------|
| `success` | sucesso | `#16A34A` |
| `warning` | atenção | `#D97706` |
| `danger` | erro/destrutivo | `#DC2626` |
| `danger-hover` | hover destrutivo | `#B91C1C` |
| `info` | informativo | `#2563EB` |

> **Regra de ouro:** informação nunca depende **só** de cor → sempre acompanhar texto/ícone. Verificar contraste **≥ 4.5:1** para texto e **≥ 3:1** para UI/foco.

---

## 3. Tipografia

| Token | Uso | Tamanho / linha | Peso |
|-------|-----|-----------------|------|
| `text-display` | título de tela | 24px / 32px | 700 |
| `text-h1` | cabeçalho de seção | 20px / 28px | 600 |
| `text-h2` | cabeçalho de coluna/card título | 16px / 24px | 600 |
| `text-body` | corpo | 14–16px / 24px | 400 |
| `text-sm` | metadados, labels | 13px / 20px | 400/500 |
| `text-caption` | auxiliar, contadores | 12px / 16px | 400/600 |

- **Fonte:** system-ui / Inter (fallback) — alta legibilidade.
- **Números tabulares** em datas/contadores (evita "pulo" de layout).
- Máx. ~2 pesos por bloco; não usar text-transform uppercase em textos longos.

---

## 4. Espaçamento, grid e raios

### 4.1 Escala de espaçamento (base 4px — mapeia 1:1 no Tailwind)

| Token | px | Tailwind |
|-------|----|----------|
| `space-1` | 4 | `p-1` |
| `space-2` | 8 | `p-2` |
| `space-3` | 12 | `p-3` |
| `space-4` | 16 | `p-4` |
| `space-6` | 24 | `p-6` |
| `space-8` | 32 | `p-8` |
| `space-12` | 48 | `p-12` |

### 4.2 Raios

| Token | Uso | Tailwind |
|-------|-----|----------|
| `radius-sm` | inputs, badges | `rounded-md` (6px) |
| `radius-md` | cards | `rounded-lg` (8px) |
| `radius-lg` | modais/painéis | `rounded-xl` (12px) |
| `radius-full` | chips, avatares | `rounded-full` |

### 4.3 Sombras

| Token | Uso | Tailwind |
|-------|-----|----------|
| `shadow-card` | card em repouso | `shadow-sm` |
| `shadow-card-hover` | hover/elevação | `shadow-md` |
| `shadow-overlay` | modal/drawer | `shadow-xl` |

### 4.4 Layout
- Container de lista: `max-w-3xl` (~960px) centralizado.
- Gap entre cards: `space-3`/`space-4`.
- Kanban: 3 colunas iguais, `gap-4`/`gap-6`, scroll vertical por coluna.

---

## 5. Z-index

| Token | Camada | Valor |
|-------|--------|-------|
| `z-base` | conteúdo | 0 |
| `z-header` | header fixo | 20 |
| `z-dropdown` | menus/select | 30 |
| `z-overlay` | backdrop de modal | 40 |
| `z-modal` | modal/drawer | 50 |
| `z-toast` | notificações | 60 |
| `z-tooltip` | tooltips | 70 |

---

## 6. Componentes (especificação de UX)

Cada componente deve cobrir os estados de `prototypes/02-estados-da-interface.md`.

### 6.1 Button
- Variantes: `primary`, `secondary`, `ghost`, `danger`.
- Tamanhos: `sm` (32px), `md` (40px), `lg` (44px mobile).
- Ícone opcional à esquerda; loading com spinner; `aria-busy` quando carregando.

### 6.2 Icon Button
- Alvo ≥ 40px; `aria-label` obrigatório; variação ghost.

### 6.3 Input / Textarea / Date
- Label sempre visível (acima); help/error abaixo.
- `aria-invalid` + `aria-describedby`; foco visível; sem outline removido.

### 6.4 Select / Dropdown
- Trigger com valor atual + chevron; menu com foco gerenciado; Esc fecha; navegação por setas.

### 6.5 Checkbox (subtarefa)
- `role="checkbox"` ou input nativo estilizado; rótulo inteiro clicável; área ≥ 44px.

### 6.6 Status Badge
- Combinação ícone + texto + cor do status; tamanho compacto; não interativo (informativo).

### 6.7 Progress Bar
- Trilho + preenchimento proporcional; cor do status; `role="progressbar"` com valores.

### 6.8 Task Card
- Superfície `bg-surface`, `radius-md`, `shadow-card`; layout em 3 linhas (título/status, descrição, progresso/data/ações); estados hover/focus/pressed/feita.

### 6.9 Modal / Drawer
- Backdrop `overlay`; foco preso; Esc fecha; retorno de foco ao gatilho; título via `aria-labelledby`.

### 6.10 Toast
- Tipos sucesso/erro/info/undo; canto superior direito (desktop) / topo (mobile); `aria-live`; auto-dismiss com pausa no hover.

### 6.11 Pagination
- Botões Anterior/Próxima + indicador "Página X de Y" e "Exibindo A–B de N"; desabilitação nas extremidades.

### 6.12 Toggle (Segmented Control)
- `Lista | Kanban`; `aria-pressed`; navegação por setas; estado ativo evidente.

### 6.13 Empty / Skeleton / Error
- Componentes padronizados (ver wireframe 06): ícone + título + descrição + ação; skeleton com shimmer e `aria-busy`.

### 6.14 Filter Chip
- Selecionável, `role="checkbox"`/`aria-checked`; estado ativo com cor de status + contador.

---

## 7. Iconografia

- Estilo de linha consistente (ex.: Lucide/Heroicons), traço ~1.5–2px, tamanhos 16/20/24.
- Nunca ícone sozinho sem rótulo/`aria-label` para ações.
- Ícones decorativos: `aria-hidden="true"`.
- Ícones de status fixos: ○ (a fazer), ◐ (fazendo), ✓ (feita).

---

## 8. Movimento (resumo)

Tokens e regras em `prototypes/03-transicoes-feedback.md`:
- `motion-fast` 120ms · `motion-base` 200ms · `motion-slow` 300ms.
- Respeitar `prefers-reduced-motion`.
- Movimento comunica; nunca é o único sinal de estado.

---

## 9. Mapeamento Tailwind (convenções)

```js
// tailwind.config.js — extract de referência (ajustar ao ui-designer)
theme: {
  extend: {
    colors: {
      canvas: 'var(--bg-canvas)',
      surface: 'var(--bg-surface)',
      brand: { DEFAULT: 'var(--brand)', hover: 'var(--brand-hover)' },
      status: {
        todo:  'var(--status-todo)',
        doing: 'var(--status-doing)',
        done:  'var(--status-done)',
      },
      danger: 'var(--danger)',
    },
    borderRadius: { md: '6px', lg: '8px', xl: '12px' },
    transitionDuration: { fast: '120ms', base: '200ms', slow: '300ms' },
  }
}
```

- Usar **CSS variables** para alternar tema claro/escuro sem duplicar classes.
- Preferir tokens semânticos (`bg-surface`) a cores cruas (`bg-white`) nos componentes.

---

## 10. Acessibilidade (checklist do sistema)

- [ ] Contraste texto ≥ 4.5:1; UI/foco ≥ 3:1.
- [ ] Foco visível em todos os interativos (`:focus-visible`).
- [ ] Navegação completa por teclado (Tab/Shift+Tab, setas, Enter, Esc).
- [ ] Rótulos acessíveis em ícones-ação (`aria-label`).
- [ ] Estados anunciados (`aria-live`, `aria-busy`, `aria-invalid`).
- [ ] Alvos de toque ≥ 44×44px no mobile.
- [ ] Informação nunca só por cor.
- [ ] `prefers-reduced-motion` respeitado.
- [ ] Zoom até 200% sem quebra de layout.

---

## 11. Do / Don't

| ✅ Faça | ❌ Evite |
|---------|----------|
| Status com ícone + texto + cor | Badge só com cor |
| Formulário curto, 1 campo obrigatório | Formulários longos no MVP |
| Feedback imediato (otimista) | Ações "silenciosas" sem retorno |
| Tokens semânticos no Tailwind | Cores hardcoded espalhadas |
| Movimento curto e intencional | Animações longas/bloqueantes |
| Foco preso em modal | Foco perdido atrás do overlay |

---

## 12. Governança

- Este documento define **fundamentos de UX**; o `ui-designer` detalha a paleta visual final, ilustrações e assets.
- Qualquer novo componente deve: (a) reutilizar tokens, (b) documentar estados, (c) passar no checklist de acessibilidade.
- Versionar mudanças de token; evitar alterações pontuais fora do sistema.
