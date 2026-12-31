import { expect, test } from "@playwright/test"

const title = "از ایده تا محصول دیجیتال"
const banking = "پلتفرم‌های اختصاصی"
const categories = [
  banking,
  "پنل‌های مدیریتی و CRM",
  "فروشگاه‌های اینترنتی",
  "هوش مصنوعی",
  "اپلیکیشن موبایل",
  "اتوماسیون فرایندها",
  "نرم‌افزارهای SaaS",
  "وب‌سایت‌های شرکتی",
  "طراحی UI/UX و برندینگ",
]

test("displays the concept gallery below the brands at the current viewport", async ({
  page,
  isMobile,
}) => {
  await page.goto("/")
  const brands = page.getByRole("region", { name: "نشان‌های تجاری" })
  const gallery = page.getByRole("region", { name: title })
  const top = await gallery.evaluate((el) => el.getBoundingClientRect().top)
  expect(top).toBeGreaterThanOrEqual(
    await brands.evaluate((el) => el.getBoundingClientRect().bottom),
  )

  const cards = gallery.getByRole("button").filter({ hasText: "طرح مفهومی" })
  await expect(cards).toHaveCount(9)
  await expect(cards.first()).toHaveAccessibleName(new RegExp(banking))
  for (const category of categories) {
    const card = gallery.getByRole("button", {
      name: `${category}، طرح مفهومی`,
    })
    await card.scrollIntoViewIfNeeded()
    await expect(card).toBeVisible()
    await expect(card.getByText(category, { exact: true })).toBeVisible()
  }
  const images = gallery.locator("img")
  await expect(images.first()).toBeAttached()
  await expect
    .poll(() =>
      images.evaluateAll((items: HTMLImageElement[]) =>
        items.every((img) => img.complete && img.naturalWidth > 0),
      ),
    )
    .toBe(true)

  const [featured, secondary] = await cards.evaluateAll((items) =>
    items.map((el) => el.clientWidth),
  )
  if (isMobile) {
    expect(featured).toBeGreaterThan(
      await page.evaluate(() => innerWidth * 0.85),
    )
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true)
  } else {
    expect(featured).toBeGreaterThan(secondary)
  }
})

test("opens the selected concept and returns keyboard focus on Escape", async ({
  page,
}) => {
  await page.goto("/")
  const gallery = page.getByRole("region", { name: title })
  const trigger = gallery.getByRole("button", { name: new RegExp(banking) })
  await trigger.scrollIntoViewIfNeeded()
  await trigger.press("Enter")
  const dialog = page.getByRole("dialog")
  await expect(dialog.getByRole("img", { name: banking })).toBeVisible()
  for (const category of categories.slice(1)) {
    await page.keyboard.press("ArrowLeft")
    await expect(dialog.getByRole("img", { name: category })).toBeVisible()
  }
  await page.keyboard.press("ArrowLeft")
  await expect(dialog.getByRole("img", { name: banking })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})
