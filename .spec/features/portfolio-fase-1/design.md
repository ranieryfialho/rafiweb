<!-- onp-spec:documentation-contract=v1 -->

# TDD: Portfólio Fase 1

> feature: portfolio-fase-1
> status: revisado

[PRD](prd.md) · [ADR](adr.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## 1. Identificação e responsáveis

Autor: Claude Code. Responsável e revisor: Raniery Fialho. Versão 1, 2026-12-25, aprovado.

## 2. Contexto e sistema atual

SPA React 19 + Vite 7 + Tailwind 3 + Framer Motion, em JavaScript. Um push em main dispara `.github/workflows/deploy.yml` (Node 18, build, scp de `dist/` para `/root/rafiweb/html`). Contato em `/wp-json/rafiweb/v1/contact`.

## 3. Problema e motivação

Ver [PRD](prd.md): sem cases, sem atualização automática, links e contato quebrados.

## 4. Escopo e não objetivos

AC-001 a AC-019. Fora: os itens da [spec](spec.md).

## 5. Solução e arquitetura

```
build (CI): scripts/sync-github.ts -> src/data/github-snapshot.json
            content (cases) + i18n -> astro build -> dist/ -> scp -> Nginx
runtime:    formulário -> POST /api/contact -> Nginx -> server/contact -> Resend
```

- **Páginas:** `/`, `/projetos/[slug]`, `/en/`, `/en/projects/[slug]`. Slugs: medguia, sol-planet, jaleco-empreendedor, agreste-bi, status-monitor, concord, blueprint, ai-notch, open-bitdo, open-turzx. Textos de partida em `docs/conteudo-cases.md`.
- **Conteúdo:** um JSON por case e idioma em `src/content/cases/`, com o contrato `CaseStudy` de `src/lib/cases.ts` (baseado no PRD-001, seção 9).
- **Gate de publicação:** `npm run build` valida os campos obrigatórios e falha se faltar algum ou houver "PENDENTE"; `npm run build:draft` só avisa. Obrigatórios: title, tagline, role, summary, challenge, solution, stack, coverImage, ao menos uma métrica ou resultado, e isPrivateRepo.
- **GitHub:** funções puras de filtro e pontuação em `src/lib/github/`; o script busca com `GITHUB_TOKEN`, grava o retrato só se a resposta for completa e mantém o anterior em qualquer erro. Curadoria em `src/data/featured-overrides.ts`. Contratos `GitHubProject` e `GitHubSnapshot` do PRD-001.
- **Ilhas React:** menu mobile e formulário. O restante é HTML estático. Lenis e ScrollTrigger em um script único, desligado com `prefers-reduced-motion`.
- **API de contato:** `POST /api/contact`, JSON `{name, email, subject, message, website, locale}`; `website` é o campo-armadilha. Limites: nome 100, e-mail 254, assunto 150, mensagem 5000 caracteres; corpo 16 KB. Respostas: 200 `{ok:true}`; 400 `{ok:false, fields:[...]}`; 429; 502 quando o Resend falha. Armadilha preenchida responde 200 sem enviar.

## 6. Riscos e mitigação

| Risco | Evidência / hipótese | Probabilidade | Impacto | Mitigação | Responsável |
|---|---|---|---|---|---|
| Conteúdo dos cases atrasa | Q-004, encerrada em 2026-12-29 | Alta | Alto | Desenvolver com marcadores e coletar já | Raniery |
| VPS não roda o serviço | Q-003, encerrada em 2026-12-29 | Média | Alto | Confirmar antes da T-007; Worker como plano B (novo ADR) | Raniery |
| Merge em main publica site incompleto | Deploy automático em push | Média | Alto | Trabalhar em branch; gate de publicação | Claude Code |
| Vitrine do GitHub fraca | Sem topics de destaque | Alta | Médio | Pin, topics e curadoria | Raniery |

## 7. Plano de implementação

T-001 (base) → T-002, T-003 → T-004 a T-008 → T-009. Detalhes em [tasks](tasks.md). Todas editam o arquivo de testes da feature, então a recomendação é executar em sequência.

## 8. Segurança e privacidade

`RESEND_API_KEY` só em variável de ambiente do serviço na VPS; `GITHUB_TOKEN` só no CI. Serviço roda em contêiner, sem porta publicada na internet, acessível só pelo Nginx na rede Docker, exige Origin de rafiweb.com.br, limita taxa por IP (cabeçalho definido pelo Nginx, não pelo cliente), envia texto simples e não aceita quebra de linha em assunto ou e-mail. Não grava mensagens; logs sem nome, e-mail ou conteúdo. Sem autenticação nem pagamentos.

## 9. Estratégia de testes

Vitest, um teste por critério em `test/portfolio-fase-1.spec.test.js`, com `@spec:AC-xxx`. Páginas: verificadas no HTML gerado pelo build de rascunho. GitHub: funções puras com dados fixos e falha simulada. Contato: handler com Resend simulado, nenhum e-mail real. Manual antes do lançamento: envio real, Lighthouse, teclado e iOS Safari.

## 10. Operação e observabilidade

Log do serviço: horário, status e ID do Resend. `GET /api/health` responde 200. Contêiner Docker com `restart: unless-stopped`. Falha do cron aparece no GitHub Actions; a data "Atualizado em" mostra a idade do retrato.

## 11. Reversão e recuperação

Gatilhos: página inicial fora do ar, contato falhando no teste real ou link de case quebrado. Reverter o merge em main republica o site anterior. O scp não apaga arquivos antigos: copiar `/root/rafiweb/html` antes do primeiro deploy. O serviço de contato pode ser parado sem afetar o site.

## 12. Métricas de sucesso

As da tabela do [PRD](prd.md). Sem meta estatística.

## 13. Glossário e domínios

Case: projeto real com página própria. Retrato (snapshot): cópia salva dos dados do GitHub. Curadoria: arquivo local que ajusta a lista. Domínios portfolio, github e contato, todos do Raniery.

## 14. Alternativas e decisões

[ADR](adr.md), D1 a D9.

## 15. Dependências e compatibilidade

Node 24 (CI e local), Astro 7, React 19, Tailwind 4, GSAP, Lenis, Vitest 5, SDK do Resend, Nginx. Sem GitHub, usa o retrato; sem Resend, o formulário mostra o caminho alternativo. A única URL anterior é `/`, que continua.

## 16. Performance e capacidade

LCP ≤ 2,5 s (desktop) e ≤ 3,0 s (mobile 4G simulado), INP ≤ 200 ms, CLS ≤ 0,1; mediana de 3 execuções do Lighthouse no build de produção (INP medido manualmente). Imagens em WebP/AVIF (há uma de 4 MB hoje). Tráfego esperado baixo: um contêiner basta.

## 17. Migração e implantação

Desenvolver em branch. Ordem: configurar Resend e serviço na VPS → testar `/api/contact` → merge em main. Acrescentar ao workflow Node 24, lint, checagem de tipos, testes e cron diário às 03:00 UTC. Remover o código antigo só depois dos testes passarem.

## 18. Perguntas e suposições

Q-001 a Q-004 e ASM-001 a ASM-005 na [spec](spec.md), todas com o Raniery. Todas respondidas em 2026-12-29.

## 19. Marcos e acompanhamento

(a) base e testes; (b) páginas e cases; (c) GitHub e contato; (d) M1 publicado. O PRD-001 estima 1 a 2 semanas; a data depende de Q-004.

## 20. Revisão e rastreabilidade

PRD-001 → [PRD](prd.md) → [ADR](adr.md) → este TDD → [spec](spec.md) → [tarefas](tasks.md) → testes. Aprovado pelo cliente em 2026-12-25: "Pode começar".
