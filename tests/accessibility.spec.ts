import { expect, test } from "@playwright/test"

for (const width of [390, 1440]) {
  test(`calculator headings and page landmarks at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/")
    const widget = page.locator("donation-calculator")
    const headings = widget.getByRole("heading")
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
    await expect(widget.getByRole("heading", { level: 2 })).toHaveText("Ile naprawdę kosztuje Cię darowizna?")
    await expect(widget.getByRole("heading", { level: 3 })).toHaveCount(1)
    await expect(headings).toHaveCount(2)
    const banner = page.getByRole("region", { name: "Dobra pomoc zaczyna się od Ciebie." })
    await expect(banner.getByRole("link", { name: /Oblicz swoją ulgę/ })).toHaveCount(1)
    await expect(page.getByRole("contentinfo")).toHaveCount(1)

    await widget.getByRole("button", { name: /Osoba Prywatna/i }).click()
    await widget.getByRole("button", { name: /Dalej:/ }).click()
    await widget.getByRole("button", { name: /^ryczałt$/i }).click()
    await expect(widget.getByRole("heading", { level: 4 })).toHaveText("Twoja stawka ryczałtu")
    await expect(headings).toHaveCount(3)
    const session = await page.context().newCDPSession(page)
    const { nodes } = await session.send("Accessibility.getFullAXTree")
    const exposed = nodes.filter(node => !node.ignored)
    const outline = exposed.filter(node => node.role?.value === "heading").map(node => ({
      name: node.name?.value,
      level: node.properties?.find(property => property.name === "level")?.value.value,
    }))
    expect(outline).toEqual(expect.arrayContaining([
      { level: 1, name: "Pomagaj więcej. Sprawdź, ile naprawdę kosztuje darowizna." },
      { level: 2, name: "Ile naprawdę kosztuje Cię darowizna?" },
      { level: 3, name: "Forma rozliczenia PIT" },
      { level: 4, name: "Twoja stawka ryczałtu" },
    ]))
    expect(exposed.some(node => node.role?.value === "region" && node.name?.value === "Dobra pomoc zaczyna się od Ciebie.")).toBe(true)
    expect(exposed.filter(node => node.role?.value === "contentinfo")).toHaveLength(1)
  })
}
