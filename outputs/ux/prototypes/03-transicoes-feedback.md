# Protótipo 03 — Transições e Feedback Visual

> **Etapa do template:** 3 — Transições e feedback visual
> **Objetivo:** Definir movimento e feedback de forma intencional, rápida e acessível (respeitando `prefers-reduced-motion`).

---

## 1. Princípios de movimento

1. **Rápido e discreto:** movimento serve à orientação, não à decoração.
2. **Consistente:** mesmas durações/easings para ações equivalentes.
3. **Não bloqueante:** animações nunca atrasam a ação do usuário.
4. **Respeitar o usuário:** suportar `prefers-reduced-motion: reduce` (reduzir/remover).

---

## 2. Tokens de movimento

| Token | Duração | Uso |
|-------|---------|-----|
| `motion-fast` | 120 ms | hover, foco, toggles |
| `motion-base` | 200 ms | abertura de menu, fade de toast |
| `motion-slow` | 300 ms | modal/drawer, movimento de card no Kanban |
| `easing-out` | `cubic-bezier(0.2, 0, 0, 1)` | entradas (aparecer) |
| `easing-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | mudanças de estado/layout |

> Evitar durações > 400 ms em fluxos frequentes.

---

## 3. Transições por elemento

| Elemento | Entrada | Saída | Observação |
|----------|---------|-------|-----------|
| Modal | fade overlay + scale/translateY (base) | fade out (fast) | foco preso durante |
| Drawer | slide da direita (slow) | slide out | full-screen no mobile |
| Toast | slide+fade do canto (base) | fade out | pausa no hover |
| Task card (Kanban) | highlight + slide entre colunas (slow) | — | só ao mudar status |
| Lista (paginação) | fade/slide sutil do conteúdo (base) | — | scroll ao topo |
| Checkbox | check desenha (fast) + leve pop | — | otimista |
| Progress bar | largura animada (slow) | — | ao mudar % |
| Toggle Lista/Kanban | cross-fade do conteúdo (base) | — | contadores preservados |
| Hover de card | sombra/elevação (fast) | volta (fast) | desktop |

---

## 4. Micro-interações (feedback)

| Ação | Feedback |
|------|----------|
| Hover em botão/card | mudança de fundo/sombra em `fast` |
| Foco por teclado | anel visível de contraste |
| Clique/press | escala 0.98 (fast) |
| Marcar subtarefa | check + `aria-live` "Status: Fazendo/Feita" |
| Concluir todas | badge "Feita" + barra cheia + micro-confete **opcional** (desativável) |
| Salvar | botão → spinner → fecha → toast |
| Excluir | item sai com fade → toast com Desfazer |
| Buscar | resultados surgem; sem spinner para < 200 ms |
| Erro | shake sutil **apenas** em validação de campo (evitar em erros de rede) |

---

## 5. Feedback por canal

| Canal | Uso |
|-------|-----|
| **Visual** | toasts, skeletons, badges, barras, cores de estado |
| **Textual** | mensagens inline, labels, contadores |
| **Assistivo (SR)** | `aria-live`, `aria-busy`, `aria-invalid`, rótulos |
| **Tátil (mobile)** | `navigator.vibrate` leve em conclusão (opcional) |

---

## 6. Regras de loading

- **< 200 ms:** não mostrar loading (evita "flash").
- **200 ms–1 s:** skeleton/spinner inline.
- **> 1 s:** skeleton persistente + mensagem se necessário.
- Ações destrutivas: loading no botão, nunca fechar antes de confirmar.

---

## 7. Acessibilidade de movimento

- `@media (prefers-reduced-motion: reduce)` → remover animações não essenciais (manter fades curtos).
- Nunca depender de animação para comunicar estado (sempre acompanhar texto/ARIA).
- Evitar flashes > 3 Hz.
- Toggles de estado devem ser perceptíveis também sem animação.

---

## 8. Sons (opcional, fora do MVP)

- Não usar sons por padrão; se houver, oferecer controle de mute e nunca como único feedback.

---

## 9. Critérios de sucesso

- Interações parecem imediatas (< 100 ms de retorno visual).
- Movimento no Kanban comunica claramente a mudança de status.
- Usuários com `prefers-reduced-motion` têm experiência equivalente.
