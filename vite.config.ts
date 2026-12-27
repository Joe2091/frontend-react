import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';
import packageJson from './package.json' with { type: 'json' };

// The name people see comes from "displayName" in package.json, so it is only set there.
process.env.VITE_APP_NAME = packageJson.displayName;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, 'BACKEND_');

  return {
    plugins: [react(), tailwindcss()],
    resolve: { tsconfigPaths: true },
    server: {
      // The browser sees one address for both, as it will online. `preview` does the same.
      proxy: { '/api': env.BACKEND_URL ?? 'http://127.0.0.1:3000' },
    },
    test: {
      environment: 'jsdom',
      include: ['tests/**/*.test.{ts,tsx}'],
      setupFiles: ['tests/support/setup.ts'],
      coverage: {
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/main.tsx', 'src/**/*.d.ts'],
      },
    },
  };
});
