// Gera as imagens otimizadas. Rodar uma vez, quando as fontes mudarem.
import { Buffer } from 'node:buffer';
import sharp from 'sharp';

const cases = {
  'medguia-1': 'docs/assets/medguia/main.png',
  'medguia-2': 'docs/assets/medguia/dashboard-consultas.png',
  'medguia-3': 'docs/assets/medguia/receitas-digitais1.png',
  'open-bitdo-1': '../open-bitdo/docs/img/traseira.png',
  'open-bitdo-2': '../open-bitdo/docs/img/macros.png',
  'open-bitdo-3': '../open-bitdo/docs/img/iluminacao.png',
  'open-turzx-1': '../open-turzx/docs/img/editor.png',
  'open-turzx-2': '../open-turzx/docs/img/configuracoes.png',
};
for (const [name, src] of Object.entries(cases)) {
  await sharp(src).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/projects/cases/${name}.webp`);
}
for (const [lang, line] of [['pt', 'Desenvolvedor full stack'], ['en', 'Full stack developer']]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0e1116"/><circle cx="1050" cy="90" r="320" fill="#f2a65a" opacity=".12"/><text x="90" y="300" font-family="sans-serif" font-size="92" font-weight="700" fill="#ebe8e1">Raniery Fialho</text><text x="90" y="390" font-family="sans-serif" font-size="46" fill="#f2a65a">${line}</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`public/og/og-${lang}.png`);
}
