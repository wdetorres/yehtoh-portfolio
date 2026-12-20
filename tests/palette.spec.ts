import { expect, test } from "@playwright/test";
import sharp from "sharp";
import { analyzeStill } from "../app/palette";
import { loadStills } from "../app/stills";

test("a new image gets five repeatable samples from actual pixels, ordered by brightness", async () => {
  const shades = [128, 17, 54, 189, 233];
  const pixels = Buffer.from(
    Array.from({ length: 150 * 100 }, (_, i) => shades[Math.floor((i % 150) / 30)]),
  );
  const image = await sharp(pixels, { raw: { width: 150, height: 100, channels: 1 } })
    .png()
    .toBuffer();
  const result = await analyzeStill(image);
  expect(result.aspect).toBe(1.5);
  expect(result.palette.map((point) => point.hex)).toEqual([
    "#111111",
    "#363636",
    "#808080",
    "#bdbdbd",
    "#e9e9e9",
  ]);
  for (const { x, hex } of result.palette) {
    const shade = pixels[Math.round(x * 1.5)];
    expect(hex).toBe(`#${shade.toString(16).repeat(3)}`);
  }
  expect(await analyzeStill(image)).toEqual(result);
});

test("flat frames have five distinct locations and follow EXIF orientation", async () => {
  const photo = await sharp({
    create: { width: 640, height: 480, channels: 3, background: "#333333" },
  })
    .withMetadata({ orientation: 6 })
    .jpeg()
    .toBuffer();
  const { aspect, palette } = await analyzeStill(photo);
  expect(aspect).toBe(0.75);
  expect(new Set(palette.map(({ x, y }) => `${x},${y}`)).size).toBe(5);
});

test("an empty gallery or an out-of-library upload fails the build", async () => {
  await expect(loadStills([])).rejects.toThrow("Add a still");
  await expect(
    loadStills([
      { image: "/stills/../images/share.jpg", title: "Wrong folder", alt: "Example" },
    ]),
  ).rejects.toThrow("Still images");
});
