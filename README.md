# rafiweb

Portfólio em Astro, com ilhas React, TypeScript e Tailwind. Site estático em português (`/`) e inglês (`/en`), publicado na VPS por GitHub Actions.

## Comandos

Precisa de Node 24.

    npm install
    npm run dev           # desenvolvimento
    npm test              # critérios de aceite
    npm run build:draft   # gera o site mesmo com conteúdo pendente
    npm run build         # publicação: falha se algum case estiver incompleto
    npm run sync:github   # atualiza o retrato dos repositórios

## Onde editar

- Cases: `src/content/cases/{pt,en}/`
- Textos: `src/i18n/ui.ts`
- Contatos: `src/config.ts`
- Curadoria do GitHub: `src/data/featured-overrides.ts`
- Formulário de contato: [server/contact](server/contact/README.md)
