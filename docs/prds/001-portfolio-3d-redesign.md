# PRD — Redesign do Portfólio Rafiweb (Hero 3D + Cases de Impacto + Integração GitHub)

| Campo | Valor |
| --- | --- |
| **ID** | PRD-001 |
| **Status** | Em refinamento (v0.2 — decisões técnicas base fechadas) |
| **Autor** | Raniery Fialho / Rafiweb |
| **Data** | 2026-12-25 |
| **Repositório** | `rafiweb` ([rafiweb.com.br](https://rafiweb.com.br)) |
| **GitHub** | `https://github.com/ranieryfialho` |
| **Escopo** | Reescrita/evolução da experiência do portfólio pessoal com cena 3D única no Hero, foco em cases reais e integração automática com GitHub |

---

## 1. Contexto e Diagnóstico do Estado Atual

O portfólio atual (`projeto-rafiweb`) é uma SPA em **React 19 + Vite 7 + Tailwind CSS 3 + Framer Motion 12**, escrita em JavaScript, com estética *glassmorphism* e deploy estático automatizado via GitHub Actions (`.github/workflows/deploy.yml`, Node 18 + `scp-action`) para uma **VPS Hostinger** (`/root/rafiweb/html`).

### Principais lacunas identificadas no código atual
- **Projetos estáticos e sem métricas de impacto:** `src/components/sections/ProjectsSection.jsx` lista 8 projetos fixos no código (Gráfica Eleal, FinTrack, App Gestão Escolar, Portal do Aluno, Ponto Eletrônico, Backup Firebase, Flappy Mario e Portfolio), exibindo apenas categoria, imagem com scroll no hover e links — sem contexto de problema, arquitetura, stack ou resultados mensuráveis.
- **Cases mais fortes ausentes:** **MedGuia** (150+ médicos e 50 mil+ pacientes) e **Sol Planet** não estão presentes no portfólio atual.
- **Sem integração com o GitHub:** toda atualização de projeto exige edição manual de array, captura de imagem e novo commit.
- **Experiência visual genérica no Hero:** o topo atual depende de texto centralizado e `AnimatedBackground` em 2D; falta assinatura visual memorável que comunique domínio técnico e cuidado de design.
- **Dívidas técnicas e de conteúdo:**
  - `ContactSection.jsx` ainda envia para `/wp-json/rafiweb/v1/contact` (endpoint legado de plugin WordPress headless), incompatível com um deploy 100% estático se o WP não estiver ativo no mesmo host.
  - `index.html` está com `<html lang="en">` em vez de `pt-BR`.
  - O ícone do LinkedIn abre um modal de "Perfil em Construção".
  - Ausência de TypeScript para tipar modelos de projetos e integração externa.
  - `README.md` ainda descreve o fluxo WordPress antigo, divergindo do deploy estático atual na VPS.

---

## 2. Visão, Objetivos e Princípios de Produto

### Visão
Transformar o **Rafiweb** em um portfólio de alto impacto visual e credibilidade técnica: uma **primeira dobra 3D autoral e memorável** combinada com uma **experiência editorial limpa, rápida e orientada a resultados reais**.

### Princípios-guia (para não travar meses no 3D)
1. **Uma única cena 3D caprichada no topo:** todo o orçamento criativo e de GPU 3D vai para o Hero. Nada de transformar o site inteiro em um mundo explorável pesado.
2. **Fallback leve e elegante no mobile / hardware modesto:** dispositivos móveis, conexões lentas ou usuários com `prefers-reduced-motion` recebem uma versão otimizada (render estático/vídeo WebM curto/parallax leve em CSS ou cena ultra reduzida), sem comprometer velocidade nem leitura.
3. **Resto do site limpo, rápido e legível:** após o Hero, o foco muda para tipografia forte, ritmo de scroll suave, espaçamento generoso e storytelling de engenharia e impacto.
4. **Impacto acima de volume:** 3 cases principais com provas concretas vêm antes de qualquer grade de repositórios.
5. **Curadoria automática assistida:** a integração com o GitHub mantém o portfólio vivo, mas usa critérios claros de seleção para não poluir a vitrine com repositórios de estudo ou testes.

### Objetivos mensuráveis
- Elevar a percepção de senioridade técnica e autoria visual nos primeiros 5 segundos de visita.
- Dar protagonismo imediato a **MedGuia**, **FinTrack** e **Sol Planet**, com métricas, contexto e links claros.
- Reduzir o atrito para manter projetos atualizados via sincronização automática com o GitHub.
- Manter tempo de carregamento competitivo e navegação fluida em desktop e mobile.
- Converter visitantes em contatos qualificados (freelance, produto ou oportunidades técnicas).

### Não-objetivos (fora do escopo inicial / V1)
- Mundo 3D completo explorável com física pesada, câmera livre por todo o site ou jogo interativo completo.
- Mini-sistema operacional rodando interativamente dentro de um monitor 3D na V1 (pode virar experimento V2).
- Painel administrativo/CMS próprio completo.
- Blog técnico completo na V1 (opcional no futuro se Astro/Next.js for escolhido).

---

## 3. Público-Alvo

1. **Clientes freelance / empresas (clínicas, PMEs, startups):** querem confiar rapidamente na capacidade de entregar produtos reais que geram resultado (ex.: MedGuia, Sol Planet), ver clareza de entregas e entrar em contato sem fricção.
2. **Recrutadores e lideranças técnicas (CTOs, Tech Leads):** querem avaliar qualidade de código, arquitetura, domínio full stack, atividade recente no GitHub e profundidade dos cases.
3. **Comunidade dev / pares:** buscam inspiração visual, qualidade de acabamento e projetos open source interessantes.

---

## 4. Mapa de Referências e Direção Criativa

### Referências principais
| Referência | Link | O que absorver | O que evitar na V1 |
| --- | --- | --- | --- |
| **Emily Rodrigues** | [emilyrodrigues.vercel.app](https://emilyrodrigues.vercel.app/) | Direção de arte autoral, atmosfera envolvente e equilíbrio entre personalidade e apresentação profissional | Excesso de elementos que atrasem o acesso aos cases |
| **David Heckhoff (2025)** | [david-hckh.com](https://david-hckh.com/) / [GitHub](https://github.com/davidhckh/portfolio-2025) | Referência direta de engenharia e performance: cena limpa, shaders leves, integração de **GSAP + Lenis**, transição fluida e estrutura modular (o repo usa Vue 3 + TS + Vite + Three.js + GLSL + GSAP + Lenis + Howler.js + SCSS + i18n) | Replicar a mesma estética ou manter áudio/efeitos pesados sem necessidade |
| **David Heckhoff (2021)** | [2021.david-hckh.com](https://2021.david-hckh.com) | Comparação de evolução: como simplificar a narrativa e elevar o refinamento visual com menos excessos | Estruturas visuais datadas ou navegação mais complexa que o conteúdo |
| **Henry Heffernan** | [henryheffernan.com](https://henryheffernan.com/) | Conceito icônico de mesa/setup/computador 3D no Hero como metáfora de trabalho de dev | Construir um "SO completo" dentro do monitor na V1 (alto custo de tempo) |
| **Sooah's Room Folio** | [sooahs-room-folio.com](https://www.sooahs-room-folio.com) | Storytelling espacial aconchegante; objetos como âncoras/dicas sutis de navegação | Tornar a navegação dependente exclusivamente de clicar em objetos 3D |
| **Night Room** | [night-room.vercel.app](https://night-room.vercel.app/) | Iluminação noturna, contraste, temperatura de cor e clima (direção forte para o dark mode) | Cenas escuras demais que escondam detalhes ou prejudiquem leitura |
| **The Attic** | [the-attic-mocha.vercel.app](https://the-attic-mocha.vercel.app/) | Personalidade autoral e composição cenográfica | Excesso de props e texturas que inflem o bundle `.glb` |
| **Froggy Room** | [froggy-room.vercel.app](https://froggy-room.vercel.app/) | Leveza de asset, estilização econômica e carregamento rápido | Visual lúdico demais se destoar do posicionamento B2B/produto |
| **Jesse Zhou** | [jesse-zhou.com](https://www.jesse-zhou.com/) | Identidade marcante e memorabilidade do cenário temático | Escopo cenográfico longo que atrase o lançamento |
| **Jordan Breton** | [jordan-breton.com](https://jordan-breton.com/) | Equilíbrio comercial ideal para dev full stack freelancer: criativo no 3D, claro nas entregas e direto para conversão | — |
| **Bruno Simon** | [bruno-simon.com](https://bruno-simon.com/) | Referência de micro-interação, resposta física/tátil e polimento de câmera | Escopo de portfólio jogável (risco máximo de travar meses) |
| **Vídeo de referência (Gustavo Campelo)** | [I Rebuilt My Website From Scratch (look at this result)](https://youtu.be/hyY5l2l3MQM?is=0IpNUK0PBr2AVpxi) | Referência de ritmo de apresentação, reconstrução do zero com visual moderno, acabamento de UI/UX e narrativa de portfólio dev brasileiro | — *(anotar timestamps e decisões específicas de cena/layout após revisão direta do vídeo)* |

### Direção conceitual definida para a cena 3D do Hero
Uma **mesa/estação de trabalho noturna minimalista** (eixo *David Heckhoff + Night Room*, mantendo leveza de assets à la *Froggy Room*):
- Recorte compacto e estilizado com iluminação quente pontual + *rim light* fria (aproveitando o **Dark Mode exclusivo** para máximo controle atmosférico).
- Monitor com shader/glow sutil representando código ou dashboard, câmera com parallax suave ao mouse e coreografia guiada por scroll (GSAP ScrollTrigger) que entrega o usuário diretamente para os cases.
- **Hotspots opcionais e não-obrigatórios:** 2 a 3 pontos sutis na cena (ex.: Monitor → Projetos, Caderno/Livro → Sobre/Educação, Celular/Café → Contato) funcionando sempre como *atalho extra* — a navegação tradicional permanece 100% acessível.

---

## 5. Estratégia de Stack e Arquitetura

### Decisão de framework: Next.js vs Astro vs Vite/React atual

| Critério | **Astro + React Islands** | **Next.js (App Router)** | **Manter Vite + React 19 (atual)** |
| --- | --- | --- | --- |
| **Velocidade e JS zero fora das ilhas** | Excelente: conteúdo estático sem hidratação desnecessária; apenas o Hero 3D e widgets hidratam | Boa, mas envia mais JS base por padrão | Boa em SPA, pior para SEO/SSG puro sem extra |
| **Deploy estático na Hostinger VPS (`scp-action`)** | Nativíssimo (`dist/` estático puro) | Requer `output: 'export'` (perdendo ISR/API routes) ou rodar processo Node na VPS | Nativíssimo (já configurado) |
| **Integração GitHub** | Fetch em build-time (SSG) + rebuild agendado via GitHub Actions (cron diário) ou endpoint leve externo | Melhor se quiser ISR/API Route no servidor (se hospedar na Vercel ou Node na VPS) | Fetch em build-time (script pré-build) ou client-side (sujeito a rate limit) |
| **Reuso do conhecimento React** | Alto (React Three Fiber dentro de `client:visible`/`client:load` island) | Máximo (tudo React + ecossistema nativo) | Máximo (migração mínima) |
| **Curva e risco de atraso** | Baixa/Média | Baixa (se deploy na Vercel) / Média (se Node na VPS) | Mínima |

### Decisão fechada
- **Stack principal:** **Astro + React Islands** (TypeScript + Tailwind CSS), mantendo o **deploy estático na VPS Hostinger** (`scp-action` em `/root/rafiweb/html`).
  - O HTML das seções editoriais sai estático (JS zero fora das ilhas), garantindo performance e SEO.
  - A cena 3D (React Three Fiber + `drei`) roda isolada em uma ilha React (`client:load` ou `client:idle` conforme detecção desktop/mobile).
  - A integração com o GitHub roda em **build-time** (SSG) com `GITHUB_TOKEN` + rebuild agendado diário via GitHub Actions.
- **Idiomas (V1):** suporte bilíngue nativo **PT-BR (`/` — padrão) e EN (`/en`)** via roteamento i18n do Astro, inspirado na organização bilíngue de `davidhckh/portfolio-2025`.
- **Tema (V1):** **Dark Mode exclusivo**, garantindo controle cinematográfico de iluminação, contraste e coerência visual com a cena 3D noturna.
- **Contato com Resend:** como o front será estático na VPS, o envio via **Resend** exige um endpoint leve server-side/serverless (nunca expor a API key no client). Opções a detalhar no RFC:
  1. Micro-serviço Node/Hono/Express dedicado na própria VPS atrás do Nginx (ex.: `POST /api/contact`) — **preferencial para manter tudo na Hostinger**;
  2. Cloudflare Worker / função serverless leve (mantendo o site 100% estático sem gerenciar processo Node na VPS);
  3. Adaptador `@astrojs/node` em modo `output: 'server'`/`hybrid` com `prerender = true` por padrão (exige rodar processo Node na VPS no lugar do `scp-action` puramente estático).

### Stack de experiência 3D, animação e UI
- **3D:** `three`, `@react-three/fiber`, `@react-three/drei` (e `vite-plugin-glsl` se usar shaders customizados leves).
- **Animação & Scroll:** `gsap` + `ScrollTrigger` e `lenis` (sincronizado ao ticker do GSAP).
- **UI & Tipografia:** Tailwind CSS, ícones `lucide-react`, fonte display expressiva + fonte sans limpa + mono para metadados técnicos.
- **Micro-animações 2D:** CSS transitions / GSAP leve (avaliar remover Framer Motion se duplicar o papel do GSAP, reduzindo bundle).
- **Otimização de assets 3D:** Blender → export `.glb` com compressão **DRACO/Meshopt** + texturas **WebP/KTX2** (idealmente *baked lighting* para poupar GPU em tempo real).
- **Linguagem:** **TypeScript** (migrar do JS atual).
- **Áudio (opcional/V2):** Howler.js somente se agregar à cena, sempre **mutado por padrão**.

---

## 6. Arquitetura de Informação e Escopo Funcional

### Fluxo da página (One-Page + Pages/Drawers de Case Study)
1. **Header / Navegação Minimalista**
   - Logo/assinatura `Raniery` / `rafiweb`
   - Links curtos: `Projetos`, `GitHub`, `Sobre`, `Contato`
   - Seletor de idioma compacto (`PT | EN`) com persistência da rota equivalente (`/projetos/[slug]` ↔ `/en/projects/[slug]`)
   - Dark Mode exclusivo (sem toggle de tema claro na V1)
   - Menu mobile enxuto e acessível
2. **Hero 3D (Dobra 1 — Assinatura Visual)**
   - Cena 3D única ocupando a dobra principal (em desktop com WebGL ativo)
   - Título conciso, posicionamento direto (*Desenvolvedor Full Stack — Web Apps, Produtos Digitais & Performance*), prova rápida (ex.: `150+ médicos • 50k+ pacientes`) e 2 CTAs (`Ver Cases` e `Fale Comigo`)
   - Transição suave com Lenis + GSAP ScrollTrigger conduzindo à seção seguinte
   - Indicador sutil de scroll e pré-carregamento minimalista (barra/contador rápido, sem travar a leitura de fallback)
   - **Mobile & fallback:** imagem/render WebP de alta qualidade ou vídeo WebM loop ultra leve + parallax CSS, com opção opcional de "Ativar experiência 3D" apenas se o usuário tocar (ou detecção de GPU/largura)
3. **Cases em Destaque — Impacto Real (Dobra 2)**
   - Destaque editorial assimétrico/alternado para os **3 projetos âncora**:
     - **MedGuia** — impacto concreto: **150+ médicos e 50 mil+ pacientes** *(coletar demais dados: papel, desafio, arquitetura, stack, prints/mockups, URL pública se houver)*
     - **FinTrack** — assistente pessoal de finanças (reaproveitar ativo existente em `public/projects/fintrack.png` e link `https://github.com/ranieryfialho/FinTrack`, adicionando métricas/funcionalidades-chave)
     - **Sol Planet** — projeto real em destaque *(coletar descrição, papel, métricas/resultados, stack, imagens e URLs)*
   - Cada card de destaque deve permitir abrir um **Case Study detalhado** (rota dedicada `/projetos/[slug]` no Astro/Next.js ou modal/drawer rico) contendo:
     1. Resumo executivo e métricas de impacto
     2. Contexto & Problema
     3. Solução & Decisões de Arquitetura
     4. Stack & Integrações
     5. Galeria visual (desktop/mobile)
     6. Links (Live / Repositório / Próximo case)
4. **Laboratório & Código — Integração com GitHub (Dobra 3)**
   - Seção dedicada listando automaticamente os projetos **mais impressionantes** da conta `ranieryfialho`.
   - Exibição limpa em grade ou lista editorial com: nome, descrição curta, linguagem principal, stars/forks, data de última atualização, topics/tags, link `Live` (homepage) e `GitHub`.
   - Filtros simples por categoria/linguagem ou destaque (`Todos`, `Full Stack`, `Web Apps`, `Open Source`, etc. — definidos por GitHub topics).
   - **Curadoria e Ranqueamento (para evitar ruído):** ver seção 7 abaixo.
   - Link discreto para projetos arquivados/anteriores (como Gráfica Eleal, App Gestão Escolar, Portal do Aluno, Ponto Eletrônico, Backup Firebase, Flappy Mario) quando fizer sentido mantê-los no radar.
5. **Serviços / Como Posso Ajudar (Dobra 4)**
   - Versão mais enxuta e orientada a valor (3 a 4 frentes em vez de 6 cards verbosos): ex. *Web Apps & SaaS*, *Sites & Landing Pages de Alta Conversão*, *E-commerce & Integrações*, *Consultoria & Performance*.
   - Clique leva ao contato já com o assunto pré-preenchido (melhoria UX em relação ao scroll simples atual).
6. **Sobre Mim & Trajetória (Dobra 5)**
   - Narrativa humana e direta destacando o diferencial real: mais de uma década como educador, formação em Ciência de Dados, pós-graduação em ADS e atuação prática em produtos full stack.
   - Números reais (revisar os números atuais `+50 projetos`, `+30 clientes` para garantir consistência e credibilidade).
   - Stack principal organizada por camada (sem "sopa de badges" excessiva).
7. **Contato & Footer (Dobra 6)**
   - CTA forte com disponibilidade atual.
   - Formulário funcional integrado ao **Resend** via endpoint server-side/serverless seguro (substituindo `/wp-json/rafiweb/v1/contact`).
   - Links diretos: GitHub, LinkedIn (link real ou ocultar até estar pronto — **remover modal de "Em construção"**), Instagram, e-mail direto com botão de copiar.
   - Footer limpo com ano dinâmico, créditos da cena 3D e link para o código-fonte do portfólio.

---

## 7. Especificação da Integração com GitHub

### Objetivos
- Manter a seção de projetos atualizada sem edição manual constante.
- Destacar **apenas projetos relevantes e impressionantes** (não forks irrelevantes, exercícios ou repos sem descrição).
- Ser resiliente a rate limit (60 req/h sem token) e falhas temporárias da API.

### Estratégia de coleta e cache
- **Preferencial (SSG / Build-time + Cron):**
  - Buscar dados na GitHub GraphQL/REST API usando `GITHUB_TOKEN` (secret no GitHub Actions ou variável de ambiente na VPS/Vercel).
  - Gravar/cachear snapshot estruturado (ex.: `src/data/github-projects.json` ou cache ISR) com timestamp `lastSyncedAt`.
  - Configurar workflow agendado (ex.: 1x por dia às 03:00 UTC) para rebuild/revalidação automática, mantendo fallback para o último snapshot válido caso a API falhe.
- **Alternativo (SSR/ISR com Next.js):**
  - Route Handler ou Server Component com `revalidate: 86400` (24h).

### Regras de curadoria e ranking (Score de Relevância)
1. **Exclusão automática:** `fork === true`, `archived === true` (exceto se marcado manualmente), `disabled === true`, sem descrição e sem `homepage`.
2. **Sinal explícito (recomendado):** repos com o topic `portfolio` ou `featured` (ou **pinned repositories** via GraphQL `pinnedItems`) entram com prioridade máxima.
3. **Pontuação automática (fallback/ordenação secundária):**
   - Pinned no GitHub (`+50`)
   - Topic `featured` / `portfolio` (`+40`)
   - Possui URL de produção (`homepage`) válida (`+20`)
   - Possui imagem de preview Open Graph / `preview.png` / override local (`+15`)
   - Stars (`+3 * stargazers_count`, com teto para não enviesar por um único repo viral antigo)
   - Atividade recente (commit nos últimos 6 meses: `+15`; últimos 12 meses: `+8`)
   - Descrição preenchida + >= 2 topics (`+10`)
4. **Mesclagem com metadados editoriais (Overlay local):**
   - Um arquivo local (`featured-overrides.ts` ou `.json`) permite sobrescrever título, resumo orientado a impacto, imagem/capa customizada, métricas e ocultar repos privados/sensíveis — **garantindo que MedGuia e Sol Planet apareçam mesmo que tenham código privado**.

### Dados mínimos exibidos por projeto GitHub
- Nome formatado, descrição curta, linguagem principal + cor, tópicos selecionados, `stargazers_count`, `forks_count` (se > 0), data relativa do último push, links `Demo` e `Repositório`.
- Estados obrigatórios: carregando (skeleton apenas se houver fetch client-side), vazio/erro gracioso (cai no snapshot estático local), e badge discreto `"Atualizado em DD/MM/AAAA"`.

---

## 8. Requisitos Não-Funcionais e Orçamento de Performance

| Dimensão | Meta / Limite |
| --- | --- |
| **LCP (Mobile 4G / Desktop)** | ≤ 2.5s (desktop) / ≤ 3.0s (mobile usando fallback leve) |
| **INP** | ≤ 200ms |
| **CLS** | ≤ 0.1 |
| **FPS da cena 3D (Desktop)** | 60 FPS estável em GPU integrada moderna (clamp de `dpr={[1, 2]}`) |
| **Tamanho do modelo 3D (`.glb`)** | ≤ 2 MB comprimido (DRACO/Meshopt); meta ideal ≤ 1 MB |
| **Texturas 3D** | Máximo 1K/2K atlas comprimido (WebP/KTX2); preferir *baked AO/lighting* |
| **Lazy loading** | Canvas 3D carregado via import dinâmico / Suspense; imagens abaixo da dobra com `loading="lazy"` |
| **Respeito a acessibilidade** | `prefers-reduced-motion` desativa parallax/scroll animado e troca cena por imagem estática; contraste WCAG AA; navegação por teclado; `aria-label` e fallback textual no Canvas; `<html lang="pt-BR">` |
| **Resiliência WebGL** | `ErrorBoundary` + listener `webglcontextlost` caindo automaticamente para o fallback visual |
| **SEO / Open Graph** | Meta tags localizadas (`pt-BR` e `en`), `hreflang` entre versões, título e descrição dinâmicos por case, `og:image` dedicada, `sitemap.xml`, `robots.txt` e Schema.org (`Person`) |

---

## 9. Contratos de Dados Iniciais (Conceitual)

```ts
export interface CaseStudy {
  slug: string; // ex.: "medguia", "fintrack", "sol-planet"
  title: string;
  tagline: string;
  category: string;
  featured: true;
  period: string;
  role: string;
  metrics: Array<{ label: string; value: string }>; // ex.: { label: "Médicos ativos", value: "150+" }
  summary: string;
  challenge: string;
  solution: string;
  architectureHighlights: string[];
  stack: string[];
  coverImage: string;
  gallery?: string[];
  liveUrl?: string;
  githubRepo?: string; // ex.: "ranieryfialho/FinTrack" (permite enriquecer com stats do GitHub)
  isPrivateRepo?: boolean;
}

export interface GitHubProject {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  homepage: string | null;
  htmlUrl: string;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  isPinned: boolean;
  pushedAt: string;
  score: number;
  // Campos mesclados de override local, quando existirem:
  displayTitle?: string;
  previewImage?: string;
  highlightNote?: string;
}

export interface GitHubSnapshot {
  username: string;
  lastSyncedAt: string;
  projects: GitHubProject[];
}
```

---

## 10. Roadmap em Fases (Estratégia Anti-Bloqueio)

A ordem prioriza **colocar valor real no ar cedo**, evitando ficar meses preso modelando no Blender antes de publicar o novo portfólio.

### Fase 0 — Fundação, Descoberta e Assets (3–5 dias)
- [x] Stack e hospedagem definidas: **Astro + React Islands** (deploy estático na VPS Hostinger).
- [x] Direção da cena 3D definida: **mesa/estação de trabalho noturna minimalista** (Dark Mode exclusivo).
- [x] Escopo de idiomas da V1 definido: **bilíngue PT-BR / EN**.
- [x] Provedor de e-mail definido: **Resend** (falta escolher onde hospedar o micro-endpoint da API).
- [ ] Coletar conteúdo e prints reais de **MedGuia**, **FinTrack** e **Sol Planet** (métricas, papel, problema, solução, URLs, status de privacidade dos repos, textos PT-BR e EN).
- [ ] Revisar o [vídeo de referência](https://youtu.be/hyY5l2l3MQM?is=0IpNUK0PBr2AVpxi) e anotar detalhes visuais/transições específicos para o moodboard.
- [ ] Definir URL real do LinkedIn (ou ocultar na V1) e onde hospedar a rota API do Resend.
- [ ] Revisar perfil do GitHub: fixar (*pin*) os melhores repos, preencher descrições, `homepage` e topics `portfolio`/`featured`.

### Fase 1 — Novo Portfólio Editorial + Cases + GitHub (1–2 semanas)
- [ ] Estruturar projeto em TypeScript + Tailwind + Lenis + GSAP ScrollTrigger.
- [ ] Criar seções limpas: Navegação, Hero provisório (com visual estático/placeholder pronto para receber o `<Canvas>`), Cases em Destaque (MedGuia, FinTrack, Sol Planet + páginas/drawers de Case Study), Integração GitHub com snapshot/curadoria, Serviços, Sobre, Contato e Footer.
- [ ] Migrar imagens úteis de `public/projects/` (otimizando para WebP/AVIF).
- [ ] Corrigir `<html lang="pt-BR">`, SEO, Open Graph e remover modal provisório do LinkedIn.
- [ ] **Marco M1:** site completo, rápido, com cases reais e GitHub integrado — pronto para deploy mesmo antes do 3D final.

### Fase 2 — Hero 3D Polido e Fallback Mobile (1–2 semanas)
- [ ] Modelar ou adaptar cena 3D única e leve (Blender → `.glb` DRACO/Meshopt ≤ 2 MB, ideal ≤ 1 MB).
- [ ] Implementar componente R3F + `drei` isolado com iluminação atmosférica (inspiração Night Room / David Heckhoff), parallax suave e coreografia de câmera no scroll (GSAP ScrollTrigger).
- [ ] Gerar render estático/loop WebM da própria cena para fallback mobile, `prefers-reduced-motion` e `webglcontextlost`.
- [ ] **Marco M2:** Hero 3D rodando a 60 FPS no desktop e experiência leve no mobile.

### Fase 3 — Polimento, QA e Lançamento (3–5 dias)
- [ ] Auditoria Lighthouse (Performance, Acessibilidade, Best Practices, SEO) e ajuste fino de shaders/texturas/chunks.
- [ ] Teste em dispositivos reais (desktop GPU integrada, Android intermediário, iOS Safari).
- [ ] Atualização do workflow de CI/CD (`.github/workflows/deploy.yml` + cron diário de sync GitHub) e do `README.md`.
- [ ] **Marco M3:** lançamento em `rafiweb.com.br`.

### Pós-MVP / V2 (Ideias Estacionadas)
- Monitor 3D interativo com micro-UI clicável na cena (estilo Henry Heffernan).
- Áudio ambiente / micro-sons sutis opcionais via Howler.js (desligados por padrão).
- Case studies em vídeo/GIF otimizado ou diagramas interativos de arquitetura.
- Modo Light alternativo (apenas se houver demanda real e nova calibração da cena 3D).

---

## 11. Critérios de Aceite (V1)

1. A dobra inicial carrega a cena 3D no desktop com CTA visível, fallback elegante no mobile e fallback automático caso WebGL falhe ou `prefers-reduced-motion` esteja ativo.
2. **MedGuia** (com `150+ médicos` e `50 mil+ pacientes`), **FinTrack** e **Sol Planet** estão destacados acima da grade geral do GitHub, cada um com resumo de impacto, stack e página/modal detalhado.
3. A seção GitHub exibe projetos reais de `ranieryfialho`, ranqueados por relevância/curadoria, com fallback estático válido se a API estiver indisponível.
4. O formulário de contato funciona de ponta a ponta sem depender do endpoint WordPress legado.
5. Nenhum link/modal provisório ("Em construção") permanece visível em produção.
6. Build, lint, checagem de tipos TypeScript e deploy automatizado executam sem erros.
7. Metas de Web Vitals e acessibilidade da Seção 8 atendidas no build de produção.

---

## 12. Riscos e Mitigações

| Risco | Impacto | Probabilidade | Mitigação |
| --- | --- | --- | --- |
| **Scope creep na modelagem 3D** | Alto (meses sem lançar) | Alta | Separar Fase 1 (site + cases + GitHub no ar) da Fase 2 (3D); limitar a uma única cena compacta |
| **Performance ruim / travamento no mobile** | Alto | Média | Não carregar cena 3D pesada em telas pequenas/hardware fraco; usar render estático ou WebM leve |
| **Rate limit ou indisponibilidade da API do GitHub** | Médio | Média | Sync em build-time com `GITHUB_TOKEN` + snapshot JSON versionado/cacheado + cron diário |
| **Projetos reais com repositório privado (ex.: MedGuia)** | Médio | Alta | Suportar `CaseStudy` editorial independente da API pública do GitHub |
| **Quebra do formulário ao aposentar WordPress** | Alto | Alta | Substituir `/wp-json/rafiweb/v1/contact` por serviço transacional (Resend/Formspree) ou endpoint próprio antes do lançamento |
| **Conflito de scroll entre Lenis, ScrollTrigger e Canvas** | Médio | Média | Sincronizar `lenis.on('scroll', ScrollTrigger.update)` e `gsap.ticker` em único loop; testar em Safari iOS |
| **Aumento de bundle JS** | Médio | Média | Isolar Three.js/R3F em chunk/ilha lazy carregada apenas quando necessário |

---

## 13. Decisões Fechadas e Itens Pendentes

### Decisões fechadas (v0.2)
1. **Framework & Hospedagem:** **Astro + React Islands** (TypeScript + Tailwind CSS), mantendo deploy estático na **VPS Hostinger**.
2. **Conceito da cena 3D:** **mesa/estação de trabalho noturna minimalista** (eixo David Heckhoff + Night Room).
3. **Tema:** **Dark Mode exclusivo** na V1.
4. **Contato:** **Resend** via endpoint server-side/serverless seguro (sem expor API key no client).
5. **Idiomas:** **bilíngue PT-BR (`/` — padrão) e EN (`/en`) já na V1**.

### Ainda pendente (conteúdo & detalhes operacionais)
1. **Hospedagem da rota do Resend:** micro-serviço leve na própria VPS atrás do Nginx (ex.: `POST /api/contact`) vs função serverless externa (Cloudflare Worker / Vercel Function).
2. **Conteúdo dos cases âncora:** URLs públicas, status dos repositórios (público/privado), métricas e screenshots para **MedGuia** e **Sol Planet**, além das métricas atualizadas do **FinTrack** (PT-BR e EN).
3. **LinkedIn:** informar URL final do LinkedIn (ou confirmar remoção/ocultação do ícone na V1).
4. **Referência em vídeo:** adicionar após revisão os pontos específicos do vídeo [Gustavo Campelo — I Rebuilt My Website From Scratch](https://youtu.be/hyY5l2l3MQM?is=0IpNUK0PBr2AVpxi) que você mais quer reproduzir (tipografia, ritmo de scroll, estilo de cards, transições ou narrativa).
