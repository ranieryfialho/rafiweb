import type { CaseStudy } from '../lib/cases';
import type { Lang } from '../i18n/ui';

const files = import.meta.glob<CaseStudy>('../content/cases/*/*.json', { eager: true, import: 'default' });

/** Os primeiros projetos têm parada própria na ilha; os demais dividem a oficina. */
export const ISLAND_STOPS = 7;

export function getCases(lang: Lang): CaseStudy[] {
  return Object.entries(files)
    .filter(([path]) => path.includes(`/cases/${lang}/`))
    .map(([, data]) => data)
    .sort((a, b) => a.order - b.order);
}
