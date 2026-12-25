// Gate de publicação: falha se algum case estiver incompleto.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { missingFields } from '../src/lib/cases.ts';

const root = process.argv[2] ?? 'src/content/cases';
const problems: string[] = [];
for (const lang of ['pt', 'en']) {
  for (const file of readdirSync(path.join(root, lang)).sort()) {
    const data = JSON.parse(readFileSync(path.join(root, lang, file), 'utf8'));
    for (const field of missingFields(data)) problems.push(`case ${file.replace('.json', '')} [${lang}]: falta "${field}"`);
  }
}
if (problems.length > 0) {
  console.error(`Publicação bloqueada, conteúdo incompleto:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('Conteúdo dos cases completo.');
