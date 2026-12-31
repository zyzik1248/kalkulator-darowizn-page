import { devices, expect, test } from "@playwright/test"

test.use({ ...devices["iPhone 13"], defaultBrowserType: "chromium" })

test("shows the phone notice and copies the editor link in either orientation", async ({ page, context }) => {
  await page.route("**/web-component/**", route => route.abort())
  await page.goto("/edytor")
  const heading = page.getByRole("heading", { name: "Otwórz edytor na komputerze" })
  await expect(heading).toBeVisible()
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(heading).toBeVisible()
  await expect(page.getByRole("button", { name: "Pobierz kod osadzenia" })).toHaveCount(0)
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(page.url()).origin })
  await page.getByRole("button", { name: "Kopiuj link do edytora" }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url())
  await page.getByRole("link", { name: "Powrót" }).click()
  await expect(page).toHaveURL("/")
})
