import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.test.{js,ts,tsx}'],
    globalSetup: ['test/build-site.ts'],
    testTimeout: 30_000,
  },
});
