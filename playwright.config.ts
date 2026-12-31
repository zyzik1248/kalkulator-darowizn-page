import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:4189"

export default defineConfig({
  globalSetup: "./tests/widgetRevision.ts",
  testDir: "./tests",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    viewport: { width: 1600, height: 1000 },
    reducedMotion: "reduce",
    actionTimeout: 6000,
  },
  webServer: {
    command: [
      process.env.CALCULATOR_DIR && 'npm --prefix "$CALCULATOR_DIR" run build:web-component -- --outDir dist/editor-widget',
      "npm run build -- --outDir dist/editor-e2e",
      "npm run preview -- --outDir dist/editor-e2e --host 127.0.0.1 --port 4189 --strictPort",
    ].filter(Boolean).join(" && "),
    url: baseURL,
  },
})
