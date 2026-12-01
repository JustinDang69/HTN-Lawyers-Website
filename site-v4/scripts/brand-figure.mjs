// Usage: node scripts/brand-figure.mjs ../docs/assets/existing-site/logo-htn-lawyers-full-lockup.png public/images/brand/lockup-figure.png 0.65 1.35 0.8
// Lady Justice figure: 2x lanczos from the original lockup art, gentle contrast lift,
// partial gold tone (T) over the original neutral tone, light unsharp mask.
import sharp from "sharp";
const [,, src, outFile, T = "0.55", C = "1.3", G = "0.85"] = process.argv;
const crop = await sharp(src).extract({ left: 265, top: 114, width: 304, height: 408 }).png().toBuffer();
const trimmed = await sharp(crop).trim().png().toBuffer();
const m = await sharp(trimmed).metadata();
const W = m.width * 2, H = m.height * 2;
const { data } = await sharp(trimmed).resize({ width: W, height: H, kernel: "lanczos3" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
let mn = 255, mx = 0;
for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 200) { const L = (data[i] + data[i + 1] + data[i + 2]) / 3; mn = Math.min(mn, L); mx = Math.max(mx, L); }
const out = Buffer.alloc(data.length);
const lo = [70, 56, 30], hi = [242, 224, 176];
for (let i = 0; i < data.length; i += 4) {
  let L = ((data[i] + data[i + 1] + data[i + 2]) / 3 - mn) / (mx - mn);
  L = Math.min(1, Math.max(0, (L - 0.5) * +C + 0.55));
  L = Math.pow(L, +G);
  for (let c = 0; c < 3; c++) {
    const gold = lo[c] + (hi[c] - lo[c]) * L;
    const grey = 40 + 200 * L;
    out[i + c] = Math.round(grey * (1 - +T) + gold * +T);
  }
  out[i + 3] = data[i + 3];
}
await sharp(out, { raw: { width: W, height: H, channels: 4 } }).sharpen({ sigma: 0.8, m1: 0.8, m2: 1.6 }).png({ compressionLevel: 9 }).toFile(outFile);
