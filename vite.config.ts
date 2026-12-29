import { defineConfig, loadEnv, mergeConfig } from 'vite';
import { sharedConfig } from './vite.shared.ts';
import sitemapPlugin from 'vite-plugin-sitemap';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return mergeConfig(sharedConfig, {
    plugins: [
      sitemapPlugin({
        hostname: env.VITE_SITE_URL || 'http://localhost:5174',
        dynamicRoutes: [
          '/',
          '/regulamin-2026',
          '/edytor'
        ],
      }),
    ],
    server: {
      host: true,
    },
  });
});