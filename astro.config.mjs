// @ts-check
import { defineConfig } from 'astro/config';

// On GitHub Actions, `site` and `base` come from actions/configure-pages
// (e.g. https://<user>.github.io and /<repo>). Locally both are unset → served at /.
export default defineConfig({
  site: process.env.SITE_ORIGIN || undefined,
  base: process.env.SITE_BASE || undefined,
});
