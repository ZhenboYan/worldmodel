import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ZhenboYan.github.io',
  base: '/worldmodel',
  integrations: [sitemap()],
});
