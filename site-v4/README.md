# HTN Lawyers — website V4 (Varenn-inspired, black-led)

Current active website, redesigned from the archived V1 in `../site` per
`../docs/11-v4-varenn-direction.md`. Single office only (St Kilda Road Towers, 1 Queens Rd).
Local preview: `npm run build && npm run preview` → http://localhost:4610

Bilingual (English / Vietnamese) static website built with Next.js 16, TypeScript and Tailwind CSS 4.
Research, content inventory and the development report live in [`../docs`](../docs/).

## Requirements

- Node.js 20+ (built and tested with Node 24.17, npm 11.13)
- Chrome or Edge (only for `npm run screenshots`)

## Commands

```bash
npm install            # once
npm run dev            # live-reload development server → http://localhost:3000
npm run build          # static build → ./out  (demo mode: noindex + review notes)
npm run preview        # serve ./out with redirects → http://localhost:4610
npm run verify         # check ./out against docs/05-content-inventory.md, links, metadata
npm run screenshots    # full-page screenshots → ../docs/screenshots (needs `npm run preview`; or pass a URL: npm run screenshots -- https://htn-lawyers-demo.vercel.app)
npm run images         # regenerate optimised images from ../docs/assets/existing-site
npm run lint
```

Production build (indexable, review notes hidden):

```bash
# PowerShell
$env:NEXT_PUBLIC_DEMO="false"; npm run build
# bash
NEXT_PUBLIC_DEMO=false npm run build
```

Before a production launch, also remove the `X-Robots-Tag` header from `vercel.json`.

## Where to edit

| What | File |
|---|---|
| Names, titles, qualifications, offices, phones, emails, partner list | `content/firm.ts` |
| Intro statements, services, practice areas (EN + VI, verbatim) | `content/copy.ts` (top section) |
| Navigation and interface labels (EN + VI) | `content/copy.ts` (`ui`) |
| URLs, page titles, meta descriptions, demo flag | `lib/site.ts` |
| Colours, fonts, spacing tokens | `app/globals.css`, `lib/fonts.ts` |
| Page layouts | `components/pages/*.tsx` |
| Header / footer / mobile menu / language switch | `components/Site*.tsx`, `MobileMenu.tsx`, `LanguageSwitch.tsx` |
| Redirects from the old Google Sites URLs + headers | `vercel.json` (and `serve.json` for local preview) |
| Images | originals in `../docs/assets/existing-site`, processed by `scripts/optimize-images.mjs` into `public/images` |

Every string in `content/` that came from the old website carries its inventory ID
(e.g. `A-VI-3`). **Do not reword these without the firm's approval.** After editing,
run `npm run build && npm run verify`.

To add a photo that is currently a placeholder (e.g. Christopher Huynh): save the original as
`../docs/assets/existing-site/team-christopher-huynh.jpg`, add `"christopher-huynh"` to the `team`
list in `scripts/optimize-images.mjs`, run `npm run images`, and set `photo: "christopher-huynh"`
in `content/firm.ts`.

## Architecture notes

- `output: "export"` — the whole site is plain HTML/CSS/JS in `./out`; no server, database or API.
- English is the default at `/`; Vietnamese under `/vi/...`. Two root layouts (`app/(en)`, `app/(vi)`)
  give each language a correct `<html lang>`. `app/global-not-found.tsx` is the shared bilingual 404.
- `scripts/flatten-segments.mjs` runs after `next build` to work around a Next 16.4 static-export issue
  where client prefetch files are written to nested folders but requested by flat names.
- No contact form, analytics, cookies or third-party scripts. Google Maps loads only when a visitor
  clicks "Show map".
- The homepage hand-off from the courthouse photograph to Legal Services is continuously scroll-driven
  by the existing dependency-free motion controller. It fades the outgoing image to black, keeps an
  empty 288/384/480px pause, then reveals the building and copy in sequence. Reduced-motion users see
  all content immediately.

## Deployment (demo)

This folder is linked to the Vercel project `htn-lawyers-demo` (`.vercel/`, git-ignored).
Live demo: https://htn-lawyers-demo.vercel.app — redeploy with `vercel deploy --prod`.
Build settings (`npm ci` → `npm run build` → `out/`) are in `vercel.json`.
