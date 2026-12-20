import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { loadStills, type Still } from "../app/stills";

let catalog: Still[];
let featured: Still[];

test.beforeAll(async () => {
  catalog = await loadStills();
  const selected = catalog.filter((item) => item.featured);
  featured = (selected.length ? selected : catalog).slice(0, 8);
});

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

test("the chosen featured still opens at the right position and Escape restores focus", async ({
  page,
}) => {
  const item = featured[featured.length - 1];
  const frame = page.locator(".frame").last();
  await frame.focus();
  await frame.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("img")).toHaveAttribute("alt", item.alt);
  await page.keyboard.press("ArrowRight");
  const next = catalog[(catalog.indexOf(item) + 1) % catalog.length];
  await expect(dialog.getByRole("img")).toHaveAttribute("alt", next.alt);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(frame).toBeFocused();
});

test("every gallery image loads and the controls wrap at both ends", async ({ page }) => {
  await page.getByRole("button", { name: /View all/ }).click();
  const viewer = page.getByRole("dialog");
  const thumbnails = viewer.getByRole("button", { name: /^Still \d+,/ });
  const total = await thumbnails.count();
  expect(total).toEqual(catalog.length);
  await viewer.getByRole("button", { name: "Previous still" }).click();
  await expect(thumbnails.last()).toHaveAttribute("aria-current", "true");
  for (let i = 0; i < total; i++) {
    await viewer.getByRole("button", { name: "Next still" }).click();
    await expect(thumbnails.nth(i)).toHaveAttribute("aria-current", "true");
    const src = await viewer.getByRole("img").evaluate(async (node: HTMLImageElement) => {
      await node.decode();
      return node.currentSrc;
    });
    expect(decodeURI(new URL(src).pathname)).toBe(catalog[i].image);
  }
  await viewer.getByRole("button", { name: "Close gallery" }).click();
  await expect(viewer).toBeHidden();
});

test("a failed full-size request can be retried without losing the selected still", async ({
  page,
}) => {
  await page.route(
    (url) => decodeURI(url.pathname) === featured[0].image,
    (route) => route.abort(),
    { times: 1 },
  );
  await page.locator(".frame").first().click();
  await page.getByRole("button", { name: "Try again" }).click();
  const viewer = page.getByRole("dialog");
  await viewer.getByRole("img").evaluate((node: HTMLImageElement) => node.decode());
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
    const portrait = page.locator(".portrait-window img");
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
  await expect(page.locator(".frame")).toHaveCount(featured.length);
  await expect(page.locator(".frame").first()).toBeVisible();
});

test("color samples only appear in the gallery and locate a point on the selected frame", async ({
  page,
  isMobile,
}) => {
  const item = featured[0];
  const frame = page.locator(".frame").first();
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
    const compact = await viewer.locator(".study-switch").isVisible();
    if (compact) await expect(viewer.getByText("Tap a color")).toBeVisible();
    await sample.tap();
    if (compact) await expect(viewer.getByText("Tap to clear")).toBeVisible();
  } else {
    await sample.press("Enter");
  }
  await expect(sample).toHaveAttribute("aria-pressed", "true");
  await expect(marker).toBeVisible();

  const photo = await viewer.getByRole("img").boundingBox();
  const pin = await marker.boundingBox();
  if (!photo || !pin) throw new Error("Missing sample or photograph");
  expect((pin.x + pin.width / 2 - photo.x) / photo.width).toBeCloseTo(item.palette[2].x / 100);
  expect((pin.y + pin.height / 2 - photo.y) / photo.height).toBeCloseTo(
    item.palette[2].y / 100,
  );

  const switcher = viewer.getByRole("button", { name: "RGB waveform" });
  const compact = await switcher.isVisible();
  if (compact) await switcher.click();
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
  // A transparent readback produces a single line at zero in every column.
  const hasColor = item.palette.some(({ hex }) => hex !== "#000000");
  await expect.poll(tracePixels).toBeGreaterThanOrEqual(640);
  if (hasColor) {
    const aboveZero = await trace.evaluate((node: HTMLCanvasElement) => {
      const context = node.getContext("2d");
      if (!context) throw new Error("Canvas unavailable");
      return context.getImageData(0, 0, node.width, node.height - 1).data.some((v) => v > 0);
    });
    expect(aboveZero).toBe(true);
  }
  if (compact) await viewer.getByRole("button", { name: "Color palette" }).click();
  await sample.press("Enter");
  await expect(marker).toBeHidden();
  await page.keyboard.press("ArrowRight");
  const next = catalog[(catalog.indexOf(item) + 1) % catalog.length];
  await expect(viewer.getByRole("heading")).toHaveText(next.title);
  await expect(colors.first()).toBeEnabled();
  await expect(colors.first()).toHaveText(next.palette[0].hex);
  await page.keyboard.press("ArrowLeft");
  await expect(viewer.getByRole("heading")).toHaveText(item.title);
});

test("frame only mode keeps navigation available and restores the current frame's details", async ({
  page,
}) => {
  await page.getByRole("button", { name: /View all/ }).click();
  const previous = catalog[catalog.length - 1];
  const viewer = page.getByRole("dialog");
  await viewer.getByRole("button", { name: "Frame only" }).click();
  await expect(viewer.locator("figcaption")).toBeHidden();
  await expect(viewer.locator(".thumbnails")).toBeHidden();
  await viewer.getByRole("button", { name: "Previous still" }).click();
  await expect(viewer.getByRole("img")).toHaveAttribute("alt", previous.alt);
  await viewer.getByRole("button", { name: "Show details" }).click();
  await expect(viewer.getByRole("heading")).toHaveText(previous.title);
  await expect(viewer.locator(".thumbnails [aria-current=true]")).toBeInViewport();
  await expect(viewer.getByRole("button", { name: /^Locate #/ }).last()).toBeInViewport();
});
