// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
// Every page is built ahead of time (static). Only the /api routes, which set `prerender = false`,
// run as code on Cloudflare (December 9, 2026: accounts and favourites).
export default defineConfig({
  site: 'https://fto.earth',
  output: 'static',
  // Images are still made at build time, as before; no Cloudflare Images or session store needed.
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
  vite: {
    plugins: [tailwindcss()]
  }
});
