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

test("the opening spans the screen and leaves work visible at laptop and mobile sizes", async ({
  page,
  isMobile,
}) => {
  if (!isMobile) {
    await page.setViewportSize({ width: 2560, height: 1440 });
    const portrait = page.getByAltText(/Vincent smiling/);
    const wide = await portrait.boundingBox();
    expect(wide?.height).toBeLessThanOrEqual(450);
    expect(wide?.width).toBeLessThanOrEqual(1440);
    await page.setViewportSize({ width: 1280, height: 720 });
  }
  for (const selector of [".opening", ".client-band"]) {
    const box = await page.locator(selector).boundingBox();
    expect(box?.x).toBe(0);
    expect(box?.width).toBe(await page.evaluate(() => document.documentElement.clientWidth));
  }
  await expect(page.getByRole("button", { name: /golden grassland/ })).toBeInViewport({
    ratio: 0.25,
  });
});

test("color samples only appear in the gallery and locate a point on the selected frame", async ({
  page,
  isMobile,
}) => {
  const frame = page.getByRole("button", { name: /SM Fashion Week/ });
  await frame.focus();
  if (!isMobile) await frame.hover();
  await expect(page.locator("#works .palette")).toHaveCount(0);
  await frame.press("Enter");

  const viewer = page.getByRole("dialog");
  const colors = viewer.getByRole("button", { name: /^Locate #/ });
  await expect(colors).toHaveCount(5);
  const marker = viewer.locator(".locator");
  await expect(marker).toBeHidden();
  const sample = colors.nth(2);
  await expect(sample).toBeEnabled();
  if (isMobile) {
    await expect(viewer.getByText("Tap a color")).toBeVisible();
    await sample.tap();
    await expect(viewer.getByText("Tap to clear")).toBeVisible();
  } else {
    await sample.press("Enter");
  }
  await expect(sample).toHaveAttribute("aria-pressed", "true");
  await expect(marker).toBeVisible();

  const photo = await viewer.getByRole("img").boundingBox();
  const pin = await marker.boundingBox();
  if (!photo || !pin) throw new Error("Missing sample or photograph");
  expect((pin.x + pin.width / 2 - photo.x) / photo.width).toBeCloseTo(0.54);
  expect((pin.y + pin.height / 2 - photo.y) / photo.height).toBeCloseTo(0.31);

  if (isMobile) await viewer.getByRole("button", { name: "RGB waveform" }).tap();
  const trace = viewer.locator("canvas");
  await expect(trace).toBeInViewport();
  const tracePixels = () =>
    trace.evaluate((node: HTMLCanvasElement) => {
      const context = node.getContext("2d");
      if (!context) throw new Error("Canvas unavailable");
      const pixels = context.getImageData(0, 0, node.width, node.height);
      return pixels.data.reduce(
        (total, value, i) => (i % 4 === 3 && value > 0 ? total + 1 : total),
        0,
      );
    });
  const waveform = await tracePixels();
  expect(waveform).toBeGreaterThan(10000);
  if (isMobile) await viewer.getByRole("button", { name: "Color palette" }).tap();
  await sample.press("Enter");
  await expect(marker).toBeHidden();
  await page.keyboard.press("ArrowRight");
  await expect(viewer.getByRole("heading", { name: "Lake Yambo" })).toBeVisible();
  await expect(colors.first()).toBeEnabled();
  expect(await tracePixels()).not.toEqual(waveform);
  await page.keyboard.press("ArrowLeft");
  await expect(viewer.getByRole("heading", { name: "SM Fashion Week" })).toBeVisible();
});

test("frame only mode keeps navigation available and restores the current frame's details", async ({
  page,
}) => {
  await page.getByRole("button", { name: /frangipani/i }).click();
  const viewer = page.getByRole("dialog");
  await viewer.getByRole("button", { name: "Frame only" }).click();
  await expect(viewer.locator("figcaption")).toBeHidden();
  await expect(viewer.locator(".thumbnails")).toBeHidden();
  await viewer.getByRole("button", { name: "Previous still" }).click();
  await expect(viewer.getByRole("img", { name: /Lake Yambo/ })).toBeInViewport();
  await viewer.getByRole("button", { name: "Show details" }).click();
  await expect(viewer.getByRole("heading", { name: "Lake Yambo" })).toBeInViewport();
  await expect(viewer.locator(".thumbnails [aria-current=true]")).toBeInViewport();
  await expect(viewer.getByRole("button", { name: /^Locate #/ }).last()).toBeInViewport();
});
