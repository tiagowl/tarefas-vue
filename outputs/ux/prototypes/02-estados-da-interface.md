# Protótipo 02 — Estados da Interface

> **Etapa do template:** 3 — Estados da interface
> **Objetivo:** Definir, componente a componente, todos os estados visuais e de interação, para implementação consistente.

---

## 1. Modelo de estados por componente

Legenda de estados base: **D**efault · **H**over · **F**ocus · **A**ctive/Pressed · **Dis**abled · **L**oading · **E**rror · **S**uccess · **Empty**.

### 1.1 Botões

| Variante | D | H | F | A | Dis | L |
|----------|---|---|---|---|-----|---|
| Primary | fundo destaque, texto claro | escurece ~8% | anel de foco visível | escala 0.98 | opacidade 50%, sem cursor | spinner + "Salvando…" |
| Secondary | borda + texto | fundo sutil | anel de foco | escala 0.98 | opacidade 50% | spinner |
| Ghost | transparente | fundo sutil | anel de foco | fundo mais forte | opacidade 40% | spinner |
| Danger | vermelho | vermelho escuro | anel de foco vermelho | escala 0.98 | opacidade 50% | spinner |

**Regras**
- Todo botão tem `:focus-visible` com anel de contraste ≥ 3:1.
- Loading desabilita clique duplo (evita duplicidade).
- Rótulo nunca só com ícone sem `aria-label`.

### 1.2 Inputs / Textarea / Date

| Estado | Aparência | Notas |
|--------|-----------|-------|
| Default | borda neutra, fundo claro | placeholder com contraste suficiente |
| Hover | borda levemente mais escura | |
| Focus | borda de destaque + anel | não remover outline |
| Invalid | borda vermelha + mensagem | `aria-invalid="true"` + `aria-describedby` |
| Disabled | fundo esmaecido | não focável |
| Filled | igual default com valor | botão "limpar" quando aplicável |

### 1.3 Task Card

| Estado | Aparência | Notas |
|--------|-----------|-------|
| Default | superfície + sombra leve | mostra dados resumidos |
| Hover | eleva sombra, revela ações | desktop |
| Focus | anel de foco ao redor do card | navegável por teclado |
| Pressed | leve escala | feedback de clique |
| Feita | título riscado suave + opacidade reduzida | mantém legível |
| Movendo (Kanban) | destaque temporário + animação | ao mudar de coluna |

### 1.4 Status Badge

| Status | Cor (token) | Texto | Ícone |
|--------|-------------|-------|-------|
| A fazer | `status-todo` (azul/neutro) | "A fazer" | ○ |
| Fazendo | `status-doing` (âmbar) | "Fazendo" | ◐ |
| Feita | `status-done` (verde) | "Feita" | ●✓ |

- Sempre **texto + cor** (não depender só de cor).
- Contraste AA no texto sobre o fundo do badge.

### 1.5 Checkbox de subtarefa

| Estado | Aparência |
|--------|-----------|
| Unchecked | caixa vazia, borda neutra |
| Hover | borda de destaque |
| Focus | anel de foco |
| Checked | check + cor de destaque |
| Disabled | esmaecido |
| Saving (otimista) | check visível; opcional micro-spinner no canto |

- Área de toque ≥ 44px; rótulo inteiro clicável.
- `role="checkbox"` + `aria-checked`.

### 1.6 Progress Bar

| Estado | Aparência |
|--------|-----------|
| 0% | trilho vazio |
| Parcial | preenchimento proporcional + animação de largura |
| 100% | cheio (cor de concluído) |
| Sem subtarefas | trilho neutro + texto "Sem subtarefas" |

- `role="progressbar"` com valores e rótulo textual.

### 1.7 Modal / Drawer

| Estado | Aparência |
|--------|-----------|
| Abrindo | fade + slide/scale |
| Aberto | overlay escuro, foco preso |
| Salvando | botão loading, inputs disabled |
| Erro | banner inline, dados preservados |
| Fechando | fade out; retorna foco ao gatilho |

### 1.8 Toast

| Tipo | Cor | Duração | Ação |
|------|-----|---------|------|
| Sucesso | verde | ~4 s | — |
| Erro | vermelho | até dispensar | "Tentar novamente" |
| Info | neutro/destaque | ~4 s | — |
| Undo | neutro | ~5 s | "Desfazer" |

- Empilháveis (máx. 3); `aria-live`; pausa no hover.

### 1.9 Paginação

| Estado | Aparência |
|--------|-----------|
| Página ativa | destacada |
| Anterior (pág. 1) | desabilitado |
| Próxima (última) | desabilitado |
| Loading | breve, mantém controles |

### 1.10 Empty / Skeleton / Error (ver wireframe 06)

| Estado | Componente |
|--------|-----------|
| Empty real | ícone + título + descrição + CTA |
| Empty filtro | ícone de busca + "Limpar filtros" |
| Skeleton | blocos animados (shimmer) com `aria-busy` |
| Error | ícone de alerta + mensagem + "Tentar novamente" |

---

## 2. Matriz estado × ação (resumo)

| Componente | Loading | Empty | Error | Success |
|------------|---------|-------|-------|---------|
| Lista | skeleton | empty real/filtro | banner+retry | — |
| Kanban | skeleton/coluna | empty por coluna | banner+retry | movimento animado |
| Detalhe | skeleton linhas | "sem subtarefas" | inline+retry | aria-live status |
| Modal | botão loading | — | inline | fecha+toast |
| Toasts | — | — | erro | sucesso/undo |

---

## 3. Regras de consistência

1. Um mesmo conceito tem o mesmo feedback em toda a app (ex.: status sempre cor+rótulo+ícone).
2. Todo estado assíncrono tem: **pending → success | error**, sem "sumir" silenciosamente.
3. Todo componente interativo tem 5 estados mínimos: default, hover, focus, active, disabled.
4. Estados de erro são **recuperáveis** (retry) e preservam dados.
5. Não usar apenas cor para informação crítica.

---

## 4. Acessibilidade de estados

- `:focus-visible` obrigatório e com contraste.
- `aria-busy` em regiões de carregamento.
- `aria-live="polite"` para status/toasts; `assertive` apenas para erros críticos.
- `aria-invalid` + `aria-describedby` em campos com erro.
- Estados desabilitados continuam anunciáveis (não usar `display:none`).
