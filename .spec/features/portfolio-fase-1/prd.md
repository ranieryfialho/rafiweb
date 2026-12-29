<!-- onp-spec:documentation-contract=v1 -->

# PRD: Portfólio Fase 1

> feature: portfolio-fase-1
> status: revisado

[ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

Recorte da Fase 1 do [PRD-001](../../../docs/prds/001-portfolio-3d-redesign.md), que continua sendo o documento de produto. Em caso de diferença, valem as decisões datadas abaixo.

## Pedido original do cliente

> Crie um prd para que consigamos mudar esse projeto. (...) No restante da página, o foco tem que ser destacar seus projetos reais com impacto concreto — MedGuia (150+ médicos e 50 mil+ pacientes), FinTrack e Sol Planet. Quero fazer uma integração com o github tambem para linear os projetos mais impressionaveis no portfólio.

Origem: conversa de 2026-12-25. Pedido desta especificação (mesma data): "Crie a especificação da Fase 1 do PRD com a onp-spec-driven".

**Mudança de 2026-12-25**, resposta literal: "pegue as informações no medguia.com.br. fintrack voce pode deixar de fora. Existem outro projetos que podem entrar nesse fluxo". Na escolha seguinte entraram "AI Notch (Recomendado), Open BitDo (Recomendado), open-turzx". Os cases passam a ser MedGuia, Sol Planet, AI Notch, Open BitDo e open-turzx.

**Nova mudança de 2026-12-25:** "em todos os projetos do medguia desde fevereiro de 2026", "pode" (citar Hub e Scrumboard) e "Podem incluir todos" (Agreste, Concord, Scrumboard e Status Monitor). O Scrumboard entra na página do MedGuia. Os cases passam a ser MedGuia, Sol Planet, Agreste BI, Status Monitor, Concord, AI Notch, Open BitDo e open-turzx.

**Mudança de 2026-12-29:** o cliente pediu a skill Blueprint na ilha ("adicionasse ela nessa ilha") e depois o Jaleco Empreendedor ("já vamos criar essa parte lá na Hero para ele também"). Confirmação literal: "pode registrar que agora são dez cases". Os cases passam a ser MedGuia, Sol Planet, Jaleco Empreendedor, Agreste BI, Status Monitor, Concord, Blueprint, AI Notch, Open BitDo e open-turzx.

## Problema, público e contexto

Interpretação da equipe a partir do código atual: os 8 projetos são fixos e sem contexto, MedGuia e Sol Planet não aparecem, 7 dos 8 links de código respondem 404 a visitantes e o formulário aponta para um endpoint que hoje responde 404. Público: clientes freelance, recrutadores técnicos e devs (PRD-001, seção 3).

## Resultados desejados e métricas

| Resultado | Linha de base | Meta | Como medir |
|---|---|---|---|
| Cases definidos visíveis | 0 de 10 | 10 de 10 | AC-005 |
| Links de código que abrem | 1 de 8 | 100% dos exibidos | AC-007, AC-019 |
| Contato funcional | endpoint responde 404 | mensagem entregue de ponta a ponta | AC-012 e teste manual |
| Velocidade | não medida | LCP ≤ 2,5 s desktop e ≤ 3,0 s mobile | Lighthouse, 3 execuções |

Não há dados de visitas nem de conversão; nenhuma meta de conversão é definida.

## Requisitos e prioridades

| Requisito | Origem | Prioridade | Critérios |
|---|---|---|---|
| Cases com impacto | Pedido do cliente | Obrigatório | AC-005 a AC-008 |
| Integração com GitHub | Pedido do cliente | Obrigatório | AC-009 a AC-011 |
| Bilíngue e tema escuro | Decisões no PRD-001 | Obrigatório | AC-001, AC-002 |
| Contato com Resend | Decisões no PRD-001 | Obrigatório | AC-012 a AC-016 |
| Base editorial e SEO | PRD-001, seções 6 e 8 | Obrigatório | AC-003, AC-004, AC-017 a AC-019 |

## Escopo e exclusões

Os da [spec](spec.md). A cena 3D do topo, a ilha dos projetos, entrou por decisão do cliente em 2026-12-25.

## Regras de produto e domínios

Domínios: portfolio, github e contato. Invariantes: segredos nunca no cliente nem no repositório (P-002); nenhuma métrica ou texto de case inventado.

## Dependências, riscos e suposições

GitHub API, Resend, VPS Hostinger e conteúdo dos cases (Q-004, encerrada em 2026-12-29). Suposições ASM-001 a ASM-005 na spec.

## Validação com o cliente

Respostas de 2026-12-25, pela ferramenta de perguntas:

| Pergunta | Resposta literal |
|---|---|
| Onde roda o endpoint de contato? | "Serviço na VPS (Recomendado)" |
| Como abrir o detalhe do case? | "Página própria (Recomendado)" |
| Como tratar case sem dado? | "Bloquear a publicação (Recomendado)" |
| LinkedIn? | "Vou informar a URL" |
| Links de código privados? | "Ocultar o link (Recomendado)" |
