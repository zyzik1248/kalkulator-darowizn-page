import { test as base, expect } from "@playwright/test"
import { resolve } from "node:path"

export { expect }

export const test = base.extend({
  context: async ({ context }, use) => {
    const calculatorDir = process.env.CALCULATOR_DIR
    const widgetCdn = `https://cdn.jsdelivr.net/gh/KlubJagiellonski/kalkulator-darowizn@${process.env.TEST_WIDGET_REVISION}/web-component/`
    await context.route("**/web-component/**", route => {
      const url = new URL(route.request().url())
      const asset = url.pathname.split("/web-component/")[1]
      if (!calculatorDir) {
        if (url.href.startsWith(widgetCdn)) return route.continue()
        return route.fulfill({ status: 302, headers: { location: widgetCdn + asset } })
      }

      if (!/^(donation-calculator\.(iife\.js|css)|fonts\/[\w./-]+)$/.test(asset) || asset.includes("..")) {
        return route.abort()
      }
      return route.fulfill({
        path: resolve(calculatorDir, "dist/editor-widget", asset),
        headers: { "Access-Control-Allow-Origin": "*" },
      })
    })
    await use(context)
  },
})
