import { defineConfig } from 'astro/config';

export default defineConfig({
  redirects: { '/shots': '/space/' },
  devToolbar: { enabled: false },
});
