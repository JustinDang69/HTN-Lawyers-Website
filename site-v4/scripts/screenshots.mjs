// Full-page screenshots using a locally installed Chrome/Edge, driven over the
// Chrome DevTools Protocol with true device emulation (headless Chrome cannot
// size a *window* below ~500px, so mobile widths must be emulated).
// No extra dependencies: uses Node's built-in fetch + WebSocket (Node 22+).
//
// Usage:  npm run preview            (in another terminal)
//         node scripts/screenshots.mjs [baseUrl] [prefix]
// Output: ../docs/screenshots/<prefix><name>.jpg
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(root, "../../docs/screenshots-v5");
const BASE = process.argv[2] ?? "http://localhost:4610";
const PREFIX = process.argv[3] ?? "";
const browsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const BROWSER = browsers.find((b) => existsSync(b));
if (!BROWSER) throw new Error("No Chrome/Edge found");

const shots = [
  ["desktop-1440-home-en", 1440, "/"],
  ["desktop-1440-home-vi", 1440, "/vi"],
  ["desktop-1920-home-en", 1920, "/"],
  ["desktop-1440-services-en", 1440, "/services"],
  ["desktop-1440-practice-areas-vi", 1440, "/vi/linh-vuc"],
  ["desktop-1440-team-en", 1440, "/our-team"],
  ["desktop-1440-about-vi", 1440, "/vi/gioi-thieu"],
  ["desktop-1440-contact-en", 1440, "/contact"],
  ["tablet-768-home-en", 768, "/"],
  ["tablet-768-team-vi", 768, "/vi/doi-ngu"],
  ["mobile-390-home-en", 390, "/"],
  ["mobile-390-home-vi", 390, "/vi"],
  ["mobile-375-services-vi", 375, "/vi/dich-vu"],
  ["mobile-375-team-en", 375, "/our-team"],
  ["mobile-390-contact-vi", 390, "/vi/lien-he"],
  ["mobile-375-about-en", 375, "/about"],
  ["desktop-1440-404", 1440, "/no-such-page", true],
  ["desktop-1440-contact-vi", 1440, "/vi/lien-he"],
  ["desktop-1440-services-vi", 1440, "/vi/dich-vu"],
  ["mobile-390-team-vi", 390, "/vi/doi-ngu"],
];

const PORT = 9333;
const profile = path.join(os.tmpdir(), "htn-shots-cdp");
const chrome = spawn(
  BROWSER,
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "about:blank"],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    target = list.find((t) => t.type === "page");
  } catch {}
}
if (!target) throw new Error("Could not connect to Chrome");

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");
mkdirSync(OUT, { recursive: true });

for (const [name, width, url, viewportOnly] of shots) {
  const mobile = width < 768;
  await send("Emulation.setDeviceMetricsOverride", { width, height: mobile ? 844 : 900, deviceScaleFactor: 1, mobile });
  await send("Page.navigate", { url: BASE + url + (url.includes("?") ? "&" : "?") + "capture" });
  await sleep(1500);
  // Scroll through the page so lazy images load, then return to top.
  await send("Runtime.evaluate", {
    awaitPromise: true,
    expression: `(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}scrollTo(0,0);await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));await document.fonts.ready;})()`,
  });
  await sleep(300);
  const { result } = await send("Runtime.evaluate", { expression: "document.documentElement.scrollHeight" });
  const height = viewportOnly ? 900 : result.value;
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: !viewportOnly,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  await sharp(Buffer.from(shot.data, "base64"))
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT, `${PREFIX}${name}.jpg`));
  console.log(`${PREFIX}${name}.jpg  ${width}x${height}`);
}

ws.close();
chrome.kill();
await sleep(500);
try {
  rmSync(profile, { recursive: true, force: true });
} catch {}
