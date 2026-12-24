import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://chhsiao90.github.io',
  base: '/sts-guide',
  trailingSlash: 'always',
  integrations: [mdx()],
});
