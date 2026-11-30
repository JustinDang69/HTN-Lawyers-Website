// Post-build fix for static export + route groups (Next.js 16.4):
// segment-prefetch payloads are written as nested folders, e.g.
//   out/services/__next.!KGVuKQ/services/__PAGE__.txt
// but the client router requests the flat, dot-joined name:
//   out/services/__next.!KGVuKQ.services.__PAGE__.txt
// Without this step every prefetch 404s (navigation still works, but the
// console shows errors and client-side transitions fall back to full loads).
// This script writes the flat copies alongside the originals.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../out");
let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (!statSync(p).isDirectory() || name === "_next") continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(p)) {
        const rel = path.relative(p, file).split(path.sep).join(".");
        const target = path.join(dir, `${name}.${rel}`);
        if (!existsSync(target)) {
          copyFileSync(file, target);
          copied++;
        }
      }
    } else {
      walk(p);
    }
  }
}

walk(OUT);
console.log(`flatten-segments: wrote ${copied} prefetch file(s)`);
