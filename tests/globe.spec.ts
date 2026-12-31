import { expect, test, type Page } from "@playwright/test"
import {
  anchors,
  arcPoint,
  radius,
  routes,
} from "../src/features/home/components/globe/earth"
import {
  GlobeRotation,
  dragAngle,
  storyFrame,
  idleSpeed,
  rotationSpeed,
} from "../src/features/home/components/globe/motion"

const message = "مشتری بعدی‌تان شاید در شهر دیگری باشد."

test("geometry keeps every raised arc connected and inside the canvas throughout rotation", () => {
  for (const [from, to] of routes) {
    const a = anchors[from]
    const b = anchors[to]
    const points = Array.from({ length: 65 }, (_, i) => arcPoint(a, b, i / 64))
    for (const [end, location] of [
      [points[0], a],
      [points[64], b],
    ]) {
      expect(
        Math.hypot(...end.map((coordinate, i) => coordinate - location[i])),
      ).toBeCloseTo(0.006, 5)
    }
    const lengths = points.map((point) => Math.hypot(...point))
    expect(Math.min(...lengths)).toBeGreaterThan(1)
    expect(lengths[32]).toBeGreaterThan(1.12)
    expect(Math.max(...lengths) * radius).toBeLessThan(0.49)
  }
})

test("rotation accelerates in both scroll directions then settles to the same idle speed", () => {
  for (const speed of [-2500, 2500]) {
    for (const fps of [24, 60, 120]) {
      const impulse = { speed, at: 0 }
      let rate = idleSpeed
      for (let frame = 1; frame <= 4 * fps; frame++) {
        rate = rotationSpeed(rate, impulse, (frame * 1000) / fps, 1 / fps)
        if (frame === fps / 4) expect(rate).toBeGreaterThan(5 * idleSpeed)
      }
      expect(rate).toBeCloseTo(idleSpeed, 3)
    }
  }
})

test("drag input works when paused, coasts on release and returns to auto-rotation", () => {
  const rotation = new GlobeRotation()
  const dt = 1 / 60
  let redraws = 0
  const disconnect = rotation.connect(() => redraws++)
  rotation.start()
  rotation.turn(dragAngle(45, 180), 0.02)
  rotation.turn(dragAngle(30, 120), 0.02)
  expect(redraws).toBe(2)
  expect(rotation.advance(20, dt, false)).toBeCloseTo(Math.PI / 2)
  expect(rotation.advance(30, dt, true)).toBe(0)
  rotation.release(40, true)
  expect(rotation.advance(50, dt, true)).toBeGreaterThan(dt * idleSpeed)
  expect(rotation.advance(5050, dt, true)).toBeCloseTo(dt * idleSpeed, 5)
  rotation.start()
  rotation.turn(-1, 0.04)
  rotation.release(6000, false)
  expect(rotation.advance(6000, dt, true)).toBe(-1)
  disconnect()
  rotation.turn(0.1)
  expect(redraws).toBe(3)
})

test("scroll frames center the complete globe beneath the closing line without crossing the footer", () => {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [844, 390],
    [1440, 900],
    [1920, 1080],
  ]) {
    const enter = storyFrame(0, width, height)
    const focus = storyFrame(0.5, width, height)
    const end = storyFrame(1, width, height)
    expect([enter.intro, focus.question, end.closing]).toEqual([1, 1, 1])
    expect(focus.size).toBeGreaterThan(Math.max(enter.size, end.size))
    expect(focus.opacity).toBeLessThan(0.5)
    expect(end.opacity).toBe(1)
    expect(end.x).toBeCloseTo(width / 2)
    const extent = end.size * 1.1 * radius * 1.336
    expect(end.x).toBeGreaterThan(extent)
    expect(end.endTitleY).toBeLessThan(end.y - extent)
    expect(height - end.y - extent).toBeGreaterThan(0)
    expect(height - end.y - extent).toBeLessThan(28)
  }
})

async function enterGlobe(page: Page) {
  const section = page.getByRole("region", { name: message })
  await section.evaluate((el) => el.scrollIntoView({ block: "start" }))
  await expect(section.getByRole("heading")).toBeInViewport()
  await expect(section.locator("[data-word]").last()).toHaveCSS("opacity", "1")
  return section
}

test("keeps all messages and the geographic poster in reading order with reduced motion", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  const section = await enterGlobe(page)
  await expect(
    page.locator("main > #project-needs + #globe:last-child"),
  ).toHaveCount(1)
  await expect(section.locator("canvas, button")).toHaveCount(0)
  await expect(section.locator("svg")).toBeVisible()
  await expect(section.locator("polyline").first()).toBeAttached()
  await expect(section.locator("p")).toHaveCount(2)
  const widths = isMobile ? [320, 390] : [768, 1440, 1920]
  for (const theme of ["dark", "light"]) {
    if (theme === "light")
      await page.getByRole("button", { name: "حالت روشن" }).click()
    for (const width of widths) {
      await page.setViewportSize({ width, height: isMobile ? 844 : 900 })
      expect(
        await section.evaluate((el) => {
          const items = [
            ...el.querySelectorAll("h2, p, svg"),
            document.querySelector("footer")!,
          ]
          return (
            document.documentElement.scrollWidth <= innerWidth &&
            items.every(
              (item, index) =>
                getComputedStyle(item).opacity === "1" &&
                (!index ||
                  item.getBoundingClientRect().top >=
                    items[index - 1].getBoundingClientRect().bottom - 1),
            )
          )
        }),
      ).toBe(true)
    }
  }
  await page.goto("/portfolio")
  await expect(page.locator("#globe")).toHaveCount(0)
})

test("runs one draggable globe through all three messages in both directions", async ({
  page,
  isMobile,
}) => {
  test.setTimeout(60000)
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  page.on("console", (entry) => {
    if (/shader error|VALIDATE_STATUS|hydration failed/i.test(entry.text()))
      errors.push(entry.text())
  })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  const globe = page.locator("#globe")
  const canvas = globe.locator("canvas")
  await expect(globe.locator("[data-word]").last()).toHaveCSS("opacity", "0")
  await expect(canvas).toHaveCount(0)
  const section = await enterGlobe(page)
  const pause = section.getByRole("button", { name: "توقف چرخش زمین" })
  const resume = section.getByRole("button", { name: "ادامهٔ چرخش زمین" })
  const drag = section.getByRole("group", { name: /چرخاندن کره/ })
  await expect(pause).toBeVisible({ timeout: 15000 })
  await expect(canvas).toHaveCount(1)
  await expect(drag).toHaveCSS("touch-action", "pan-y pinch-zoom")
  const original = await canvas.elementHandle()
  if (isMobile) await pause.tap()
  else await pause.press("Enter")
  await expect(resume).toBeVisible()
  const bounds = (await drag.boundingBox())!
  const x = bounds.x + bounds.width / 2
  const y = bounds.y + bounds.height / 2
  const before = await page.evaluate(() => scrollY)
  const still = await drag.screenshot()
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + bounds.width * 0.25, y, { steps: 6 })
  await page.mouse.up()
  await expect
    .poll(async () => (await drag.screenshot()).equals(still))
    .toBe(false)
  expect(await page.evaluate(() => scrollY)).toBe(before)
  await drag.press("ArrowRight")
  await resume.press("Space")
  await expect(pause).toBeFocused()
  await page.mouse.wheel(0, 90)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before)
  const seek = (progress: number) =>
    section.evaluate((el, p) => {
      const top = el.getBoundingClientRect().top + scrollY
      scrollTo(
        0,
        top + p * (el.clientHeight - el.firstElementChild!.clientHeight),
      )
    }, progress)
  const messages = section.locator("p")
  await seek(0.5)
  await expect(messages.first()).toHaveCSS("opacity", "1")
  await seek(1)
  await expect(messages.last()).toHaveCSS("opacity", "1")
  const last = (await messages.last().boundingBox())!
  const earth = (await drag.boundingBox())!
  const footer = (await page.locator("footer").boundingBox())!
  expect(last.y + last.height).toBeLessThan(earth.y)
  expect(earth.y + earth.height).toBeLessThan(footer.y)
  expect(Math.abs(earth.x + earth.width / 2 - footer.width / 2)).toBeLessThan(2)
  await seek(0.5)
  await expect(messages.first()).toHaveCSS("opacity", "1")
  await seek(0)
  await expect(section.getByRole("heading")).toHaveCSS("opacity", "1")
  expect(await original!.evaluate((el) => el.isConnected)).toBe(true)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(canvas).toHaveCount(0)
  await expect(section.locator("svg")).toBeVisible()
  await expect(messages.last()).toHaveCSS("opacity", "1")
  expect(errors).toEqual([])
})

test("keeps static content without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "WebGL2RenderingContext", {
      value: undefined,
    })
  })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  const section = await enterGlobe(page)
  await expect(section.locator("canvas, button")).toHaveCount(0)
  await expect(section.locator("svg path")).toHaveAttribute("d", /^M/)
  await expect(section.locator("[data-mode]")).toHaveAttribute(
    "data-mode",
    "static",
  )
  await expect(section.locator("p").last()).toHaveCSS("opacity", "1")
})
