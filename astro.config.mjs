import { defineConfig } from 'astro/config';

// compressHTML and cssMinify are off so spacing and styles match the original exactly.
export default defineConfig({
  compressHTML: false,
  vite: { build: { cssMinify: false } },
});
