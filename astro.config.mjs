import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ad2.design',
  redirects: { '/shots': '/space/' },
  devToolbar: { enabled: false },
});
