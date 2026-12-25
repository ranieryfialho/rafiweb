import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['dist', '.test-dist', '.astro', '.claude', '.agents', '.spec', 'docs']),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['test/**/*.js'],
    languageOptions: { globals: { console: 'readonly', Response: 'readonly', URL: 'readonly' } },
  },
]);
