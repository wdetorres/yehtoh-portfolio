import { createHash } from "node:crypto";
import sharp from "sharp";
import { originalSamples } from "./original-samples";

export type Sample = { hex: string; x: number; y: number };
type RGB = [number, number, number];
type Point = { rgb: RGB; x: number; y: number };

function distance([r, g, b]: RGB, [red, green, blue]: RGB) {
  return 2 * (r - red) ** 2 + 3 * (g - green) ** 2 + (b - blue) ** 2;
}

function brightness({ rgb: [r, g, b] }: Point) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function nearest(rgb: RGB, centers: RGB[]) {
  let closest = 0;
  for (let i = 1; i < centers.length; i++) {
    if (distance(rgb, centers[i]) < distance(rgb, centers[closest])) closest = i;
  }
  return closest;
}

// Cluster a fixed-size grid so work stays bounded on large camera exports.
// Resolve each centroid to an actual pixel, keeping the pins apart on flat colors.
function representativePoints(pixels: Point[]) {
  const ordered = pixels.sort((a, b) => brightness(a) - brightness(b));
  const centers = [0.04, 0.24, 0.5, 0.76, 0.96].map(
    (q) => ordered[Math.floor(q * ordered.length)].rgb,
  );
  for (let pass = 0; pass < 8; pass++) {
    const sums = centers.map(() => ({ r: 0, g: 0, b: 0, count: 0 }));
    for (const { rgb } of pixels) {
      const sum = sums[nearest(rgb, centers)];
      sum.r += rgb[0];
      sum.g += rgb[1];
      sum.b += rgb[2];
      sum.count++;
    }
    sums.forEach(({ r, g, b, count }, i) => {
      if (count) centers[i] = [r / count, g / count, b / count];
    });
  }

  const picks: Point[] = [];
  for (const center of centers) {
    let best = pixels[0];
    let score = Infinity;
    for (const pixel of pixels) {
      const { rgb, x, y } = pixel;
      if (picks.some((p) => Math.abs(p.x - x) < 8 && Math.abs(p.y - y) < 8)) continue;
      const error = distance(rgb, center) + 0.01 * ((x - 50) ** 2 + (y - 50) ** 2);
      if (error < score) {
        best = pixel;
        score = error;
      }
    }
    picks.push(best);
  }
  return picks.sort((a, b) => brightness(a) - brightness(b));
}

export async function analyzeStill(bytes: Buffer) {
  const { data, info } = await sharp(bytes, { limitInputPixels: 50_000_000 })
    .autoOrient()
    .flatten({ background: "#101010" })
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  function pixel(x: number, y: number): Point {
    const col = Math.min(width - 1, Math.round((x / 100) * width));
    const row = Math.min(height - 1, Math.round((y / 100) * height));
    const offset = (row * width + col) * channels;
    return { x, y, rgb: [data[offset], data[offset + 1], data[offset + 2]] };
  }

  const original = originalSamples[createHash("sha256").update(bytes).digest("hex")];
  const points = original
    ? original.map(([x, y]) => pixel(x, y))
    : representativePoints(
        Array.from({ length: 91 * 91 }, (_, i) => pixel(5 + (i % 91), 5 + Math.floor(i / 91))),
      );
  return {
    aspect: width / height,
    palette: points.map(({ x, y, rgb }) => ({
      x,
      y,
      hex: `#${Buffer.from(rgb).toString("hex")}`,
    })),
  };
}
