<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# HTN Lawyers — Codex working context

- `site-v4/` is the only active website. Never build or deploy `../site/` (rejected V1).
- **ALL CHANGES APPLY TO BOTH LANGUAGES BY DEFAULT, UNLESS EXPLICITLY MARKED AS ONLY VIETNAMESE OR ONLY ENGLISH.** Scope language-specific changes in shared components and CSS to the named locale. Verify both versions after implementation.
- Demo target: `https://htn-lawyers-demo.vercel.app/`; this directory is linked to Vercel project `htn-lawyers-demo`.
- Preserve the approved black-led, Varenn-inspired design, bilingual routing and official hotline `1800 866 888`. The approved offices are St Kilda Road Towers (head office) and Southbank. Keep both in `content/firm.ts`. Do not restore the removed `15 / 6 / 3` statistics or old phone numbers.
- Do not redo research or redesign approved content, typography, imagery, layout, or unrelated animation.
- Let the courthouse image flow directly into the office panels. The special scroll transition and black spacer were removed. Other reveals, parallax and reduced-motion support remain.
- Practice detail pages are generated from `content/practice.ts` under `/practice-areas/[slug]` and `/vi/linh-vuc/[slug]`. Keep the original titles in `content/copy.ts`. Confirm locale coverage and counterpart routes when editing the lists.
- Both languages display 12 primary areas on the homepage and directory. Three companion topics retain matching EN/VI routes, linked under Civil Law and Human Rights. All 30 details use locale-specific draft prose and metadata only in demo builds. Keep principal review internal and preserve the general legal information notice.
- Both homepages and Services pages use the ten service entries in `content/services.ts`; homepage entries link to the matching anchors. English displays Nhan Thanh Huynh and uses Solicitor for George G Ghobrial and Mike Tran.
- Keep demo indexing blocked: `vercel.json` must retain `X-Robots-Tag: noindex, nofollow`.
- Use Source Serif 4 for editorial type and Inter for body and UI copy. Keep `font-brand` (Cormorant Garamond) on the approved HTN Lawyers wordmarks. Check 320 px and Vietnamese uppercase accents when adjusting display type.
- On both homepages, keep section 04's heading before `PrincipalPortrait` and the profile details after it in DOM order. Use the shared `PrincipalPortrait` sizing for the Home and Team profiles. Keep the mobile menu at explicit viewport height inside the sticky header.
- See `../docs/19-final-visual-refinements.md` for the latest bilingual QA matrix and rollback point. Official-release items are tracked in `../docs/17-comprehensive-principal-feedback.md` and `../docs/18-domain-migration-checklist.md`.
- Both About pages use the approved grid of ten original marks. Keep non-endorsement and PEXA attribution on the standalone Disclaimer pages without a dedicated navigation link. Proprietor permissions were not independently verified. See `../docs/16-partner-logo-audit.md`.
- Validate changes with `npm run lint`, `npm run build`, and `npm run verify`; visually inspect EN/VI at desktop and mobile sizes.
- The project root currently has no Git repository. Create a focused source snapshot under `../archive/` before material edits. The transition handover snapshot is `../archive/codex-transition-rollback-20261130-142448/`.
