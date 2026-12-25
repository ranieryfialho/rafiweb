<!-- onp-spec:documentation-contract=v1 -->

# ADR: Portfólio Fase 1

> feature: portfolio-fase-1
> status: revisado

[PRD](prd.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## Identificação e contexto

2026-12-25. Domínios portfolio, github e contato. Decisores: Raniery (cliente) e Claude Code (proposta).

## Restrições e regras anteriores

Valem as decisões fechadas do PRD-001, seção 13: Astro com ilhas React, TypeScript, Tailwind, deploy estático na VPS, tema escuro, PT-BR/EN e Resend. A única mudança em relação ao PRD-001 é a D5.

## Alternativas consideradas

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| D1 serviço de contato na VPS | Cloudflare Worker | Cliente preferiu manter tudo na Hostinger |
| D2 página por case | Modal ou painel | Sem URL compartilhável |
| D3 bloquear publicação incompleta | Publicar versão curta | Cliente preferiu bloquear |
| D4 GitHub no build | Buscar no navegador | Limite de 60 req/h sem token e token exposto |
| D5 ocultar código privado | Link do PRD-001 para o FinTrack | O link responde 404 |
| D6 Node 24 | Manter Node 18 | As versões atuais de Astro e Vitest não rodam nele |
| D7 Tailwind 4 via plugin Vite | Manter Tailwind 3 | A migração já reescreve os componentes |
| D8 remover Framer Motion | Manter junto do GSAP | Duas bibliotecas para o mesmo papel |
| D9 Vitest | node --test | Lida com TypeScript sem configuração extra |

## Decisão e justificativa

- **Aceitas pelo cliente:** D1, D2, D3, D5 (respostas no PRD) e Astro estático (PRD-001).
- **Propostas, aguardando sua revisão:** D4 (já prevista no PRD-001), D6, D7, D8 e D9.

## Consequências e riscos

D1 cria um processo para manter e atualizar na VPS. D3 pode adiar o lançamento até chegar o conteúdo. D6 exige atualizar o Node local. Mitigações no [TDD](design.md).

## Validade, revisão e substituição

D1 roda em contêiner Docker, informado pelo cliente em 2026-12-25. Rever D1 se o Nginx não puder alcançar o contêiner (Q-003); D5 se os repositórios virarem públicos.

## Respostas e aprovação

Respostas literais na tabela do [PRD](prd.md). Aprovado pelo cliente em 2026-12-25: "Pode começar".
