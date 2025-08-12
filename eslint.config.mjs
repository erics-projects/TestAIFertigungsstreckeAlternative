import { defineConfig, globalIgnores } from 'eslint/config';
import { nextConfig } from 'eslint-plugin-oev';

export default defineConfig([
   globalIgnores([
    '**/node_modules',
    '**/.next',
    'pnpm-lock.yaml',
  ]),
  nextConfig,
]);