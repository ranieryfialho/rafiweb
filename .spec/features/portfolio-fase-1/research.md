<!-- onp-spec:documentation-contract=v1 -->

# Pesquisa: Portfólio Fase 1

> feature: portfolio-fase-1
> status: revisado

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md)

## Pergunta e hipótese

O que do estado atual e do GitHub muda a especificação? Hipótese: a curadoria automática do PRD-001 basta para encher a vitrine. **Resultado: não basta hoje.**

## Concorrentes e alternativas

As referências visuais estão no PRD-001, seção 4. Elas não foram revisitadas nesta especificação e orientam sobretudo a Fase 2. Comparação com concorrentes: inconclusiva.

| Alternativa | Comportamento | Limitação |
|---|---|---|
| Site atual (fazer nada) | Lista fixa de 8 projetos | Sem cases, links quebrados, contato com 404 |
| Fase 1 especificada | Cases curados e GitHub no build | Depende de conteúdo real |

## Evidências e dados

Coletadas em 2026-12-25, sem autenticação.

- API pública do GitHub: 17 repositórios do usuário, 2 deles forks. 3 sem descrição (.github, plugin-status-monitor, ranieryfialho).
- Só plug-and-play tem topics, e nenhum repositório usa "portfolio" ou "featured". Repositórios fixados não foram consultados (exigem token).
- FinTrack, grafica-eleal, portal-aluno, boletim-escolar, ponto-eletronico, backup-db-firebase e flappy-mario respondem 404. rafiweb responde 200.
- https://rafiweb.com.br responde 200; GET em /wp-json/rafiweb/v1/contact responde 404 em HTML. O envio real não foi testado.
- Demo do FinTrack responde 200; as demais demos não foram testadas.
- Versões no npm: astro 7.5.3 exige Node ≥ 22.23.4; vitest 5.1.2 exige 22.12+ ou 24; a máquina local tem 22.23.3 e o CI usa 18.

## Viabilidade matemática e estatística

Não aplicável: não há dados de tráfego ou conversão, e nenhuma decisão aqui depende de experimento.

## Proposta e alternativas ao pedido

1. Antes de publicar, fixar (pin) os melhores repositórios e marcar com "portfolio"; sem isso a ordem depende só de atividade e descrição.
2. Manter um arquivo de curadoria local para textos e ocultações.
3. Usar Node 24 no CI e na máquina local.

## Decisão e experimento

Decisões do cliente registradas no [PRD](prd.md). Validação: critérios da [spec](spec.md).
