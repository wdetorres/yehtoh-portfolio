import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("each navigation link lands below the sticky header without horizontal overflow", async ({
  page,
}) => {
  const header = page.getByRole("banner");
  for (const name of ["Works", "Clients", "Contact"]) {
    await header.getByRole("link", { name }).click();
    const heading = page.getByRole("heading", { name });
    await expect(heading).toBeInViewport();
    const top = await heading.evaluate((node) => node.getBoundingClientRect().top);
    const bottom = await header.evaluate((node) => node.getBoundingClientRect().bottom);
    expect(top).toBeGreaterThanOrEqual(bottom);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => innerWidth),
  );
  await header.getByRole("link", { name: "Yehtoh home" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("the chosen landscape opens at the right position and Escape restores focus", async ({
  page,
}) => {
  const frame = page.getByRole("button", { name: /frangipani/i });
  await frame.focus();
  await frame.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("img", { name: /frangipani/i })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("img", { name: /city street at night/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(frame).toBeFocused();
});

test("every gallery image loads and the controls wrap at both ends", async ({ page }) => {
  await page.getByRole("button", { name: /View all/ }).click();
  const viewer = page.getByRole("dialog");
  const thumbnails = viewer.getByRole("button", { name: /^Still \d+,/ });
  const total = await thumbnails.count();
  expect(total).toBeGreaterThan(8);
  await viewer.getByRole("button", { name: "Previous still" }).click();
  await expect(thumbnails.last()).toHaveAttribute("aria-current", "true");
  const seen = new Set<string>();
  for (let i = 0; i < total; i++) {
    await viewer.getByRole("button", { name: "Next still" }).click();
    await expect(thumbnails.nth(i)).toHaveAttribute("aria-current", "true");
    const src = await viewer.getByRole("img").evaluate(async (node: HTMLImageElement) => {
      await node.decode();
      return node.currentSrc;
    });
    seen.add(src);
  }
  expect(seen.size).toBe(total);
  await viewer.getByRole("button", { name: "Close gallery" }).click();
  await expect(viewer).toBeHidden();
});

test("a failed full-size request can be retried without losing the selected still", async ({
  page,
}) => {
  await page.route("**/stills/fashion-week.webp", (route) => route.abort(), { times: 1 });
  await page.getByRole("button", { name: /SM Fashion Week/ }).click();
  await page.getByRole("button", { name: "Try again" }).click();
  const viewer = page.getByRole("dialog");
  await viewer
    .getByRole("img", { name: /SM Fashion Week/ })
    .evaluate((node: HTMLImageElement) => node.decode());
  await expect(viewer.getByRole("alert")).toBeHidden();
});

test("the page and the open gallery pass automated accessibility checks", async ({ page }) => {
  const check = async () => {
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  };
  await check();
  await page.getByRole("button", { name: /View all/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await check();
});
