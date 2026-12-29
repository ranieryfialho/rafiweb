export type Lang = 'pt' | 'en';

export const ui = {
  pt: {
    htmlLang: 'pt-BR', title: 'Raniery Fialho · Desenvolvedor full stack',
    description: 'Desenvolvedor full stack no MedGuia. Web apps, produtos digitais e performance.',
    nav: { projects: 'Projetos', github: 'GitHub', about: 'Sobre', contact: 'Contato', menu: 'Menu', other: 'English', skip: 'Pular para o conteúdo' },
    hero: { title: 'Desenvolvedor full stack', text: 'Dei aula por mais de uma década antes de viver de código, e trouxe da sala o hábito de explicar bem o que construo. Sou formado em Ciência de Dados, com pós em Análise e Desenvolvimento de Sistemas.', now: 'Hoje construo o MedGuia, com', and: 'e', free: 'Por conta própria, crio ferramentas de código aberto e o sistema que vigia a usina solar da minha casa.', more: 'Mais sobre mim', doctors: '150+ médicos', patients: '50 mil+ pacientes', cases: 'Ver Cases', talk: 'Fale Comigo', workshop: 'Oficina', home: 'Voltar à ilha', workshopText: 'Ferramentas que fiz para o dia a dia no computador.' },
    cases: { title: 'Todos os projetos', open: 'Ver case', back: 'Voltar aos projetos', next: 'Próximo case', challenge: 'Problema', solution: 'Solução', features: 'O que faz', decisions: 'Decisões técnicas', stack: 'Tecnologias', gallery: 'Imagens', links: 'Links', live: 'Abrir o site', code: 'Ver o código', private: 'Código privado', screenshot: 'Tela do projeto', install: 'Instalar', copy: 'Copiar', copied: 'Copiado', copyManual: 'Selecionado' },
    github: { title: 'Código aberto', intro: 'Repositórios públicos, ordenados por relevância.', updated: 'Atualizado em', demo: 'Demo', repo: 'Repositório' },
    services: { title: 'Como posso ajudar', ask: 'Conversar sobre isso', items: [
      { name: 'Web apps e SaaS', text: 'Do banco de dados à interface, com login, permissões e painéis.' },
      { name: 'Sites e landing pages', text: 'Páginas rápidas, encontradas na busca e feitas para gerar contato.' },
      { name: 'E-commerce e integrações', text: 'Lojas, pagamentos, WhatsApp, e-mail e APIs de terceiros.' },
      { name: 'Consultoria e performance', text: 'Diagnóstico de lentidão, arquitetura e revisão de código.' }] },
    about: { title: 'Sobre mim', avatar: 'Avatar em 3D de Raniery: cabelo preto, óculos sem aro, cavanhaque e camiseta preta', text: ['Sou Raniery Fialho. Fui educador por mais de uma década e hoje trabalho como desenvolvedor full stack no MedGuia.', 'Tenho formação em Ciência de Dados e pós-graduação em Análise e Desenvolvimento de Sistemas. Do ensino trago o hábito de explicar com clareza o que está sendo construído e por quê.'], stack: [['Interface', 'React, Next.js, TypeScript, Tailwind CSS'], ['Servidor e dados', 'Node.js, Python, PostgreSQL, Supabase'], ['Entrega', 'Docker, GitHub Actions, VPS, Vercel']] },
    contact: { title: 'Vamos conversar', intro: 'Aberto a projetos freelance e novas oportunidades.', name: 'Nome', email: 'E-mail', subject: 'Assunto', message: 'Mensagem', send: 'Enviar mensagem', sending: 'Enviando…', ok: 'Mensagem enviada. Respondo por e-mail.', invalid: 'Confira os campos marcados.', field: 'Confira este campo.', limit: 'Muitos envios em pouco tempo. Tente de novo mais tarde.', fail: 'Não foi possível enviar. Escreva para', copy: 'Copiar e-mail', copied: 'E-mail copiado' },
    footer: { source: 'Código deste site' },
  },
  en: {
    htmlLang: 'en', title: 'Raniery Fialho · Full stack developer',
    description: 'Full stack developer at MedGuia. Web apps, digital products and performance.',
    nav: { projects: 'Projects', github: 'GitHub', about: 'About', contact: 'Contact', menu: 'Menu', other: 'Português', skip: 'Skip to content' },
    hero: { title: 'Full stack developer', text: 'I taught for over a decade before making a living from code, and I kept the habit of explaining clearly what I build. I studied Data Science and hold a postgraduate degree in Systems Analysis and Development.', now: 'Today I build MedGuia, with', and: 'and', free: 'On my own time, I make open source tools and the system that watches the solar plant at my home.', more: 'More about me', doctors: '150+ doctors', patients: '50k+ patients', cases: 'See Cases', talk: 'Talk to Me', workshop: 'Workshop', home: 'Back to the island', workshopText: 'Tools I made for everyday use at the computer.' },
    cases: { title: 'All projects', open: 'Read case', back: 'Back to projects', next: 'Next case', challenge: 'Problem', solution: 'Solution', features: 'What it does', decisions: 'Technical decisions', stack: 'Stack', gallery: 'Images', links: 'Links', live: 'Visit site', code: 'View code', private: 'Private code', screenshot: 'Project screenshot', install: 'Install', copy: 'Copy', copied: 'Copied', copyManual: 'Selected' },
    github: { title: 'Open source', intro: 'Public repositories, ordered by relevance.', updated: 'Updated on', demo: 'Demo', repo: 'Repository' },
    services: { title: 'How I can help', ask: 'Talk about this', items: [
      { name: 'Web apps and SaaS', text: 'From database to interface, with sign-in, permissions and dashboards.' },
      { name: 'Websites and landing pages', text: 'Fast pages that show up in search and bring in contacts.' },
      { name: 'E-commerce and integrations', text: 'Stores, payments, WhatsApp, email and third-party APIs.' },
      { name: 'Consulting and performance', text: 'Slowness diagnosis, architecture and code review.' }] },
    about: { title: 'About me', avatar: '3D avatar of Raniery: black hair, rimless glasses, goatee and a black T-shirt', text: ['I am Raniery Fialho. I taught for over a decade and now work as a full stack developer at MedGuia.', 'I studied Data Science and hold a postgraduate degree in Systems Analysis and Development. Teaching left me with the habit of explaining clearly what is being built and why.'], stack: [['Interface', 'React, Next.js, TypeScript, Tailwind CSS'], ['Server and data', 'Node.js, Python, PostgreSQL, Supabase'], ['Delivery', 'Docker, GitHub Actions, VPS, Vercel']] },
    contact: { title: 'Let’s talk', intro: 'Open to freelance work and new opportunities.', name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Send message', sending: 'Sending…', ok: 'Message sent. I will reply by email.', invalid: 'Check the highlighted fields.', field: 'Check this field.', limit: 'Too many messages in a short time. Try again later.', fail: 'Your message could not be sent. Write to', copy: 'Copy email', copied: 'Email copied' },
    footer: { source: 'Source of this site' },
  },
} as const;

export const homePath = (lang: Lang) => (lang === 'pt' ? '/' : '/en/');
export const casePath = (lang: Lang, slug: string) => (lang === 'pt' ? `/projetos/${slug}` : `/en/projects/${slug}`);
