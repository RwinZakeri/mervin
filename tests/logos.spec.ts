import { expect, test, type Locator } from "@playwright/test"

const logoCount = 10

function isStationary(grid: Locator) {
  return grid.evaluate(async (list) => {
    const positions = () =>
      Array.from(list.querySelectorAll('[role="img"]'), (mark) => {
        const { x, y } = mark.getBoundingClientRect()
        return [x, y]
      })
    const before = JSON.stringify(positions())
    for (let i = 0; i < 8; i++) await new Promise<number>(requestAnimationFrame)
    return before === JSON.stringify(positions())
  })
}

test("loads the responsive brand grid and respects motion controls", async ({
  page,
  isMobile,
  reducedMotion,
}) => {
  await page.goto("/")
  const section = page.getByRole("region", { name: "نشان‌های تجاری" })
  const grid = section.getByRole("list")
  const slots = grid.locator("li")
  await expect(slots).toHaveCount(logoCount)

  const rows = await slots.evaluateAll((items: HTMLElement[]) =>
    items.map((item) => item.offsetTop),
  )
  const columns = isMobile ? 2 : 5
  expect(new Set(rows).size).toBe(Math.ceil(logoCount / columns))
  expect(rows.filter((top) => top === rows[0])).toHaveLength(columns)

  if (reducedMotion === "reduce") {
    expect(await isStationary(grid)).toBe(true)
    return
  }

  const pause = section.getByRole("button", { name: "توقف حرکت لوگوها" })
  const resume = section.getByRole("button", { name: "پخش حرکت لوگوها" })
  await pause.press("Enter")
  await expect(resume).toBeFocused()
  await expect.poll(() => isStationary(grid)).toBe(true)
  await resume.press("Space")
  await expect(pause).toBeFocused()
  await expect
    .poll(() => isStationary(grid), { timeout: 12000, intervals: [100] })
    .toBe(false)
})

test("defers offscreen logos and downloads only the active theme", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  const requests: string[] = []
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname
    if (path.startsWith("/images/logos/")) requests.push(path)
  })
  await page.goto("/")
  const section = page.getByRole("region", { name: "نشان‌های تجاری" })
  const slots = section.getByRole("listitem")
  await expect(slots.last().locator("img")).toHaveCount(0)
  expect(requests.length).toBeLessThan(logoCount)

  for (const slot of await slots.all()) {
    await slot.scrollIntoViewIfNeeded()
    await expect(slot.locator("img:visible")).toHaveJSProperty("complete", true)
  }
  await expect
    .poll(() =>
      section
        .locator("img:visible")
        .evaluateAll(
          (images: HTMLImageElement[]) =>
            images.filter((image) => image.naturalWidth > 0).length,
        ),
    )
    .toBe(logoCount)
  await expect(section.locator("img")).toHaveCount(logoCount)
  expect(new Set(requests).size).toBe(logoCount)
  expect(requests.every((path) => path.includes("/dark/"))).toBe(true)

  const darkPath = await slots.last().locator("img:visible").getAttribute("src")
  expect(darkPath).toContain("/dark/")
  await page.getByRole("button", { name: "حالت روشن" }).click()
  await slots.last().scrollIntoViewIfNeeded()
  await expect
    .poll(() =>
      slots
        .last()
        .locator("img:visible")
        .evaluate((image: HTMLImageElement) => ({
          loaded: image.naturalWidth > 0,
          path: new URL(image.currentSrc).pathname,
        })),
    )
    .toEqual({
      loaded: true,
      path: darkPath?.replace("/dark/", "/light/"),
    })
})

test("cycles through all 38 logos in batches of ten", async ({
  page,
  reducedMotion,
}) => {
  test.skip(
    reducedMotion === "reduce",
    "The selection stays static with reduced motion",
  )
  const requested = new Set<string>()
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname
    if (path.startsWith("/images/logos/dark/")) requested.add(path)
  })
  await page.goto("/")
  const section = page.getByRole("region", { name: "نشان‌های تجاری" })
  const grid = section.getByRole("list")
  await grid.scrollIntoViewIfNeeded()
  await expect(grid.getByRole("img")).toHaveCount(logoCount)
  await expect.poll(() => requested.size, { timeout: 23000 }).toBe(38)
  await expect(grid.getByRole("img")).toHaveCount(logoCount)
})
