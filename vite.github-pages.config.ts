import { defineConfig, mergeConfig } from 'vite';
import { sharedConfig } from './vite.shared.ts';

export default defineConfig(
  mergeConfig(sharedConfig, {
    server: {
      host: true,
    },
    base: "/kalkulator-darowizn-page/",
  }),
);