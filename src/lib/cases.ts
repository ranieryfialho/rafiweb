export interface CaseStudy {
  slug: string;
  order: number;
  size: 'large' | 'compact';
  title: string;
  tagline: string;
  category: string;
  period: string;
  role: string;
  metrics: Array<{ label: string; value: string }>;
  summary: string;
  challenge: string;
  solution: string;
  /** Frases curtas do cartão na ilha. */
  highlights: string[];
  features: Array<{ title: string; text: string }>;
  architectureHighlights: string[];
  stack: string[];
  coverImage: string;
  gallery: string[];
  /** Só para projetos que se instalam por comando no terminal. */
  install?: { intro: string; commands: Array<{ label: string; command: string }>; note: string };
  liveUrl: string | null;
  githubRepo: string | null;
  isPrivateRepo: boolean;
}

export const PENDING = 'PENDENTE';
const REQUIRED = ['title', 'tagline', 'role', 'summary', 'challenge', 'solution', 'highlights', 'features', 'stack', 'coverImage', 'metrics', 'isPrivateRepo'] as const;

/** Campos obrigatórios ausentes, vazios ou ainda marcados como pendentes. */
export function missingFields(data: Record<string, unknown>): string[] {
  return REQUIRED.filter((field) => {
    const value = data[field];
    if (value === undefined || value === null || value === '') return true;
    if (Array.isArray(value) && value.length === 0) return true;
    return JSON.stringify(value).includes(PENDING);
  });
}

export function codeUrl(item: Pick<CaseStudy, 'isPrivateRepo' | 'githubRepo'>): string | null {
  return !item.isPrivateRepo && item.githubRepo ? `https://github.com/${item.githubRepo}` : null;
}
