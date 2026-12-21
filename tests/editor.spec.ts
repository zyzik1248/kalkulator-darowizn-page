import { expect, test, type Page } from "@playwright/test"
import { resolve } from "node:path"

const calculatorDir = process.env.CALCULATOR_DIR
const widgetCdn = "https://cdn.jsdelivr.net/gh/KlubJagiellonski/kalkulator-darowizn@main/web-component/"

function editor(page: Page) {
  const widget = page.locator("donation-calculator")
  const panel = page.getByRole("complementary", { name: "Ustawienia kalkulatora" })
  const trigger = page.getByRole("button", { name: /^Krok [1-4] - / })
  const modal = page.getByRole("dialog", { name: "Sprawdź każdy krok" })
  const tab = (name: string) => panel.getByRole("tab", { name }).click()
  const jump = async (step: number) => {
    await trigger.click()
    await modal.getByRole("button", { name: new RegExp(`^${step} ·`) }).click()
    await expect(widget.getByText(`KROK ${step} Z 4`, { exact: true })).toBeVisible()
  }
  return { widget, panel, trigger, modal, tab, jump }
}

test.beforeEach(async ({ page }) => {
  await page.route("**/web-component/**", route => {
    const url = new URL(route.request().url())
    const asset = url.pathname.split("/web-component/")[1]
    if (!calculatorDir) {
      // Local development may point index.html at a widget running on localhost.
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
  await page.goto("/edytor")
  const { widget, trigger } = editor(page)
  await expect(widget.getByRole("button", { name: /Firma/ })).toBeVisible()
  await expect(trigger).toHaveText("Krok 1 - kto przekazuje")
})

test("step selector follows widget navigation, skipped steps and temporary answers", async ({ page }) => {
  const { widget, modal, tab, trigger, jump } = editor(page)
  const status = page.locator("footer").filter({ has: trigger }).getByRole("status")
  await tab("Kwoty")
  await expect(trigger).toHaveText("Krok 1 - kto przekazuje")
  await jump(4)
  await expect(status).toHaveText("Przykładowe dane · krok 4 z 4")
  await jump(1)
  await widget.getByRole("button", { name: /Osoba prywatna/i }).click()
  await widget.getByTestId("step-2").click()
  await expect(trigger).toHaveText("Krok 2 - forma rozliczenia")
  await widget.getByRole("button", { name: /liniowy 19%/ }).click()
  await trigger.click()
  await expect(modal.getByRole("button", { name: /Dochód/ })).toBeDisabled()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await jump(4)
  await expect(status).toHaveText("Krok 4 z 4")
  await widget.getByRole("button", { name: /Wstecz/ }).click()
  await expect(trigger).toHaveText("Krok 2 - forma rozliczenia")
  await widget.getByRole("button", { name: /skala/i }).click()
  await jump(3)
  await expect(widget.getByPlaceholder("np. 96 000")).toHaveValue("")
})

async function fillCompany(page: Page) {
  const { widget } = editor(page)
  await widget.getByRole("button", { name: /Firma/ }).click()
  await widget.getByRole("button", { name: /Dalej: stawka CIT/i }).click()
  await widget.getByRole("button", { name: /CIT 9%/ }).click()
  await widget.getByTestId("step-3").click()
  await widget.getByLabel("Roczny dochód firmy").fill("96000")
  await widget.getByTestId("step-4").click()
  await widget.getByLabel("Kwota darowizny w złotych").fill("700")
  await expectCompany(page)
}

async function expectCompany(page: Page) {
  const { widget, trigger } = editor(page)
  await expect(trigger).toHaveText("Krok 4 - kwota darowizny")
  await expect(widget.getByLabel("Kwota darowizny w złotych")).toHaveValue("700")
  await expect(widget.locator(".result-card.active h2")).toHaveText("637 zł")
  await expect(widget.getByLabel("Roczny dochód firmy")).toHaveValue("96 000")
}

test("theme, typography and heading update live without resetting answers", async ({ page }) => {
  const { widget, tab, panel } = editor(page)
  await fillCompany(page)
  const theme = page.getByRole("complementary", { name: "Motyw i typografia" })
  await theme.getByRole("button", { name: "Las", exact: true }).click()
  await expect(widget).toHaveCSS("--dc-color-accent", /#1b6b3d/i)
  await expectCompany(page)
  await theme.getByRole("button", { name: /Krój pisma/ }).click()
  await page.getByRole("dialog").getByRole("button", { name: /^Lato / }).click()
  await theme.getByRole("spinbutton", { name: "Tekst", exact: true }).fill("19")
  await theme.getByLabel("Nazwa fundacji").fill("Fundacja Testowa")
  await expect(widget).toHaveCSS("--dc-font-family", /Lato/)
  await expect(widget).toHaveCSS("--dc-text-size", "19px")
  await expect(widget.getByText("Fundacja Testowa")).toBeVisible()
  await expectCompany(page)
  await tab("Teksty")
  const title = panel.getByRole("textbox", { name: "Tytuł", exact: true })
  await title.fill("Pomóż zwierzętom")
  await panel.getByRole("textbox", { name: "Opis pod tytułem" }).fill("Wybierz kwotę wsparcia.")
  await expect(widget.getByRole("heading", { name: "Pomóż zwierzętom" })).toBeVisible()
  await expect(widget.getByText("Wybierz kwotę wsparcia.")).toBeVisible()
  await expectCompany(page)
})

test("changing width and restoring appearance preserves answers and header", async ({ page }) => {
  const { widget, tab, panel } = editor(page)
  await fillCompany(page)
  await tab("Teksty")
  await panel.getByRole("textbox", { name: "Tytuł", exact: true }).fill("Nowy tytuł")
  await tab("Wygląd")
  await panel.getByRole("radio", { name: /Pasek boczny/ }).check()
  await expect(page.getByText("Kalkulator · 320 px")).toBeVisible()
  await expectCompany(page)
  await panel.getByText("Karta kalkulatora", { exact: true }).click()
  await panel.getByRole("spinbutton", { name: "Narożniki" }).fill("42")
  await expect(widget).toHaveCSS("--dc-card-radius", "42px")
  await panel.getByRole("button", { name: "Przywróć domyślne" }).click()
  await page.getByRole("dialog").getByRole("button", { name: "Przywróć domyślne" }).click()
  await expect(widget).toHaveCSS("--dc-card-radius", "28px")
  await expect(panel.getByRole("radio", { name: /Pełna szerokość/ })).toBeChecked()
  await expect(widget.getByRole("heading", { name: "Nowy tytuł" })).toBeVisible()
  await expectCompany(page)
})

test("device, scale and viewport changes preserve the open editor and answers", async ({ page }) => {
  const { tab, panel, trigger, modal } = editor(page)
  await fillCompany(page)
  await tab("Kwoty")
  const scale = page.getByRole("combobox", { name: "Skala podglądu" })
  const device = (name: string) => page.getByRole("radio", { name, exact: true }).check()
  await scale.selectOption("50")
  await device("Telefon")
  await scale.selectOption("125")
  await expectCompany(page)
  await trigger.click()
  await page.setViewportSize({ width: 1024, height: 900 })
  await expect(page.getByRole("heading", { name: "Powiększ okno przeglądarki" })).toBeVisible()
  await expect(modal).toBeHidden()
  await page.setViewportSize({ width: 375, height: 700 })
  await expect(page.getByRole("heading", { name: /Otwórz edytor/ })).toBeVisible()
  await page.setViewportSize({ width: 1025, height: 900 })
  await expect(modal.getByRole("button", { name: /Kwota darowizny/ })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(panel.getByRole("tab", { selected: true })).toHaveText("Kwoty")
  await expect(scale).toHaveValue("125")
  await device("Komputer")
  await expect(scale).toHaveValue("50")
  await expectCompany(page)
})

test("valid presets update live while duplicates and unrelated edits preserve the selection", async ({ page }) => {
  const { panel, widget, tab, jump } = editor(page)
  await tab("Kwoty")
  await jump(4)
  const active = widget.locator(".price-btn.active")
  await panel.getByRole("radio", { name: "Kwota startowa: 200 zł" }).check()
  await expect(active).toHaveText("200 zł")
  await widget.getByRole("button", { name: "1000 zł", exact: true }).click()
  await panel.getByRole("button", { name: "+ Dodaj kwotę" }).click()
  const field = panel.getByLabel("Kwota 5 w złotych")
  await field.fill("500")
  await expect(panel.getByRole("alert")).toContainText("Ta kwota jest już na liście")
  await expect(widget.locator(".price-btn")).toHaveCount(4)
  await field.fill("300")
  await field.press("Enter")
  await expect(widget.locator(".price-btn")).toHaveText(["200 zł", "300 zł", "500 zł", "1000 zł", "2500 zł"])
  await expect(active).toHaveText("1000 zł")
  await panel.getByRole("button", { name: "Usuń kwotę: 300 zł" }).click()
  await expect(active).toHaveText("1000 zł")
  await panel.getByRole("button", { name: "Usuń kwotę: 1000 zł" }).click()
  await expect(active).toHaveText("200 zł")
})

test("frequency sync is bidirectional and each period keeps its own donation", async ({ page }) => {
  const { panel, widget, tab } = editor(page)
  await fillCompany(page)
  await tab("Kwoty")
  const period = (name: string) => panel.getByRole("radio", { name, exact: true })
  const amount = widget.getByLabel("Kwota darowizny w złotych")
  await widget.getByRole("button", { name: "Co miesiąc" }).click()
  await expect(period("Co miesiąc")).toBeChecked()
  await amount.fill("50,25")
  const minimum = panel.getByRole("textbox", { name: "Najmniejsza własna kwota" })
  await minimum.fill("60")
  await expect(widget.getByText("Minimalna kwota darowizny to 60 zł.")).toBeVisible()
  await minimum.fill("")
  await expect(amount).toHaveAttribute("aria-invalid", "true")
  await period("Jednorazowo").check()
  await expectCompany(page)
  await period("Co miesiąc").check()
  await expect(amount).toHaveValue("50.25")
  await minimum.fill("40")
  await expect(amount).toHaveAttribute("aria-invalid", "false")
  await panel.getByRole("switch", { name: /własna kwota/ }).click()
  await expect(amount).toHaveCount(0)
  await expect(widget.locator(".price-btn.active")).toHaveText("500 zł")
  await period("Jednorazowo").check()
  await expectCompany(page)
})

test("reload restores editor preferences but starts a fresh calculator session", async ({ page }) => {
  const { panel, widget, tab, trigger, jump } = editor(page)
  await fillCompany(page)
  await tab("Teksty")
  await panel.getByLabel("Tytuł", { exact: true }).fill("Zapisany nagłówek")
  await tab("Kwoty")
  await panel.getByRole("radio", { name: "Kwota startowa: 200 zł" }).check()
  await expectCompany(page)
  // Wait until the settings are saved in IndexedDB before reloading the page.
  const savedDraft = { key: "current", value: { amounts: { once: { selectedId: 200 } } } }
  await expect.poll(() => page.context().storageState({ indexedDB: true })).toMatchObject({
    origins: [{
      indexedDB: [{
        name: "donation-calculator-editor",
        stores: [{ name: "drafts", records: [savedDraft] }],
      }],
    }],
  })
  await page.reload()
  await expect(trigger).toHaveText("Krok 1 - kto przekazuje")
  await expect(widget.getByRole("heading", { name: "Zapisany nagłówek" })).toBeVisible()
  await expect(widget.getByTestId("step-2")).toBeDisabled()
  await jump(3)
  await expect(widget.getByPlaceholder("np. 96 000")).toHaveValue("")
  await jump(4)
  await expect(widget.locator(".price-btn.active")).toHaveText("200 zł")
  await expect(widget.getByLabel("Kwota darowizny w złotych")).toHaveValue("")
})
