import { execFileSync } from 'node:child_process';

// Os testes de página leem o HTML de um build de rascunho próprio.
export default function setup() {
  execFileSync('npx', ['astro', 'build', '--outDir', '.test-dist'], { stdio: 'pipe' });
}
