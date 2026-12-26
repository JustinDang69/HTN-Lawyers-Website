// Generates web-optimised images in public/images from the original
// downloads in ../docs/assets/existing-site (originals are never modified).
// Run: npm run images
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(root, "../../docs/assets/existing-site");
const OUT = path.resolve(root, "../public/images");
const src = (f) => path.join(SRC, f);
const out = (f) => path.join(OUT, f);
const img = (f) => sharp(src(f), { failOn: "none" });

const newLawClerks = [["lee-tran", "jpg"], ["queenie-doan", "png"]];

await mkdir(path.join(OUT, "team"), { recursive: true });
await mkdir(path.join(OUT, "offices"), { recursive: true });
await mkdir(path.join(OUT, "brand"), { recursive: true });

// --- Team portraits: 4:5 crop from square originals, greyscale, 2 widths ---
const team = [
  "huynh-thanh-nhan",
  "george-g-ghobrial",
  "mike-tran",
  "christopher-huynh",
  "henry-nguyen",
];
for (const slug of team) {
  for (const w of [480, 800]) {
    // The original download is still named team-huy-t-nguyen.jpg; the web asset uses the corrected name.
    await img(`team-${slug === "henry-nguyen" ? "huy-t-nguyen" : slug}.jpg`)
      .resize({ width: w, height: Math.round(w * 1.25), fit: "cover", position: "top" })
      .grayscale()
      .webp({ quality: 80 })
      .toFile(out(`team/${slug}-${w}.webp`));
  }
}

// --- Approved staff portraits supplied by the firm (already 4:5 black-and-white).
// Resized only: same 4:5 frame and widths as the other portraits, no retouching.
const APPROVED = path.resolve(root, "../../docs/assets/approved-staff");
for (const [slug, ext, outName = slug] of [["alan-le", "png"], ["tristan-tran", "png"], ["justin-dang", "png", "justin-dang-v2"], ["vincent-duong", "jpg"]]) {
  for (const w of [480, 800]) {
    await sharp(path.join(APPROVED, `team-${slug}.${ext}`))
      .resize({ width: w, height: Math.round(w * 1.25), fit: "cover", position: "top" })
      .grayscale()
      .webp({ quality: 80 })
      .toFile(out(`team/${outName}-${w}.webp`));
  }
}

// These originals are landscape. Crop to the existing portrait frame without
// changing the source tones or retouching the images.
for (const [slug, ext] of newLawClerks) {
  for (const w of [480, 800]) {
    await sharp(path.join(APPROVED, `team-${slug}.${ext}`))
      .resize({ width: w, height: Math.round(w * 1.25), fit: "cover", position: "top" })
      .webp({ quality: 80 })
      .toFile(out(`team/${slug}-${w}.webp`));
  }
}

// The approved Tim Nguyen portrait already fits the 4:5 frame. Resize only.
for (const w of [480, 800]) {
  await sharp(path.join(APPROVED, "team-tim-nguyen-v3.png"))
    .resize({ width: w })
    .webp({ lossless: true })
    .toFile(out(`team/tim-nguyen-v3-${w}.webp`));
}

// --- Office photos: crop away the firm's own logo overlays ---
// St Kilda Road Towers: overlays sit in the bottom band (y > ~640).
for (const w of [960, 1600]) {
  await img("office-st-kilda-road-towers.png")
    .extract({ left: 0, top: 0, width: 1280, height: 630 })
    .resize({ width: w })
    .webp({ quality: 78 })
    .toFile(out(`offices/st-kilda-road-towers-${w}.webp`));
}
// Head office photo for the office panels: brighter, gently desaturated grade
// (the night grade below proved too dark and muddy on the homepage).
for (const w of [1200, 1920]) {
  await img("office-st-kilda-road-towers.png")
    .extract({ left: 0, top: 0, width: 1280, height: 630 })
    .resize({ width: w })
    .modulate({ brightness: 0.96, saturation: 0.74 })
    .linear(1.05, -5)
    .webp({ quality: 84 })
    .toFile(out(`offices/skr-office-${w}.webp`));
}
// Graded (dusk) versions for the black-led V4 design
await img("office-st-kilda-road-towers.png")
  .extract({ left: 380, top: 0, width: 520, height: 630 })
  .resize({ width: 900 })
  .modulate({ brightness: 0.8, saturation: 0.5 })
  .webp({ quality: 82 })
  .toFile(out("offices/skr-portrait-dusk.webp"));
for (const w of [1200, 1920]) {
  await img("office-st-kilda-road-towers.png")
    .extract({ left: 0, top: 0, width: 1280, height: 630 })
    .resize({ width: w })
    .modulate({ brightness: 0.62, saturation: 0.45 })
    .linear(1.08, -6)
    .webp({ quality: 80 })
    .toFile(out(`offices/skr-wide-night-${w}.webp`));
}
await img("office-st-kilda-road-towers.png")
  .extract({ left: 300, top: 0, width: 420, height: 630 })
  .resize({ width: 840 })
  .grayscale()
  .linear(1.2, -18)
  .webp({ quality: 82 })
  .toFile(out("offices/skr-tall-mono.webp"));

// Southbank: the original website image has branding in the top band.
await img("office-southbank-city-road.jpg")
  .extract({ left: 0, top: 192, width: 1280, height: 670 })
  .modulate({ saturation: 0.72 })
  .webp({ quality: 86 })
  .toFile(out("offices/southbank-city-road.webp"));

// --- Brand marks recoloured from the original alpha channel ---
async function recolour(file, hex, outName, width) {
  const { data, info } = await img(file)
    .resize({ width })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  for (let i = 0; i < data.length; i += 4) {
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
  await sharp(data, { raw: info }).png({ compressionLevel: 9 }).toFile(out(`brand/${outName}`));
}
await recolour("logo-mark-lady-justice.png", "#C2A56B", "mark-gold.png", 400);
await recolour("logo-mark-lady-justice.png", "#F4F1EA", "mark-ivory.png", 160);
await recolour("logo-mark-lady-justice.png", "#0B0B0B", "mark-ink.png", 160);
await recolour("emblem-we-stand-for-right.png", "#C2A56B", "emblem-gold.png", 480);
await recolour("emblem-we-stand-for-right.png", "#0B0B0B", "emblem-ink.png", 480);
// Lady Justice at native resolution for large symbolic use
await recolour("logo-mark-lady-justice.png", "#C9A86A", "justice-gold-lg.png", 500);
await recolour("logo-mark-lady-justice.png", "#F2EEE6", "justice-ivory-lg.png", 500);
await recolour("logo-mark-lady-justice.png", "#1A1A1A", "justice-ink-lg.png", 500);
await recolour("emblem-we-stand-for-right.png", "#C9A86A", "emblem-gold-light.png", 480);

// Original full lockup, for reference use only
await img("logo-htn-lawyers-full-lockup.png")
  .resize({ width: 600 })
  .png({ compressionLevel: 9 })
  .toFile(out("brand/lockup-original.png"));

// --- Favicons / app icons: gold mark on ink square ---
async function icon(size, name) {
  const mark = await sharp(out("brand/mark-gold.png"))
    .resize({ height: Math.round(size * 0.78), fit: "inside" })
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 4, background: "#0B0B0B" },
  })
    .composite([{ input: mark, gravity: "center" }])
    .png()
    .toFile(name);
}
await icon(512, path.resolve(root, "../app/icon.png"));
await icon(180, path.resolve(root, "../app/apple-icon.png"));

// --- Open Graph image (1200x630) ---
{
  const mark = await sharp(out("brand/mark-gold.png")).resize({ height: 380 }).toBuffer();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#0B0B0B"/>
    <line x1="80" y1="470" x2="700" y2="470" stroke="#3a3a3a" stroke-width="1"/>
    <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="#F4F1EA" letter-spacing="6">HTN LAWYERS</text>
    <text x="80" y="520" font-family="Arial, sans-serif" font-size="26" fill="#C2A56B" letter-spacing="8">TRUST  ·  EXCELLENCE  ·  SERVICE</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: mark, left: 860, top: 125 }])
    .png()
    .toFile(out("og-image.png"));

}

console.log("Images generated in", OUT);
