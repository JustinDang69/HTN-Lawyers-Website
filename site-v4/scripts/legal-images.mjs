// Web crops of licensed Lady Justice photography (see ../docs/assets/licensed/LICENSES.md)
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(fileURLToPath(import.meta.url));
const A = path.resolve(root, "../../docs/assets/licensed");
const O = path.resolve(root, "../public/images/legal");

const classic = path.join(A, "unsplash-yCdPU73kGSc-tingey-injury-law-firm.jpg");
// Classic statue, graded darker / desaturated for black sections
await sharp(classic).extract({ left: 700, top: 0, width: 1100, height: 1333 }).resize({ width: 900 }).modulate({ brightness: 0.62, saturation: 0.55 }).linear(1.12, -10).webp({ quality: 82 }).toFile(path.join(O, "justice-classic-dusk.webp"));
await sharp(classic).resize({ width: 1600 }).grayscale().modulate({ brightness: 0.6 }).linear(1.2, -14).webp({ quality: 80 }).toFile(path.join(O, "justice-classic-wide-mono.webp"));
console.log("ok");

// Homepage hero (V4.1): Justitia in a dark niche (Iryna Limborska, Unsplash
// License), graded to a warm gold-on-black duotone to match HTN's gold mark.
{
  const src = path.join(A, "unsplash-P75RDoDuhtA-iryna-limborska.jpg");
  const meta = await sharp(src).metadata();
  // Gold duotone: shadows -> near-black, highlights -> HTN gold-ivory
  const duo = await sharp(src).extract({ left: 560, top: 0, width: 1840, height: 3200 }).grayscale().linear(1.32, -34).raw().toBuffer({ resolveWithObject: true });
  const { data, info } = duo;
  const lo = [9, 8, 7], hi = [236, 206, 150];
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < info.width * info.height; i++) {
    const t = Math.pow(data[i * info.channels] / 255, 1.22);
    for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.round(lo[c] + (hi[c] - lo[c]) * t);
  }
  const graded = sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } });
  const buf = await graded.png().toBuffer();
  for (const w of [800, 1200, 1600]) await sharp(buf).resize({ width: w }).webp({ quality: 84 }).toFile(path.join(O, `justitia-gold-${w}.webp`));
  console.log("hero source", meta.width, meta.height);
}

// V5 — statue photograph (Alejandro Pohlenz) and columns band (Sebastian Schuster)
{
  const statue = path.join(A, "unsplash-gYbOFTwcJx4-alejandro-pohlenz.jpg");
  for (const w of [800, 1200, 1600]) await sharp(statue).resize({ width: w }).modulate({ saturation: 0.85 }).webp({ quality: 84 }).toFile(path.join(O, `statue-${w}.webp`));
  const cols = path.join(A, "unsplash-lCkHnqTnjXw-sebastian-schuster.jpg");
  for (const w of [1200, 1920]) await sharp(cols).resize({ width: w }).grayscale().modulate({ brightness: 0.72 }).linear(1.1, -8).webp({ quality: 80 }).toFile(path.join(O, `columns-${w}.webp`));
  console.log("v5 images", (await sharp(statue).metadata()).width, (await sharp(cols).metadata()).width);
}

// Homepage hero (final): bronze Lady Justice figurine (Tingey Injury Law Firm)
{
  const fig = path.join(A, "unsplash-L4YGuSg0fxs-tingey-injury-law-firm.jpg");
  for (const w of [800, 1200, 1600]) await sharp(fig).resize({ width: w }).modulate({ brightness: 1.02 }).linear(1.06, -6).webp({ quality: 85 }).toFile(path.join(O, `justice-figurine-${w}.webp`));
  const m = await sharp(fig).metadata();
  console.log("figurine", m.width, m.height);
}

// Smaller versions of the existing practice area hero photos for narrow screens.
for (const [source, target] of [
  ["columns-1200.webp", "columns-640.webp"],
  ["justice-classic-wide-mono.webp", "justice-classic-wide-mono-640.webp"],
  ["statue-1200.webp", "statue-640.webp"],
]) {
  await sharp(path.join(O, source)).resize({ width: 640 }).webp({ quality: 82 }).toFile(path.join(O, target));
}
