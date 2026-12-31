import { expect, test, type Page } from "@playwright/test"

const pause = "توقف حرکت نمونه‌کارها"
const play = "پخش حرکت نمونه‌کارها"

test("opens the portfolio by keyboard and restores focus on Escape", async ({
  page,
}) => {
  await page.goto("/")
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "طراحی وب‌سایت",
    }),
  ).toBeVisible()
  const trigger = page.getByRole("button", { name: "مشاهده نمونه‌کارها" })
  await trigger.press("Enter")
  const dialog = page.getByRole("dialog")
  const siteImage = dialog.getByRole("img", { name: "ویدانس", exact: true })
  await expect(siteImage).toBeVisible()
  await expect(siteImage).toHaveJSProperty("naturalWidth", 1000)
  await expect(siteImage).toHaveJSProperty("naturalHeight", 3755)
  const panelButton = dialog.getByRole("button", { name: "پنل کاربری" })
  await panelButton.press("Enter")
  await expect(panelButton).toHaveAttribute("aria-pressed", "true")
  const panelImage = dialog.getByRole("img", { name: "پنل کاربری ویدانس" })
  await expect(panelImage).toBeVisible()
  await expect(panelImage).toHaveJSProperty("naturalWidth", 1000)
  await dialog.getByRole("button", { name: "وب‌سایت" }).press("Enter")
  await expect(siteImage).toBeVisible()
  await page.keyboard.press("ArrowLeft")
  await expect(dialog.getByRole("img", { name: "لیمومی" })).toBeVisible()
  await expect(dialog.getByRole("img", { name: "لیمومی" })).toHaveJSProperty(
    "naturalHeight",
    1334,
  )
  await expect(dialog.getByText("داشبورد لیمومی")).toBeVisible()
  await page.keyboard.press("ArrowLeft")
  await expect(dialog.getByRole("img", { name: "همیان" })).toBeVisible()
  const screenshot = dialog.getByRole("region", { name: "تصویر نمونه‌کار" })
  await screenshot.press("PageDown")
  await expect
    .poll(() => screenshot.evaluate((node) => node.scrollTop))
    .toBeGreaterThan(0)
  await page.keyboard.press("ArrowRight")
  await expect(dialog.getByRole("img", { name: "لیمومی" })).toBeVisible()
  await expect.poll(() => screenshot.evaluate((node) => node.scrollTop)).toBe(0)
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toBeHidden()
  await expect(trigger).toBeFocused()
})

function wall(page: Page) {
  return page.getByRole("region", { name: "پیش‌نمایش نمونه‌کارها" })
}

test("loads all thirteen portfolio screenshots and respects motion controls", async ({
  page,
  reducedMotion,
}) => {
  await page.goto("/")
  const previews = wall(page)
  await expect
    .poll(() =>
      previews.locator("[data-page]").evaluateAll((pages) => {
        const ready = pages.filter((item) => {
          const image = item.querySelector("img")
          return (
            image?.alt &&
            image.naturalWidth &&
            image.src.includes("/images/portfolio/")
          )
        })
        return new Set(ready.map((item) => item.querySelector("img")?.src)).size
      }),
    )
    .toBe(13)

  const resume = page.getByRole("button", { name: play })
  if (reducedMotion !== "reduce") {
    await page.getByRole("button", { name: pause }).press("Enter")
  }
  await expect(resume).toBeVisible()
  const positions = () =>
    previews
      .locator("[data-project]")
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("style")))
  const frozen = await positions()
  await page.waitForTimeout(300)
  expect(await positions()).toEqual(frozen)
  await resume.press("Space")
  await expect.poll(positions, { timeout: 9000 }).not.toEqual(frozen)
})

test("centers a project, scrolls only its page, and advances", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  const previews = wall(page)
  await previews.scrollIntoViewIfNeeded()
  await expect(
    previews.locator('[data-active="true"][data-project="vidans"]'),
  ).toBeVisible({ timeout: 5000 })
  await expect(
    previews.locator('[data-active="true"][data-project="limoome"]'),
  ).toBeVisible({ timeout: 10000 })
  const active = previews.locator('[data-active="true"]')
  const hamyan = active.and(previews.locator('[data-project="hamyan"]'))
  const content = hamyan.locator("[data-page]")
  await expect(content).toHaveCSS("opacity", "1", { timeout: 14000 })
  const start = await hamyan.boundingBox()
  const area = await previews.boundingBox()
  if (!area || !start) throw new Error("Missing preview bounds")
  expect(
    Math.abs(start.x + start.width / 2 - (area.x + area.width / 2)),
  ).toBeLessThan(2)
  const scroll = await page.evaluate(() => window.scrollY)
  await expect
    .poll(() =>
      content.evaluate(
        (el) =>
          el.getBoundingClientRect().top -
          el.parentElement!.getBoundingClientRect().top,
      ),
    )
    .toBeLessThan(-25)
  await page.getByRole("button", { name: pause }).press("Enter")
  const transform = await content.evaluate(
    (el) => getComputedStyle(el).transform,
  )
  await page.waitForTimeout(250)
  await expect(content).toHaveCSS("transform", transform)
  await page.getByRole("button", { name: play }).press("Enter")
  await expect
    .poll(
      () =>
        content.evaluate((el) =>
          Math.abs(
            el.getBoundingClientRect().bottom -
              el.nextElementSibling!.getBoundingClientRect().top,
          ),
        ),
      { timeout: 6500, intervals: [100] },
    )
    .toBeLessThan(2)
  expect(await hamyan.boundingBox()).toEqual(start)
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll)
  await expect(
    active.and(previews.locator('[data-project="farmeto"]')),
  ).toBeVisible({ timeout: 6000 })
})

test("tilts the selected card on pointer movement", async ({
  page,
  hasTouch,
}) => {
  test.skip(hasTouch, "Touch devices do not support hover")
  await page.goto("/")
  const card = wall(page).locator("[data-active]")
  await expect(card).toBeVisible({ timeout: 10000 })
  const box = await card.boundingBox()
  if (!box) throw new Error("The middle preview has no bounding box")
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height / 2)
  await expect(card.locator('[style*="preserve-3d"]').first()).toHaveCSS(
    "transform",
    /^matrix3d/,
  )
})
