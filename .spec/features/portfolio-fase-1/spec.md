<!-- onp-spec:documentation-contract=v1 -->

# Spec: Portfólio Fase 1 — site editorial, cases, GitHub e contato

> feature: portfolio-fase-1
> status: em-implementacao

## Contexto

O portfólio atual não mostra os projetos de maior impacto, não se atualiza sozinho e usa um endpoint de contato antigo. Esta fase entrega o site novo, sem a cena 3D, para clientes e recrutadores (marco M1 do [PRD-001](../../../docs/prds/001-portfolio-3d-redesign.md)).

## Histórias

### US-001 — Visitante navega no site em português ou inglês

Como visitante, quero ler o portfólio no meu idioma, num visual escuro e claro de ler, para entender rápido o que o Raniery faz.

#### AC-001 — Cada página existe nos dois idiomas

- **Dado** o site publicado
- **Quando** o visitante abre uma página em português e usa o seletor de idioma
- **Então** chega à mesma página em inglês (sob /en), e o caminho de volta também funciona
- **E** cada página declara seu idioma (pt-BR ou en) e aponta a outra versão (hreflang)

#### AC-002 — O site é sempre escuro

- **Dado** um aparelho configurado para tema claro
- **Quando** o visitante abre o site
- **Então** vê o tema escuro e não há botão de trocar de tema

#### AC-003 — A primeira dobra apresenta a proposta sem depender do 3D

- **Dado** um visitante novo
- **Quando** abre a página inicial
- **Então** vê o posicionamento (desenvolvedor full stack), a prova "150+ médicos" e "50 mil+ pacientes" e os botões "Ver Cases" e "Fale Comigo"
- **E** esse conteúdo está no HTML, e a biblioteca 3D fica em arquivo próprio, pedido só pela página inicial

#### AC-004 — Quem pede menos movimento não vê animações de rolagem

- **Dado** um visitante com "reduzir movimento" ativado
- **Quando** percorre a página
- **Então** a rolagem é a do navegador e o conteúdo aparece sem animação

### US-002 — Cliente avalia os cases reais

Como cliente ou recrutador, quero ver o que foi entregue e com qual resultado, para confiar na capacidade do Raniery.

#### AC-005 — Os cases vêm antes dos repositórios

- **Dado** a página inicial
- **Quando** o visitante rola além da primeira dobra
- **Então** vê MedGuia, Sol Planet, Jaleco Empreendedor, Agreste BI, Status Monitor, Concord, Blueprint, AI Notch, Open BitDo e open-turzx, nesta ordem, cada um com resumo de impacto e stack
- **E** eles aparecem antes da seção do GitHub

#### AC-006 — Cada case tem página própria

- **Dado** um dos dez cases
- **Quando** o visitante o abre
- **Então** chega a uma URL própria (/projetos/… ou /en/projects/…) com impacto, problema, solução, recursos, stack, galeria e links, além do próximo case

#### AC-007 — Código privado não vira link quebrado

- **Dado** um case cujo repositório não é público
- **Quando** o visitante abre a página dele
- **Então** não há link de código, há o aviso "código privado" e a demo ao vivo quando existir

#### AC-008 — Case incompleto não vai para produção

- **Dado** um case com campo obrigatório faltando em algum idioma
- **Quando** o build de publicação roda
- **Então** ele falha e informa o case, o campo e o idioma, e o site no ar não muda
- **E** o build de rascunho continua funcionando, com o marcador "PENDENTE" visível

### US-003 — Recrutador vê código atualizado

Como líder técnico, quero ver os repositórios mais relevantes e recentes, para avaliar a atividade sem ruído.

#### AC-009 — Repositórios irrelevantes não aparecem

- **Dado** forks, arquivados, desativados, sem descrição e sem página publicada, ou ocultados pela curadoria local
- **Quando** a lista é montada
- **Então** nenhum deles aparece, salvo liberação explícita de um arquivado na curadoria

#### AC-010 — A lista é ordenada por relevância

- **Dado** repositórios fixados, marcados com "portfolio" ou "featured" e demais
- **Quando** a lista é montada
- **Então** a ordem segue a pontuação da seção 7 do PRD-001, com textos da curadoria local por cima
- **E** no máximo 6 são exibidos

#### AC-011 — Falha do GitHub não derruba o site

- **Dado** a API do GitHub fora do ar ou com limite estourado
- **Quando** o site é gerado
- **Então** o build termina usando o último retrato salvo e mostra "Atualizado em DD/MM/AAAA" com a data dele

### US-004 — Interessado faz contato

Como possível cliente, quero enviar uma mensagem pelo site e saber se ela chegou.

#### AC-012 — Mensagem válida é enviada

- **Dado** nome, e-mail, assunto e mensagem válidos
- **Quando** o visitante envia o formulário
- **Então** o Raniery recebe o e-mail, com resposta direta para o visitante, e a tela confirma o envio

#### AC-013 — Envio inválido ou de robô não gera e-mail

- **Dado** campo obrigatório vazio, e-mail malformado, texto acima do limite ou o campo-armadilha preenchido
- **Quando** o envio chega ao serviço
- **Então** nenhum e-mail é enviado; a pessoa vê qual campo corrigir

#### AC-014 — Excesso de envios é barrado

- **Dado** 5 envios do mesmo endereço em 10 minutos
- **Quando** chega o sexto
- **Então** ele é recusado com aviso para tentar mais tarde (resposta 429)

#### AC-015 — Falha no envio é avisada sem perder o texto

- **Dado** o provedor de e-mail indisponível
- **Quando** o visitante envia a mensagem
- **Então** vê o erro e um caminho alternativo de contato, e o que digitou continua no formulário

#### AC-016 — O serviço escolhido já vai no assunto

- **Dado** a seção de serviços (3 a 4 frentes)
- **Quando** o visitante clica em um serviço
- **Então** vai ao formulário com o assunto preenchido com aquele serviço

### US-005 — Visitante encontra um site confiável

Como visitante, quero só links que funcionam e páginas que se apresentam bem em buscadores e redes.

#### AC-017 — Nada provisório no ar

- **Dado** o site publicado
- **Quando** o visitante percorre as páginas
- **Então** não há aviso de "em construção", e o LinkedIn só aparece se houver URL configurada

#### AC-018 — Páginas se apresentam bem na busca e no compartilhamento

- **Dado** qualquer página publicada
- **Quando** é lida por um buscador ou rede social
- **Então** tem título, descrição e imagem próprios no idioma certo, e o site oferece sitemap, robots e dados de pessoa (Schema.org)

#### AC-019 — Projetos antigos ficam de fora e os links internos abrem

- **Dado** os projetos do portfólio antigo que não são cases
- **Quando** o visitante percorre a página inicial
- **Então** não há lista de projetos anteriores, e todo link interno leva a uma página que existe

## Fora de escopo

- Vídeo de fallback da cena 3D (Fase 2). A ilha dos projetos no topo entrou por decisão do cliente em 2026-12-25.
- Auditoria final e lançamento com o Hero definitivo (Fase 3).
- Tema claro, blog, CMS, áudio e analytics.

## Suposições

| ID | Suposição | Status | Resolução |
|---|---|---|---|
| ASM-001 | Os textos em inglês são redigidos pela IA e revisados pelo Raniery antes de publicar | confirmada | Aprovação da spec em 2026-12-25 ("Pode começar") |
| ASM-002 | O token do GitHub Actions consegue ler os repositórios fixados; se não, a lista usa só topics e pontuação | confirmada | Aprovação da spec em 2026-12-25 ("Pode começar") |
| ASM-003 | Projetos antigos que não são cases não aparecem no site | confirmada | Pedido do cliente em 2026-12-26 ("pode remover") |
| ASM-004 | O serviço de contato é instalado manualmente na VPS nesta fase (sem deploy automático) | confirmada | Aprovação da spec em 2026-12-25 ("Pode começar") |
| ASM-005 | Os limites de envio (5 a cada 10 minutos) e de 6 repositórios são adequados | confirmada | Aprovação da spec em 2026-12-25 ("Pode começar") |
| ASM-006 | A ordem dos cases é a proposta e projetos com página de case não se repetem na lista do GitHub | confirmada | Aprovação da spec em 2026-12-25 ("Pode começar") |

## Perguntas em aberto

| ID | Pergunta | Status | Resposta |
|---|---|---|---|
| Q-001 | Qual a URL do LinkedIn? | respondida | https://www.linkedin.com/in/ranieryfialho (2026-12-25) |
| Q-002 | Qual e-mail público exibir e para qual endereço o formulário envia? | respondida | ranieryfialho@gmail.com (2026-12-25) |
| Q-003 | Como o Nginx roda na VPS (no sistema ou em Docker), há Node lá e o DNS de rafiweb.com.br pode ser verificado no Resend? | respondida | Em Docker, com o Nginx Proxy Manager. O serviço de contato roda em contêiner próprio, na mesma rede, e o cliente confirmou um envio real em 2026-12-26. Encerrada a pedido dele em 2026-12-29 |
| Q-004 | Conteúdo pendente em docs/conteudo-cases.md (principalmente Sol Planet e papel no MedGuia) | respondida | Os dez cases estão publicados com conteúdo completo. Encerrada a pedido do cliente em 2026-12-29 ("pode enviar e fechar as duas perguntas") |

## Documentos relacionados

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)
