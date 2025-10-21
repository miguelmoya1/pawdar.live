import { defineConfig } from 'vitest/config';

export default defineConfig({
  // plugins: [angular()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['vitest.setup.ts'],
    include: ['src/**/*.spec.ts'],
    reporters: ['default'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/**/*.spec.ts',
        'src/**/index.ts',
        'src/dataconnect-generated/**',
        'e2e/**',
      ],
    },
  },
  define: {
    'import.meta.vitest': false,
  },
});
