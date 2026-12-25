import { readFileSync, writeFileSync } from 'node:fs';
import { overrides } from '../src/data/featured-overrides.ts';
import { syncSnapshot, type Repo } from '../src/lib/github/index.ts';

const file = 'src/data/github-snapshot.json';
const previous = JSON.parse(readFileSync(file, 'utf8'));
const token = process.env.GITHUB_TOKEN;
const headers: Record<string, string> = { 'User-Agent': 'portfolio-sync', Accept: 'application/vnd.github+json' };
if (token) headers.Authorization = `Bearer ${token}`;

async function request(url: string, init: RequestInit = {}) {
  const response = await fetch(url, { ...init, headers, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${response.status} em ${url}`);
  return response.json();
}

const snapshot = await syncSnapshot(previous, async () => {
  const repos = (await request(`https://api.github.com/users/${previous.username}/repos?per_page=100`)) as Repo[];
  let pinned: string[] = [];
  if (token) {
    // Fixados são um bônus: sem eles a lista continua valendo.
    try {
      const query = `{ user(login: "${previous.username}") { pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { name } } } } }`;
      const result = (await request('https://api.github.com/graphql', { method: 'POST', body: JSON.stringify({ query }) })) as {
        data?: { user?: { pinnedItems: { nodes: Array<{ name: string }> } } };
      };
      pinned = result.data?.user?.pinnedItems.nodes.map((node) => node.name) ?? [];
    } catch (error) {
      console.warn(`Repositórios fixados indisponíveis: ${String(error)}`);
    }
  }
  return { repos, pinned };
}, overrides);

writeFileSync(file, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Retrato de ${snapshot.lastSyncedAt}: ${snapshot.projects.map((p) => p.name).join(', ')}`);
