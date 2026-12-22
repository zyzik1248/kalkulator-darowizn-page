/// <reference lib="dom" />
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

test("editor bar follows the foundation name and links to the main page", async ({ page }) => {
  const name = page.getByLabel("Nazwa fundacji", { exact: true })
  const back = page.getByRole("link", { name: "Powrót", exact: true })
  const placeholder = page.getByText("Nazwa Twojej fundacji", { exact: true })
  await expect(name).toHaveValue("")
  await expect(placeholder).toBeVisible()
  await name.fill("Fundacja Testowa")
  const barName = page.getByTitle("Fundacja Testowa", { exact: true })
  await expect(barName).toHaveText("Fundacja Testowa")
  await name.blur()
  await name.fill("   ")
  await expect(placeholder).toBeVisible()
  await page.getByRole("button", { name: "Cofnij", exact: true }).click()
  await expect(barName).toBeVisible()
  await page.reload()
  await expect(barName).toBeVisible()
  await back.click()
  await expect(page).toHaveURL("/")
})

test("save status stays still during quick edits and labels slower saves", async ({ page }) => {
  const name = page.getByLabel("Nazwa fundacji", { exact: true })
  const status = page.getByRole("status", { name: "Zapis szkicu" })
  const saved = "Wszystkie zmiany zapisane"
  await expect(status).toHaveText(saved)
  const labelPosition = () => status.locator("span").last().evaluate(label => {
    const rect = label.getBoundingClientRect()
    return { x: rect.x + window.scrollX, y: rect.y + window.scrollY }
  })
  const checkPosition = await labelPosition()

  // Control the completion notification while leaving the actual IndexedDB write intact.
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put = function (...args) {
      const tx = this.transaction
      const complete = tx.oncomplete
      tx.oncomplete = event => {
        window.addEventListener("confirm-test-save", () => complete?.call(tx, event), { once: true })
        document.documentElement.dataset.writeComplete = "true"
      }
      return put.apply(this, args)
    }
  })
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 1000))
  await name.fill("Fundacja")
  await expect(page.locator("html")).toHaveAttribute("data-write-complete", "true")
  await page.clock.runFor(100)
  await expect(status).toHaveText(saved)
  await page.evaluate(() => {
    window.dispatchEvent(new Event("confirm-test-save"))
    delete document.documentElement.dataset.writeComplete
  })
  await page.clock.runFor(400)
  await expect(status).toHaveText(saved)

  await name.fill("Fundacja Testowa")
  await expect(page.locator("html")).toHaveAttribute("data-write-complete", "true")
  await page.clock.runFor(350)
  await expect(status).toHaveText("Zapisywanie…")
  expect(await labelPosition()).toEqual(checkPosition)
  await page.evaluate(() => window.dispatchEvent(new Event("confirm-test-save")))
  await expect(status).toHaveText(saved)
})

test("undo saves the restored draft before confirming the change", async ({ page }) => {
  const name = page.getByLabel("Nazwa fundacji", { exact: true })
  const status = page.getByRole("status", { name: "Zapis szkicu" })
  const saved = "Wszystkie zmiany zapisane"

  await name.fill("Fundacja Pierwsza")
  await expect(status).toHaveText(saved)
  await page.reload()
  await expect(name).toHaveValue("Fundacja Pierwsza")

  await name.fill("Fundacja Druga")
  await expect(status).toHaveText(saved)
  await page.getByRole("button", { name: "Cofnij", exact: true }).click()
  await expect(name).toHaveValue("Fundacja Pierwsza")
  await expect(status).toHaveText(saved)
  await page.reload()
  await expect(name).toHaveValue("Fundacja Pierwsza")
  await expect(status).toHaveText(saved)
})

test("step selector follows widget navigation, skipped steps and temporary answers", async ({ page }) => {
  const { widget, modal, tab, trigger, jump } = editor(page)
  const status = page.locator("footer").filter({ has: trigger }).getByRole("status")
  await tab("Kwoty")
  await expect(trigger).toHaveText("Krok 4 - kwota darowizny")
  await expect(widget.getByRole("button", { name: "500 zł", exact: true })).toBeVisible()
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
  await page.getByRole("radio", { name: "Telefon", exact: true }).check()
  await page.getByRole("button", { name: "Cofnij", exact: true }).click()
  await expect(panel.getByRole("radio", { name: /Pasek boczny/ })).toBeChecked()
  await expect(widget).toHaveCSS("--dc-card-radius", "42px")
  await expect(page.getByRole("radio", { name: "Telefon", exact: true })).toBeChecked()
  await page.getByRole("button", { name: "Ponów", exact: true }).click()
  await expect(widget).toHaveCSS("--dc-card-radius", "28px")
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
  const { panel, widget } = editor(page)
  await panel.getByRole("tab", { name: "Wygląd" }).press("End")
  await expect(panel.getByRole("tab", { name: "Kwoty" })).toBeFocused()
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
  await expectCompany(page)
  // Reload immediately after the last edit to exercise the save during navigation.
  await panel.getByRole("radio", { name: "Kwota startowa: 200 zł" }).check()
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

test("undo and redo update the palette and save the visible colors", async ({ page }) => {
  const { widget } = editor(page)
  const button = (name: string) => page.getByRole("button", { name, exact: true })
  const undo = button("Cofnij")
  const redo = button("Ponów")
  const forest = button("Las")
  await expect(undo).toBeDisabled()
  await expect(redo).toBeDisabled()
  await fillCompany(page)
  await forest.click()
  await forest.click()
  await undo.click()
  await expect(undo).toBeDisabled()
  await expect(button("Klasyka")).toHaveAttribute("aria-pressed", "true")
  await redo.click()
  await expect(widget).toHaveCSS("--dc-color-accent", /#1b6b3d/i)
  await expect(redo).toBeDisabled()
  await undo.click()
  await button("Grafit").click()
  await expect(redo).toBeDisabled()
  await expectCompany(page)
  await undo.click()
  await redo.click()
  await page.reload()
  await expect(button("Grafit")).toHaveAttribute("aria-pressed", "true")
  await expect(undo).toBeDisabled()
  await expect(redo).toBeDisabled()
})

test("one undo restores the entire text edit, including after an invalid final input", async ({ page }) => {
  const { panel, tab, widget } = editor(page)
  const undo = page.getByRole("button", { name: "Cofnij", exact: true })
  const redo = page.getByRole("button", { name: "Ponów", exact: true })
  await tab("Teksty")
  const title = panel.getByRole("textbox", { name: "Tytuł", exact: true })
  const original = await title.inputValue()
  await title.fill("")
  await title.pressSequentially("Nowy tytuł")
  await expect(widget.getByRole("heading", { name: "Nowy tytuł" })).toBeVisible()
  await title.fill("")
  await expect(title).toHaveAttribute("aria-invalid", "true")
  await undo.click()
  await expect(title).toHaveValue(original)
  await expect(undo).toBeDisabled()
  await redo.click()
  await expect(title).toHaveValue("Nowy tytuł")
  await title.press("End")
  await title.pressSequentially(" fundacji")
  await undo.click()
  await expect(title).toHaveValue("Nowy tytuł")
})

test("undoing a donation amount edit restores its value and order", async ({ page }) => {
  const { panel, tab } = editor(page)
  await tab("Kwoty")
  const first = panel.getByRole("textbox", { name: "Kwota 1 w złotych", exact: true })
  await first.fill("")
  await first.pressSequentially("750")
  await first.press("Enter")
  await expect(first).toHaveValue("500")
  await page.getByRole("button", { name: "Cofnij", exact: true }).click()
  await expect(first).toHaveValue("200")
  await expect(page.getByRole("button", { name: "Cofnij", exact: true })).toBeDisabled()
})

test("undo and redo palette and title changes in phone preview, then reload", async ({ page }) => {
  const { widget, panel, tab } = editor(page)
  const button = (name: string) => page.getByRole("button", { name, exact: true })
  const phone = page.getByRole("radio", { name: "Telefon", exact: true })
  const title = panel.getByRole("textbox", { name: "Tytuł", exact: true })
  const accents = { Klasyka: /#c62d1f/i, Las: /#1b6b3d/i }

  async function expectPhonePreview(palette: keyof typeof accents, heading: string) {
    await expect(phone).toBeChecked()
    await expect(button(palette)).toHaveAttribute("aria-pressed", "true")
    await expect(widget).toHaveCSS("--dc-color-accent", accents[palette])
    await expect(title).toHaveValue(heading)
    await expect(widget.getByRole("heading", { name: heading, exact: true })).toBeVisible()
  }

  await button("Las").click()
  await tab("Teksty")
  const original = await title.inputValue()
  const edited = "Wesprzyj schronisko"
  await title.fill("")
  await title.pressSequentially(edited)
  await phone.check()
  await expectPhonePreview("Las", edited)

  await button("Cofnij").click()
  await expectPhonePreview("Las", original)
  await button("Cofnij").click()
  await expectPhonePreview("Klasyka", original)
  await expect(button("Cofnij")).toBeDisabled()

  await button("Ponów").click()
  await expectPhonePreview("Las", original)
  await button("Ponów").click()
  await expectPhonePreview("Las", edited)
  await expect(button("Ponów")).toBeDisabled()

  await page.reload()
  await tab("Teksty")
  await expectPhonePreview("Las", edited)
  await expect(button("Cofnij")).toBeDisabled()
  await expect(button("Ponów")).toBeDisabled()
})

test("copies the complete embed from the collapsed dialog to a standalone page", async ({ page, context }) => {
  const { panel, tab } = editor(page)
  const name = 'Fundacja "Razem" & My'
  await page.getByLabel("Nazwa fundacji", { exact: true }).fill(name)
  await page.getByRole("button", { name: "Las", exact: true }).click()
  await tab("Teksty")
  await panel.getByLabel("Tytuł", { exact: true }).fill("Pomagamy <razem>")
  await tab("Wygląd")
  await panel.getByRole("radio", { name: /Pasek boczny/ }).check()
  await tab("Kwoty")
  await panel.getByRole("radio", { name: "Kwota startowa: 200 zł" }).check()

  const open = page.getByRole("button", { name: "Pobierz kod osadzenia" })
  await open.click()
  const modal = page.getByRole("dialog", { name: "Dodaj kalkulator do swojej strony" })
  const excerpt = modal.locator("pre")
  await expect(excerpt).toHaveText(/^<donation-calculator/)
  await expect(excerpt).toHaveCSS("overflow", "clip")
  expect(await excerpt.evaluate(el => Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)))).toBe(7)
  const field = modal.getByRole("textbox", { name: "Kod HTML" })
  await modal.getByRole("button", { name: "Pokaż cały kod" }).click()
  const full = await field.inputValue()
  expect(full).toContain("</script>")
  expect(await field.evaluate(el => el.scrollWidth <= el.clientWidth && el.scrollHeight > el.clientHeight)).toBe(true)
  await modal.getByRole("button", { name: "Zwiń kod" }).click()
  await expect(excerpt).toBeVisible()

  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(page.url()).origin })
  await modal.getByRole("button", { name: "Kopiuj kod" }).click()
  await expect(modal.getByRole("status")).toHaveText("Skopiowano kod.")
  const snippet = await page.evaluate(() => navigator.clipboard.readText())
  expect(snippet).toBe(full)
  await page.keyboard.press("Escape")
  await expect(open).toBeFocused()

  const host = await context.newPage()
  await host.route("https://fundacja.test/", route => route.fulfill({
    contentType: "text/html", body: `<!doctype html><html lang="pl"><meta charset="utf-8"><body>${snippet}</body></html>`,
  }))
  await host.goto("https://fundacja.test/")
  const widget = host.locator("donation-calculator")
  await expect(widget.getByText(name, { exact: true })).toBeVisible()
  await expect(widget.getByRole("heading", { name: "Pomagamy <razem>" })).toBeVisible()
  await expect(widget).toHaveCSS("width", "320px")
  await expect(widget).toHaveCSS("--dc-color-accent", /#1b6b3d/i)
  expect(JSON.parse((await widget.getAttribute("data-amounts"))!).once.selected).toBe(200)
  await widget.getByRole("button", { name: /Firma/ }).click()
  await widget.getByRole("button", { name: /Dalej: stawka CIT/i }).click()
  await expect(widget.getByRole("button", { name: /CIT 9%/ })).toBeVisible()
})

test("selects the full embed for manual copying when clipboard access fails", async ({ page }) => {
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined })
  })
  await page.getByRole("button", { name: "Pobierz kod osadzenia" }).click()
  const modal = page.getByRole("dialog", { name: "Dodaj kalkulator do swojej strony" })
  await modal.getByRole("button", { name: "Kopiuj kod" }).click()
  await expect(modal.getByRole("status")).toContainText("Skopiuj zaznaczony kod")
  const field = modal.getByRole("textbox", { name: "Kod HTML" })
  await expect(field).toBeFocused()
  expect(await field.evaluate((input: HTMLTextAreaElement) =>
    input.selectionStart === 0 && input.selectionEnd === input.value.length && input.value.endsWith("</script>"),
  )).toBe(true)
})

test("numeric fields trim on blur and share normalized preview and embed values", async ({ page }) => {
  const { panel, widget, tab } = editor(page)
  await panel.getByRole("radio", { name: /Własna szerokość/ }).check()
  const width = panel.getByRole("spinbutton", { name: "Szerokość kalkulatora" })
  await width.fill(" 713 ")
  await expect(width).toHaveValue(" 713 ")
  await expect(width).toHaveAttribute("aria-invalid", "false")
  await expect(page.getByText("Kalkulator · 713 px")).toBeVisible()
  await width.blur()
  await expect(width).toHaveValue("713")

  await tab("Kwoty")
  const amount = panel.getByRole("textbox", { name: "Kwota 1 w złotych", exact: true })
  await amount.fill(" 500 ")
  await expect(panel.getByText("Ta kwota jest już na liście.")).toBeVisible()
  await amount.fill(" 2 50 ")
  await amount.blur()
  await expect(amount).toHaveValue("2 50")
  await expect(amount).toHaveAttribute("aria-invalid", "true")
  await amount.fill(" 250 ")
  await expect(amount).toHaveValue(" 250 ")
  await expect(widget.getByRole("button", { name: "250 zł", exact: true })).toBeVisible()
  await amount.blur()
  await expect(amount).toHaveValue("250")
  const minimum = panel.getByRole("textbox", { name: "Najmniejsza własna kwota" })
  await minimum.fill("   ")
  await minimum.blur()
  await expect(minimum).toHaveValue("")
  await expect(minimum).toHaveAttribute("aria-invalid", "true")
  await minimum.fill(" 17 ")
  await expect(minimum).toHaveValue(" 17 ")
  await expect(minimum).toHaveAttribute("aria-invalid", "false")
  const previewAmounts = await widget.getAttribute("data-amounts")
  expect(JSON.parse(previewAmounts!).once.custom.minimum).toBe(17)
  await minimum.blur()
  await expect(minimum).toHaveValue("17")

  await page.getByRole("button", { name: "Pobierz kod osadzenia" }).click()
  await page.getByRole("button", { name: "Pokaż cały kod" }).click()
  const embedded = await page.getByRole("textbox", { name: "Kod HTML" }).evaluate((field: HTMLTextAreaElement) => {
    const doc = new DOMParser().parseFromString(field.value, "text/html")
    const widget = doc.querySelector<HTMLElement>("donation-calculator")!
    return { amounts: widget.getAttribute("data-amounts"), width: widget.style.maxWidth }
  })
  expect(embedded).toEqual({ amounts: previewAmounts, width: "713px" })
})

test("previews pasted settings before replacing the draft and restores the width choice", async ({ page }) => {
  const name = page.getByLabel("Nazwa fundacji", { exact: true })
  const { panel, widget, tab } = editor(page)
  const importButton = page.getByRole("button", { name: "Wczytaj z kodu" })
  const modal = page.getByRole("dialog", { name: "Wczytaj kalkulator z kodu osadzenia" })
  const confirm = modal.getByRole("button", { name: "Wczytaj do edytora" })
  await name.fill("Fundacja A & B")
  await page.getByRole("button", { name: "Las", exact: true }).click()
  await tab("Teksty")
  await panel.getByLabel("Tytuł", { exact: true }).fill("Pomagamy <razem>")
  await tab("Kwoty")
  await panel.getByRole("radio", { name: "Kwota startowa: 200 zł" }).check()
  await tab("Wygląd")
  await panel.getByRole("radio", { name: /Kolumna treści/ }).check()
  async function exportCode() {
    await page.getByRole("button", { name: "Pobierz kod osadzenia" }).click()
    await page.getByRole("button", { name: "Pokaż cały kod" }).click()
    const snippet = await page.getByRole("textbox", { name: "Kod HTML" }).inputValue()
    await page.keyboard.press("Escape")
    return snippet
  }
  const code = await exportCode()
  await panel.getByRole("radio", { name: /Własna szerokość/ }).check()
  const customCode = await exportCode()
  await page.getByRole("button", { name: "Klasyka", exact: true }).click()
  await name.fill("Bieżący szkic")
  await panel.getByRole("radio", { name: /Pasek boczny/ }).check()
  await importButton.click()
  await expect(confirm).toBeDisabled()
  await modal.getByLabel("Kod osadzenia").fill(code)
  await expect(modal.getByText("Fundacja A & B")).toBeVisible()
  await expect(modal.getByText(/Kolumna treści · 640 px/)).toBeVisible()
  await expect(name).toHaveValue("Bieżący szkic")
  await modal.getByRole("button", { name: "Anuluj" }).click()
  await expect(panel.getByRole("radio", { name: /Pasek boczny/ })).toBeChecked()

  for (const [snippet, choice] of [
    [code, "Kolumna treści"],
    [customCode, "Własna szerokość"],
    [code.replace(/\sdata-editor-[\w-]+="[^"]*"/g, ""), "Własna szerokość"],
  ]) {
    await importButton.click()
    await modal.getByLabel("Kod osadzenia").fill("Niekompletny kod")
    await expect(confirm).toBeDisabled()
    await modal.getByLabel("Kod osadzenia").fill(snippet)
    await confirm.click()
    await expect(panel.getByRole("radio", { name: new RegExp(choice) })).toBeChecked()
    await expect(widget).toHaveCSS("--dc-color-accent", /#1b6b3d/i)
    await expect(widget).toHaveAttribute("data-header-title", "Pomagamy <razem>")
    expect(JSON.parse((await widget.getAttribute("data-amounts"))!).once.selected).toBe(200)
    await expect(widget).toHaveAttribute("data-foundation-name", "Fundacja A & B")
    await expect(page.getByText("Kalkulator · 640 px")).toBeVisible()
  }
  await page.reload()
  await expect(name).toHaveValue("Fundacja A & B")
  await expect(panel.getByRole("radio", { name: /Własna szerokość/ })).toBeChecked()
})
