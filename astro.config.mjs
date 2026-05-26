// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import { defineConfig as defineViteConfig } from 'vite';

export default defineConfig({
  vite: defineViteConfig({
    define: {
      'self': 'globalThis',
    },
    plugins: [tailwindcss()],
  }),
});
