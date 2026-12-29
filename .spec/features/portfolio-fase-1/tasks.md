<!-- onp-spec:documentation-contract=v1 -->

# Tasks: Portfólio Fase 1

> feature: portfolio-fase-1

## T-001 — Base Astro, TypeScript, Tailwind, Vitest e i18n [concluida]

- Refs: US-001, AC-001, AC-002
- Arquivos: package.json, astro.config.mjs, tsconfig.json, vitest.config.ts, eslint.config.js, .nvmrc, .spec/constituicao.md, src/layouts/Base.astro, src/i18n/ui.ts, src/styles/global.css, src/config.ts, src/pages/index.astro, src/pages/en/index.astro, test/build-site.ts, test/portfolio-fase-1.spec.test.js
- Notas: Trabalhar em branch. Ampliar o regex do P-002 para ts, tsx, jsx, astro e server/.

## T-002 — Conteúdo dos cases e gate de publicação [concluida]

- Refs: US-002, AC-007, AC-008
- Arquivos: src/lib/cases.ts, src/data/cases.ts, src/content/cases/en/agreste-bi.json, src/content/cases/en/ai-notch.json, src/content/cases/en/blueprint.json, src/content/cases/en/concord.json, src/content/cases/en/jaleco-empreendedor.json, src/content/cases/en/medguia.json, src/content/cases/en/open-bitdo.json, src/content/cases/en/open-turzx.json, src/content/cases/en/sol-planet.json, src/content/cases/en/status-monitor.json, src/content/cases/pt/agreste-bi.json, src/content/cases/pt/ai-notch.json, src/content/cases/pt/blueprint.json, src/content/cases/pt/concord.json, src/content/cases/pt/jaleco-empreendedor.json, src/content/cases/pt/medguia.json, src/content/cases/pt/open-bitdo.json, src/content/cases/pt/open-turzx.json, src/content/cases/pt/sol-planet.json, src/content/cases/pt/status-monitor.json, scripts/check-content.ts, scripts/make-images.mjs, test/portfolio-fase-1.spec.test.js
- Notas: Depende de T-001. Nenhum texto inventado: usar PENDENTE.

## T-003 — Curadoria e retrato do GitHub [concluida]

- Refs: US-003, AC-009, AC-010, AC-011
- Arquivos: scripts/sync-github.ts, src/lib/github/index.ts, src/data/github-snapshot.json, src/data/featured-overrides.ts, test/portfolio-fase-1.spec.test.js
- Notas: Depende de T-001.

## T-004 — Página inicial: hero, serviços, sobre e rolagem [concluida]

- Refs: AC-003, AC-004, AC-016, AC-019
- Arquivos: src/components/home/Home.astro, src/components/hero/HeroScene.tsx, src/components/hero/island.tsx, src/components/hero/parts.tsx, src/components/hero/avatar.tsx, src/components/hero/AvatarScene.tsx, src/scripts/motion.ts, test/portfolio-fase-1.spec.test.js
- Notas: Depende de T-001.

## T-005 — Cards e páginas de case [concluida]

- Refs: AC-005, AC-006, AC-007
- Arquivos: src/components/cases/CasePage.astro, src/components/cases/Cases.astro, src/components/cases/Cover.astro, src/pages/projetos/[slug].astro, src/pages/en/projects/[slug].astro, test/portfolio-fase-1.spec.test.js
- Notas: Depende de T-002 e T-004.

## T-006 — Seção do GitHub [concluida]

- Refs: AC-005, AC-011
- Arquivos: src/components/github/GitHubSection.astro, test/portfolio-fase-1.spec.test.js
- Notas: Depende de T-003 e T-004.

## T-007 — Serviço de contato [concluida]

- Refs: US-004, AC-012, AC-013, AC-014
- Arquivos: server/contact/Dockerfile, server/contact/README.md, server/contact/docker-compose.yml, server/contact/handler.ts, server/contact/package-lock.json, server/contact/package.json, server/contact/server.ts, test/portfolio-fase-1.spec.test.js
- Notas: Depende de T-001. Instalação na VPS depende de Q-003; incluir Dockerfile, serviço no compose, trecho do Nginx e passo a passo.

## T-008 — Formulário e rodapé [concluida]

- Refs: AC-012, AC-015, AC-016, AC-017
- Arquivos: src/components/contact/ContactForm.tsx, src/lib/contact-form.ts, test/portfolio-fase-1.spec.test.js
- Notas: Depende de T-007 e T-004. E-mail público depende de Q-002; LinkedIn de Q-001.

## T-009 — SEO, limpeza do código antigo, CI e README [concluida]

- Refs: US-005, AC-017, AC-018
- Arquivos: public/robots.txt, public/og, .github/workflows/deploy.yml, README.md, test/portfolio-fase-1.spec.test.js
- Notas: Última. Remover a SPA antiga e o Framer Motion.

## Documentos relacionados

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Pesquisa](research.md)
