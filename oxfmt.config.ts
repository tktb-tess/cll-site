import { defineConfig } from 'oxfmt';

export default defineConfig({
  ignorePatterns: ['pnpm-lock.yaml'],
  singleQuote: true,
  useTabs: false,
  tabWidth: 2,
  sortPackageJson: true,
  astro: true,
});
