// Gera as imagens otimizadas. Rodar uma vez, quando as fontes mudarem.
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
// public/ilha e public/og são capturas da própria ilha 3D, não saem deste script.
