import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default defineConfig(
  { ignores: ['node_modules', 'drizzle', 'public'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
);
