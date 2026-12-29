// Testes de spec da feature portfolio-fase-1
// @vitest-environment node
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { createElement } from 'react';
import { expect, test, vi } from 'vitest';
import { createLimiter, handleContact } from '../server/contact/handler.ts';
import { codeUrl, missingFields } from '../src/lib/cases.ts';
import { buildProjects, syncSnapshot } from '../src/lib/github/index.ts';

const OUT = '.test-dist';
const read = (file) => readFileSync(path.join(OUT, file), 'utf8');
const page = (file) => new JSDOM(read(file)).window.document;
const pages = () => readdirSync(OUT, { recursive: true }).filter((file) => file.endsWith('.html'));
const SLUGS = ['medguia', 'sol-planet', 'jaleco-empreendedor', 'agreste-bi', 'status-monitor', 'concord', 'blueprint', 'ai-notch', 'open-bitdo', 'open-turzx'];
const caseData = (lang, slug) => JSON.parse(readFileSync(`src/content/cases/${lang}/${slug}.json`, 'utf8'));

// US-001
test('AC-001: Cada página existe nos dois idiomas @spec:AC-001', () => {
  const pairs = [['index.html', 'en/index.html'], ...SLUGS.map((s) => [`projetos/${s}/index.html`, `en/projects/${s}/index.html`])];
  for (const [pt, en] of pairs) {
    for (const [file, lang, other] of [[pt, 'pt-BR', en], [en, 'en', pt]]) {
      const doc = page(file);
      expect(doc.documentElement.lang).toBe(lang);
      const target = doc.querySelector('[data-lang-switch]').getAttribute('href').replace(/^\//, '');
      expect(path.join(target, 'index.html')).toBe(other);
      expect(doc.querySelectorAll('link[hreflang]').length).toBe(3);
    }
  }
});

test('AC-002: O site é sempre escuro @spec:AC-002', () => {
  const css = readdirSync(`${OUT}/_astro`).filter((f) => f.endsWith('.css')).map((f) => read(`_astro/${f}`)).join('');
  expect(css).toMatch(/color-scheme:\s*dark/);
  expect(css).not.toMatch(/prefers-color-scheme:\s*light/);
  for (const file of pages()) expect(read(file)).not.toMatch(/theme-toggle|Alternar tema|Toggle theme/i);
});

test('AC-003: A primeira dobra apresenta a proposta sem depender do 3D @spec:AC-003', () => {
  const hero = page('index.html').querySelector('[data-hero]');
  for (const text of ['Desenvolvedor full stack', '150+ médicos', '50 mil+ pacientes', 'Ver Cases', 'Fale Comigo']) expect(hero.textContent).toContain(text);
  // O motor 3D fica em arquivo próprio, usado só pelas cenas da página inicial.
  const heavy = readdirSync(`${OUT}/_astro`).filter((f) => f.endsWith('.js') && read(`_astro/${f}`).includes('WebGLRenderer'));
  expect(heavy).toHaveLength(1);
  for (const scene of ['HeroScene', 'AvatarScene']) {
    const file = readdirSync(`${OUT}/_astro`).find((f) => f.startsWith(`${scene}.`));
    expect(read(`_astro/${file}`)).toContain(heavy[0]);
    expect(read('index.html')).toContain(file);
    expect(read('projetos/medguia/index.html')).not.toContain(file);
  }
});

test('AC-004: Quem pede menos movimento não vê animações de rolagem @spec:AC-004', async () => {
  const lenis = vi.fn();
  const from = vi.fn();
  vi.doMock('lenis', () => ({ default: lenis }));
  vi.doMock('gsap', () => ({ gsap: { registerPlugin: vi.fn(), from } }));
  vi.doMock('gsap/ScrollTrigger', () => ({ ScrollTrigger: {} }));
  vi.stubGlobal('window', { matchMedia: () => ({ matches: true }) });
  await import('../src/scripts/motion.ts');
  expect(lenis).not.toHaveBeenCalled();
  expect(from).not.toHaveBeenCalled();
  vi.unstubAllGlobals();
});

// US-002
test('AC-005: Os cases vêm antes dos repositórios @spec:AC-005', () => {
  const doc = page('index.html');
  const cards = [...doc.querySelectorAll('#projetos [data-case]')];
  expect(cards.map((c) => c.dataset.case)).toEqual(SLUGS);
  for (const card of cards) {
    const data = caseData('pt', card.dataset.case);
    expect(card.textContent).toContain(data.summary);
    expect(card.textContent).toContain(data.stack[0]);
  }
  const follows = doc.querySelector('#projetos').compareDocumentPosition(doc.querySelector('#github'));
  expect(follows & 4).toBe(4);
});

test('AC-006: Cada case tem página própria @spec:AC-006', () => {
  for (const [lang, base] of [['pt', 'projetos'], ['en', 'en/projects']]) {
    SLUGS.forEach((slug, index) => {
      const doc = page(`${base}/${slug}/index.html`);
      for (const block of ['impact', 'challenge', 'solution', 'features', 'stack', 'gallery', 'links']) expect(doc.querySelector(`[data-block="${block}"]`), `${lang} ${slug} ${block}`).not.toBeNull();
      expect(doc.querySelector(`a[href="/${base}/${SLUGS[(index + 1) % SLUGS.length]}"]`)).not.toBeNull();
    });
  }
});

test('AC-007: Código privado não vira link quebrado @spec:AC-007', () => {
  expect(codeUrl({ isPrivateRepo: true, githubRepo: 'x/y' })).toBeNull();
  for (const slug of SLUGS) {
    const data = caseData('pt', slug);
    const doc = page(`projetos/${slug}/index.html`);
    expect(Boolean(doc.querySelector('[data-code-link]')), slug).toBe(!data.isPrivateRepo);
    if (data.isPrivateRepo) expect(doc.querySelector('[data-block="links"]').textContent).toContain('Código privado');
    if (data.liveUrl) expect(doc.querySelector(`[data-block="links"] a[href="${data.liveUrl}"]`)).not.toBeNull();
  }
});

test('AC-008: Case incompleto não vai para produção @spec:AC-008', () => {
  expect(missingFields({ ...caseData('pt', 'medguia'), role: '' })).toContain('role');
  const dir = mkdtempSync(path.join(tmpdir(), 'cases-'));
  cpSync('src/content/cases', dir, { recursive: true });
  const file = path.join(dir, 'en/medguia.json');
  writeFileSync(file, JSON.stringify({ ...caseData('en', 'medguia'), solution: 'PENDENTE' }));
  let output = '';
  try { execFileSync('node', ['scripts/check-content.ts', dir], { stdio: 'pipe' }); }
  catch (error) { output = String(error.stderr); }
  rmSync(dir, { recursive: true });
  expect(output).toContain('case medguia [en]: falta "solution"');
  expect(JSON.parse(readFileSync('package.json', 'utf8')).scripts.build).toMatch(/^node scripts\/check-content\.ts && /);
  // o rascunho não passa pelo gate, e a página mostra o campo como está no arquivo, inclusive o marcador
  expect(JSON.parse(readFileSync('package.json', 'utf8')).scripts['build:draft']).toBe('astro build');
  expect(page('projetos/concord/index.html').querySelector('[data-block="challenge"] p').textContent).toBe(caseData('pt', 'concord').challenge);
});

// US-003
const repo = (name, extra = {}) => ({
  id: name.length, name, full_name: `u/${name}`, description: 'x', homepage: null, html_url: `https://github.com/u/${name}`,
  language: 'TS', topics: [], stargazers_count: 0, forks_count: 0, pushed_at: '2026-12-01T00:00:00Z', fork: false, archived: false, ...extra,
});
const NOW = new Date('2026-12-25T00:00:00Z');

test('AC-009: Repositórios irrelevantes não aparecem @spec:AC-009', () => {
  const list = [repo('ok'), repo('fork', { fork: true }), repo('old', { archived: true }), repo('off', { disabled: true }),
    repo('empty', { description: null }), repo('hidden'), repo('kept', { archived: true })];
  const names = buildProjects(list, { hidden: { hidden: true }, kept: { allowArchived: true } }, [], NOW).map((p) => p.name);
  expect(names.sort()).toEqual(['kept', 'ok']);
});

test('AC-010: A lista é ordenada por relevância @spec:AC-010', () => {
  const list = [...'abcdef'].map((n) => repo(n)).concat(repo('topic', { topics: ['portfolio'] }), repo('pinned'));
  const result = buildProjects(list, { pinned: { displayTitle: 'Meu título' } }, ['pinned'], NOW);
  expect(result.slice(0, 2).map((p) => p.name)).toEqual(['pinned', 'topic']);
  expect(result[0].displayTitle).toBe('Meu título');
  expect(result.length).toBe(6);
});

test('AC-011: Falha do GitHub não derruba o site @spec:AC-011', async () => {
  const previous = { username: 'u', lastSyncedAt: '2026-12-20T12:00:00Z', projects: [] };
  const quiet = vi.spyOn(console, 'warn').mockImplementation(() => {});
  expect(await syncSnapshot(previous, async () => { throw new Error('403 rate limit'); }, {})).toBe(previous);
  quiet.mockRestore();
  const snapshot = JSON.parse(readFileSync('src/data/github-snapshot.json', 'utf8'));
  const date = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Fortaleza' }).format(new Date(snapshot.lastSyncedAt));
  expect(page('index.html').querySelector('#github').textContent).toContain(`Atualizado em ${date}`);
});

// US-004
const ORIGIN = 'https://rafiweb.com.br';
const valid = { name: 'Ana', email: 'ana@exemplo.com', subject: 'Site', message: 'Olá', website: '' };
const call = (data, deps, ip = '1.1.1.1') => handleContact({ method: 'POST', origin: ORIGIN, ip, body: JSON.stringify(data) }, deps);
const deps = (send = vi.fn(async () => {})) => ({ send, allow: createLimiter(), config: { to: 'eu@exemplo.com', from: 'site@exemplo.com', origins: [ORIGIN] } });

async function renderForm(response) {
  const dom = new JSDOM('<a href="#contato" data-subject="Sites e landing pages">x</a><div id="root"></div>', { url: ORIGIN });
  vi.stubGlobal('window', dom.window);
  vi.stubGlobal('document', dom.window.document);
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const fetcher = vi.fn(async () => response);
  vi.stubGlobal('fetch', fetcher);
  const { act } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { default: ContactForm } = await import('../src/components/contact/ContactForm.tsx');
  const root = createRoot(dom.window.document.getElementById('root'));
  await act(async () => root.render(createElement(ContactForm, { lang: 'pt', email: 'eu@exemplo.com' })));
  const field = (name) => dom.window.document.querySelector(`[name="${name}"]`);
  const type = (name, value) => act(async () => {
    const element = field(name);
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), 'value').set.call(element, value);
    element.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  });
  const submit = () => act(async () => { dom.window.document.querySelector('form').dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })); });
  const status = () => dom.window.document.querySelector('[role="status"]').textContent;
  return { dom, act, field, type, submit, status, fetcher };
}

test('AC-012: Mensagem válida é enviada @spec:AC-012', async () => {
  const d = deps();
  expect((await call(valid, d)).status).toBe(200);
  expect(d.send).toHaveBeenCalledWith(expect.objectContaining({ to: 'eu@exemplo.com', replyTo: 'ana@exemplo.com' }));
  const form = await renderForm(new Response(JSON.stringify({ ok: true }), { status: 200 }));
  for (const key of ['name', 'email', 'subject', 'message']) await form.type(key, valid[key]);
  await form.submit();
  expect(form.status()).toContain('Mensagem enviada');
  vi.unstubAllGlobals();
});

test('AC-013: Envio inválido ou de robô não gera e-mail @spec:AC-013', async () => {
  const d = deps();
  const cases = [[{ name: '' }, 'name'], [{ email: 'errado' }, 'email'], [{ message: 'a'.repeat(5001) }, 'message'], [{ subject: 'a\r\nBcc: x@y.com' }, 'subject']];
  for (const [i, [change, field]] of cases.entries()) {
    const result = await call({ ...valid, ...change }, d, `10.0.0.${i}`);
    expect(result).toEqual({ status: 400, body: { ok: false, fields: [field] } });
  }
  expect((await call({ ...valid, website: 'spam' }, d, '10.0.1.1')).status).toBe(200);
  expect((await handleContact({ method: 'POST', origin: 'https://outro.com', ip: '10.0.1.2', body: JSON.stringify(valid) }, d)).status).toBe(403);
  expect(d.send).not.toHaveBeenCalled();
});

test('AC-014: Excesso de envios é barrado @spec:AC-014', async () => {
  let time = 0;
  const d = { ...deps(), allow: createLimiter(5, 600_000, () => time) };
  for (let i = 0; i < 5; i++) expect((await call(valid, d)).status).toBe(200);
  expect((await call(valid, d)).status).toBe(429);
  expect(d.send).toHaveBeenCalledTimes(5);
  time = 600_001;
  expect((await call(valid, d)).status).toBe(200);
});

test('AC-015: Falha no envio é avisada sem perder o texto @spec:AC-015', async () => {
  expect((await call(valid, deps(async () => { throw new Error('fora'); }))).status).toBe(502);
  const form = await renderForm(new Response(JSON.stringify({ ok: false }), { status: 502 }));
  for (const key of ['name', 'email', 'subject', 'message']) await form.type(key, valid[key]);
  await form.submit();
  expect(form.status()).toContain('Não foi possível enviar');
  expect(form.status()).toContain('eu@exemplo.com');
  expect(form.field('message').value).toBe('Olá');
  vi.unstubAllGlobals();
});

test('AC-016: O serviço escolhido já vai no assunto @spec:AC-016', async () => {
  const links = page('index.html').querySelectorAll('#servicos a[data-subject][href="#contato"]');
  expect(links.length).toBeGreaterThanOrEqual(3);
  expect(links.length).toBeLessThanOrEqual(4);
  const form = await renderForm(new Response('{}'));
  await form.act(async () => { form.dom.window.document.querySelector('[data-subject]').dispatchEvent(new form.dom.window.MouseEvent('click', { bubbles: true })); });
  expect(form.field('subject').value).toBe('Sites e landing pages');
  vi.unstubAllGlobals();
});

// US-005
test('AC-017: Nada provisório no ar @spec:AC-017', () => {
  for (const file of pages()) expect(read(file)).not.toMatch(/em constru[çc][ãa]o|under construction/i);
  expect(page('index.html').querySelector('footer a[href*="linkedin.com"]').href).toBe('https://www.linkedin.com/in/ranieryfialho');
  expect(readFileSync('src/layouts/Base.astro', 'utf8')).toContain('{site.linkedin && ');
});

test('AC-018: Páginas se apresentam bem na busca e no compartilhamento @spec:AC-018', () => {
  for (const file of pages()) {
    const doc = page(file);
    expect(doc.title).not.toBe('');
    expect(doc.querySelector('meta[name="description"]').content).not.toBe('');
    const image = new URL(doc.querySelector('meta[property="og:image"]').content).pathname;
    expect(existsSync(path.join(OUT, image)), `${file} ${image}`).toBe(true);
    expect(JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent)['@type']).toBe('Person');
  }
  expect(existsSync(`${OUT}/sitemap-index.xml`)).toBe(true);
  expect(read('robots.txt')).toContain('Sitemap:');
});

test('AC-019: Projetos antigos ficam de fora e os links internos abrem @spec:AC-019', () => {
  for (const file of ['index.html', 'en/index.html']) {
    const doc = page(file);
    expect(doc.body.textContent).not.toMatch(/Projetos anteriores|Earlier projects|Gráfica Eleal/);
    const links = [...doc.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href').split('#')[0]);
    expect(links.length).toBeGreaterThan(8);
    for (const link of links) expect(existsSync(`${OUT}${link.replace(/\/$/, '')}/index.html`), link).toBe(true);
  }
});
