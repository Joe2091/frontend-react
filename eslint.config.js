import eslint from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  // src/shared/ui is left as shadcn/ui writes it, so it can be compared and updated.
  globalIgnores(['dist', 'coverage', 'src/api/schema.d.ts', 'src/shared/ui']),
  eslint.configs.recommended,
  tseslint.configs.strictTypeChecked,
  reactHooks.configs.flat.recommended,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true },
      ],
    },
  },
  // This file is the only plain JavaScript, so it has no types to check.
  { files: ['**/*.js'], extends: [tseslint.configs.disableTypeChecked] },
  {
    // Keeps parts swappable: only a feature's *.api.ts file may talk to the backend.
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/api/**', 'src/features/*/*.api.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['openapi-fetch', '**/api/client.ts', '**/api/schema.d.ts'],
              message: "Call the backend from the feature's *.api.ts file.",
            },
          ],
        },
      ],
    },
  },
  prettier,
);
