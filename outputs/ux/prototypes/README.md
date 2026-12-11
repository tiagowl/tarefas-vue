# Protótipos Interativos — tarefas-vue

> **Agente:** UX Designer
> **Projeto:** Sistema web pessoal de gerenciamento de tarefas
> **Etapa do template:** 3 — Desenvolver protótipos (interações funcionais, estados da interface, transições, feedback visual)
> **Base:** `wireframes/` + `user-research.md`

---

## 1. Objetivo

Especificar, em nível de interação, **como o app se comporta**: o que acontece em cada ação, quais estados a
interface assume, como as transições acontecem e qual feedback o usuário recebe. Serve de contrato de
comportamento para `frontend-dev` implementar com Vue 3 + Pinia.

---

## 2. Escopo dos protótipos

| Fluxo | Descrição | Stories |
|-------|-----------|---------|
| Criar tarefa | Abrir modal → preencher → validar → salvar → aparecer na lista/quadro | US01 |
| Editar/excluir tarefa | Editar inline via modal; excluir com confirmação e undo | US03, US04 |
| Gerenciar subtarefas | Adicionar/editar/excluir; marcar/desmarcar | US05, US06, US07 |
| Status derivado | Recalcular status e mover entre colunas em tempo real | US08, US13 |
| Buscar/filtrar/ordenar | Filtragem incremental + combinação de critérios | US09, US10, US11 |
| Paginar | Navegar 8 por página preservando contexto | US12 |
| Alternar Lista↔Kanban | Trocar projeção sem perder contexto | US13 |
| Persistir/recuperar | Salvar no Firestore; retomar após reload | US14 |

---

## 3. Modelo de estados (alto nível)

```
                    ┌──────────────┐
                    │   Inicial    │
                    └──────┬───────┘
                           │ load
                    ┌──────▼───────┐     erro
                    │  Carregando  │──────────────┐
                    └──────┬───────┘              │
                           │ ok                   ▼
                    ┌──────▼───────┐        ┌──────────┐
        ┌──────────▶│   Pronto     │◀───────│  Erro     │
        │           │ (Lista/Kb)   │ retry  └──────────┘
        │           └───┬───┬───┬──┘
        │               │   │   │
   voltar           abrir  criar editar/excluir
        │               │   │   │
        │        ┌──────▼┐ ┌▼────────┐ ┌▼──────────┐
        └────────│Detalhe│ │  Modal  │─│Confirmação│
                 │Tarefa │ │Criar/Ed│ │ Exclusão  │
                 └───┬───┘ └────┬────┘ └─────┬─────┘
              marcar│          │ salvar      │ confirmar
                    ▼          ▼             ▼
              ┌──────────────────────────────────┐
              │  Recalcular status / persistir   │
              └──────────────────────────────────┘
```

- **Fonte única de verdade:** todo fluxo lê/escreve o store Pinia; o Firestore é sincronizado por trás.
- **Otimista por padrão** para ações rápidas (marcar subtarefa); **pessimista** para criar/excluir (confirma servidor).

---

## 4. Índice dos arquivos de protótipo

| Arquivo | Conteúdo |
|---------|----------|
| [01-fluxos-interativos.md](01-fluxos-interativos.md) | Passo a passo de cada fluxo (ações, gatilhos, resultados) |
| [02-estados-da-interface.md](02-estados-da-interface.md) | Matriz completa de estados por componente (default/hover/focus/disabled/loading/erro/sucesso) |
| [03-transicoes-feedback.md](03-transicoes-feedback.md) | Animações, micro-interações, toasts, timings e acessibilidade de movimento |
| [04-maquina-de-estados-status.md](04-maquina-de-estados-status.md) | Máquina de estados do status derivado + regras do Kanban + casos-limite |

---

## 5. Regras globais de interação

1. **Feedback ≤ 100 ms** para interações locais; operações de rede mostram estado de carregamento se > 200 ms.
2. **Sem perda de contexto:** fechar modal/detalhe retorna ao ponto anterior (view, filtros, página, scroll).
3. **Sem perda de dados:** erros preservam o que foi digitado; retry disponível.
4. **Ações destrutivas** exigem confirmação e oferecem **Desfazer** quando possível.
5. **Otimista com reconciliação:** marcar/desmarcar reflete na hora; em falha, rollback + toast de erro.
6. **Acessível por teclado e leitor de tela** em todos os fluxos; mudanças anunciadas via `aria-live`.

---

## 6. Protótipo de baixa fidelidade — ferramentas sugeridas

- **Figma** (frames + protótipo clicável) — recomendado para handoff com `ui-designer`.
- **HTML/Vue + Tailwind** (protótipo funcional) — recomendado para teste de usabilidade real.
- Entregáveis de handoff: link do protótipo clicável + specs deste diretório + tokens de `design-system.md`.
