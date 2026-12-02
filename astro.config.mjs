import path from 'node:path';
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import partytown from '@astrojs/partytown';
import stylex from '@stylexjs/unplugin';

const site = process.env.SITE_URL ?? 'https://example.com';

export default defineConfig({
  site,
  output: 'server',
  adapter: cloudflare(),
  integrations: [
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ],
  vite: {
    plugins: [
      stylex.vite({
        useCSSLayers: { before: ['reset'] },
        devPersistToDisk: true,
        aliases: {
          '@/*': [path.resolve(import.meta.dirname, 'src/*')],
        },
        unstable_moduleResolution: {
          type: 'commonJS',
          rootDir: import.meta.dirname,
        },
      }),
    ],
  },
});
