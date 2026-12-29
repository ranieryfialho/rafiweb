import type { Override } from '../lib/github/index.ts';

// Repositórios que já têm página de case não se repetem na lista.
export const overrides: Record<string, Override> = {
  'ai-notch': { hidden: true },
  blueprint: { hidden: true },
  'open-bitdo': { hidden: true },
  'open-turzx': { hidden: true },
  'sol-planet': { hidden: true },
  '.github': { hidden: true },
  ranieryfialho: { hidden: true },
  app: { hidden: true },
};
