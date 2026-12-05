// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync, renameSync, rmdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// Cloudflare Pages serves the nearest 404.html for a missing path, so
// /ar/anything-missing should get dist/ar/404.html. Astro only writes the
// root 404 page as a file; src/pages/ar/404.astro becomes ar/404/index.html,
// so move it into place after the build.
const arabic404 = {
  name: 'arabic-404',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': ({ dir }) => {
      const built = fileURLToPath(new URL('ar/404/index.html', dir));
      if (!existsSync(built)) return;
      renameSync(built, fileURLToPath(new URL('ar/404.html', dir)));
      rmdirSync(fileURLToPath(new URL('ar/404/', dir)));
    },
  },
};

// https://astro.build/config
export default defineConfig({
  integrations: [react(), arabic404],

  vite: {
    plugins: [tailwindcss()]
  }
});
