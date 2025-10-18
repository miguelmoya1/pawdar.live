import { defineConfig } from 'vitest/config';
// Lazy require to avoid type resolution issues if plugin types are missing
// eslint-disable-next-line @typescript-eslint/no-var-requires
const angular = require('@analogjs/vite-plugin-angular').default;

export default defineConfig({
  plugins: [angular()],
  optimizeDeps: {
    include: ['rxfire', 'firebase/app', 'firebase/auth', 'firebase/firestore', 'firebase/storage'],
  },
  ssr: {
    noExternal: ['rxfire', 'firebase'],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: false,
    exclude: ['**/node_modules/**', '**/dist/**', '**/e2e/**', '**/.angular/**'],
    server: {
      deps: {
        inline: ['rxfire', /firebase/],
      },
    },
    poolOptions: {
      forks: { singleFork: true },
    },
  },
});
