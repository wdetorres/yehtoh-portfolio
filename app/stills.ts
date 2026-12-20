import { readFile } from "node:fs/promises";
import path from "node:path";
import gallery from "../content/gallery.json";
import { analyzeStill, type Sample } from "./palette";

type Entry = {
  title: string;
  image: string;
  featured?: boolean;
  alt: string;
  note?: string;
};

export type Still = Entry & {
  aspect: number;
  palette: Sample[];
};

export async function loadStills(entries: Entry[] = gallery.stills) {
  const stills: Still[] = [];
  const directory = path.resolve("public/stills");

  // Decode sequentially to avoid holding several full-resolution frames in memory.
  for (const entry of entries) {
    const file = path.resolve("public", `.${entry.image}`);
    if (!file.startsWith(directory + path.sep) || !/\.(jpe?g|webp|png)$/i.test(file)) {
      throw new Error(`Choose a JPG, PNG or WebP in Still images for "${entry.title}".`);
    }
    try {
      const analysis = await analyzeStill(await readFile(file));
      stills.push({ ...entry, ...analysis });
    } catch (cause) {
      throw new Error(`Cannot read ${entry.image}. Check the image for "${entry.title}".`, {
        cause,
      });
    }
  }
  if (!stills.length) throw new Error("Add a still to the gallery before publishing.");
  return stills;
}
