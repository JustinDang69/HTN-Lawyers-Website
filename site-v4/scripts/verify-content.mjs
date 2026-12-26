// Verifies the static build in ./out against the Phase 1 content inventory.
//  - every inventoried string (intro, services, practice areas, team, offices)
//    appears verbatim on the pages of the matching language
//  - every internal link and image resolves to a built file
//  - each page has the right <html lang>, a title, a description,
//    hreflang alternates, and (demo) a noindex,nofollow robots tag
// Run after `npm run build`:  npm run verify
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "out");
const INVENTORY = path.resolve(root, "../docs/05-content-inventory.md");

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;|&#160;/g, " ");
const textOf = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<!-- -->/g, "")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();

function htmlFiles(dir) {
  const out = [];
  for (const f of readdirSync(dir)) {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) {
      if (f !== "_next") out.push(...htmlFiles(p));
    } else if (f.endsWith(".html")) out.push(p);
  }
  return out;
}

const pages = htmlFiles(OUT)
  .filter((p) => !/_not-found\.html$/.test(p))
  .map((p) => {
    const rel = "/" + path.relative(OUT, p).replace(/\\/g, "/").replace(/(index)?\.html$/, "");
    const url = rel === "/" ? "/" : rel.replace(/\/$/, "");
    const html = readFileSync(p, "utf8");
    return { file: p, url, html, text: textOf(html), vi: url === "/vi" || url.startsWith("/vi/") };
  });

let failures = 0;
const fail = (m) => {
  failures++;
  console.log("  ✗ " + m);
};
const ok = (m) => console.log("  ✓ " + m);

// ---------------------------------------------------------------- inventory
console.log("\nContent inventory (verbatim presence)");
const inv = readFileSync(INVENTORY, "utf8");
const enText = pages.filter((p) => !p.vi && p.url !== "/404").map((p) => p.text).join(" ");
const viText = pages.filter((p) => p.vi).map((p) => p.text).join(" ");
const viHome = pages.find((p) => p.url === "/vi");
const viHomeMain = textOf(viHome?.html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "");
const viHomeHeading = viHome?.html.match(/<h1\b[^>]*lang="en"[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
if (textOf(viHomeHeading).toUpperCase() !== "WE STAND FOR RIGHT.") fail("Vietnamese home: English editorial headline is missing or incorrect");
for (const phrase of ["Tiên phong dẫn đầu chất lượng và dịch vụ", "VỮNG CHUYÊN MÔN. TRỌN NIỀM TIN."]) {
  if (viHomeMain.split(phrase).length !== 2) fail(`Vietnamese home: expected one main-content occurrence of "${phrase}"`);
}
const checks = [];
for (const line of inv.split(/\r?\n/)) {
  const m = line.match(/^\| ((?:I|S|A)-(VI|EN)-\d+) \| (.+?) \| ☐ \|$/);
  if (m) checks.push({ id: m[1], lang: m[2], s: m[3].trim() });
}
// Team (T1–T6): VI title/qualifications and EN title/post-nominals
for (const line of inv.split(/\r?\n/)) {
  const m = line.match(/^\| (T\d) \| (.+?) \| (.+?) \| (.+?) \|/);
  if (!m) continue;
  checks.push({ id: `${m[1]}-name-vi`, lang: "VI", s: m[2].trim() });
  checks.push({ id: `${m[1]}-name-en`, lang: "EN", s: m[1] === "T1" ? "Nhan Thanh Huynh" : m[2].trim().replace(/^LS\s+/, "") });
  m[3].split(" · ").forEach((s, i) => checks.push({ id: `${m[1]}-vi${i}`, lang: "VI", s: s.trim() }));
  m[4].split(" · ").forEach((s, i) => checks.push({ id: `${m[1]}-en${i}`, lang: "EN", s: s.trim() }));
}
// Offices (C1, C3, C5, C7) and contact
for (const s of ["Trụ sở chính", "Văn phòng", "Tòa nhà St Kilda Road Towers"])
  checks.push({ id: "C-vi", lang: "VI", s });
for (const s of ["Head office", "Office", "St Kilda Road Towers"]) checks.push({ id: "C-en", lang: "EN", s });
for (const s of ["1800 866 888", "info@htnlawyers.com", "Suite 601, 1 Queens Rd, Melbourne VIC 3004", "Level 9, 308–320 City Rd, Southbank VIC 3006"])
  checks.push({ id: "C-both", lang: "BOTH", s });
// Brand
for (const s of ["Công Ty Luật", "HUỲNH THÀNH NHÂN", "Tiên phong dẫn đầu chất lượng và dịch vụ", "Các lĩnh vực hoạt động"])
  checks.push({ id: "B-vi", lang: "VI", s });
for (const s of ["OUR AREAS OF PRACTICE", "Trust · Excellence · Service", "WE STAND FOR RIGHT", "Contact Us", "Our Team"])
  checks.push({ id: "B-en", lang: "EN", s });

const obsoletePhones = ["0432 891 996", "0432891996", "0426 389 839", "0426389839", "61426389839", "61432891996"];
const htmlAt = (url) => pages.find((p) => p.url === url)?.html ?? "";
const sectionFor = (html, id) => html.match(new RegExp(`<section[^>]*aria-labelledby="${id}"[^>]*>([\\s\\S]*?)<\\/section>`))?.[1] ?? "";
const expectedServices = ["advice","documents","representation","litigation","dispute-resolution","appeals","service-of-documents","debt-recovery","injunctions","enforcement"];
const expectedPractice = ["criminal-law","civil-law","property-law","immigration-law","family-law","wills-and-estates","consumer-and-commercial-law","company-law","taxation-law","human-rights-law","employment-law","workcover-law"];
const sameOrder = (actual, expected) => actual.join(",") === expected.join(",");
for (const [home, services, practice, contact] of [["/", "/services", "/practice-areas", "/contact"], ["/vi", "/vi/dich-vu", "/vi/linh-vuc", "/vi/lien-he"]]) {
  const homeHtml = htmlAt(home);
  const serviceHtml = htmlAt(services);
  const actualServices = [...serviceHtml.matchAll(/id="([^"]+)" data-service="true"/g)].map(([, id]) => id);
  const homeServices = [...sectionFor(homeHtml, "services").matchAll(/href="([^"]+)"/g)].map(([, href]) => href);
  if (!sameOrder(actualServices, expectedServices) || !sameOrder(homeServices, expectedServices.map((id) => `${services}#${id}`)))
    fail(`${home}: canonical service list or anchor mismatch`);
  const homePractice = [...sectionFor(homeHtml, "practice").matchAll(/href="([^"]+)"/g)].map(([, href]) => href);
  const directory = htmlAt(practice).match(/<section data-practice-directory="true"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  const directoryPractice = [...directory.matchAll(/href="([^"]+)"/g)].map(([, href]) => href).filter((href) => href.startsWith(practice + "/"));
  if (!sameOrder(homePractice, expectedPractice.map((slug) => `${practice}/${slug}`)) || !sameOrder(directoryPractice, homePractice))
    fail(`${home}: canonical practice list mismatch`);
  for (const [url, html] of [[home, homeHtml], [contact, htmlAt(contact)]]) {
    for (const [id, query] of [["melbourne", "1%20Queens%20Rd"], ["southbank", "308%20City%20Rd"]]) {
      if ((html.match(new RegExp(`data-office="${id}"`, "g")) ?? []).length !== 2 || !html.includes(query))
        fail(`${url}: incorrect ${id} office or directions`);
    }
    if (!html.includes('src="/images/offices/southbank-city-road.webp"') || !html.includes("tel:1800866888") || !html.includes("mailto:info@htnlawyers.com"))
      fail(`${url}: missing office image, hotline or email`);
  }
  if (/cinematic-transition|data-transition-out|aria-labelledby="contact"/.test(homeHtml)) fail(`${home}: obsolete home transition or contact section`);
}
// Q1: the original marks are shown only in the working-relationships section
// (About page and, duplicated from the shared component, the homepage).
const aboutUrls = ["/about", "/vi/gioi-thieu"];
const partnerUrls = ["/", "/vi", ...aboutUrls];
for (const p of pages) {
  if (/id="partners"|data-partner-logo-review/.test(p.html) || /Our strategic partners|Đối tác chiến lược của chúng tôi/i.test(p.text))
    fail(`${p.url}: obsolete partner section or review mode`);
  if (!partnerUrls.includes(p.url) && /\/images\/partners\//.test(p.html))
    fail(`${p.url}: organisation logo outside About`);
}
for (const url of partnerUrls) {
  const page = pages.find((entry) => entry.url === url);
  const section = page?.html.match(/<section aria-labelledby="working-relationships"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  const logoIds = [...(section ?? "").matchAll(/<img\b[^>]+src="\/images\/partners\/SP(\d+)\.(?:jpe?g|png)"/g)].map((entry) => Number(entry[1]));
  if (logoIds.length !== 10 || logoIds.some((id, index) => id !== index + 1))
    fail(`${url}: expected the ten original logos in order`);
  const heading = textOf(section?.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? "");
  if (heading !== (url.startsWith("/vi") ? "Quan hệ đối tác" : "Working relationships")) fail(`${url}: incorrect working-relationships heading "${heading}"`);
  if (/<p[\s>]/.test(section ?? "") || /Organisations and service providers|Các cơ quan, tổ chức và đơn vị cung cấp dịch vụ/.test(section ?? ""))
    fail(`${url}: working-relationships introduction should be removed`);
  if (url === "/" || url === "/vi") {
    const html = page?.html ?? "";
    const iTeam = html.indexOf('aria-labelledby="team"');
    const iWr = html.indexOf('aria-labelledby="working-relationships"');
    const iFooter = html.indexOf("<footer");
    if (!(iTeam > 0 && iTeam < iWr && iWr < iFooter)) fail(`${url}: working relationships must follow the team section and precede the footer`);
    continue;
  }
  const disclaimer = url === "/about" ? "/disclaimer" : "/vi/mien-tru";
  const legal = htmlAt(disclaimer);
  const notice = disclaimer === "/disclaimer" ? "does not imply a formal partnership, sponsorship or endorsement" : "không hàm ý quan hệ đối tác chính thức, tài trợ hoặc bảo chứng";
  if (!legal.includes('id="organisation-marks"') || !legal.includes("Property Exchange Australia Ltd.") || !textOf(legal).includes(notice))
    fail(`${disclaimer}: missing standalone attribution or non-endorsement notice`);
  if (/Property Exchange Australia Ltd\.|does not imply a formal partnership/.test(textOf(section ?? ""))) fail(`${url}: obsolete in-section logo notice`);
}
// V5: "LS" (Luật sư) is Vietnamese-only — it must not appear before names on English pages.
for (const p of pages) if (!p.vi && /\bLS (Huỳnh|George|Mike)/.test(p.text)) fail(`${p.url}: Vietnamese "LS" title on an English page`);
for (const p of pages) {
  if (/href="[^"]*#organisation-marks"|Organisation marks and attribution|Biểu trưng và ghi nhận nhãn hiệu/.test(p.html))
    fail(`${p.url}: obsolete attribution link or label`);
  for (const phone of obsoletePhones) if (p.html.includes(phone)) fail(`${p.url}: obsolete telephone ${phone}`);
  if (/Review note|Ghi chú duyệt|Review draft|Bản thảo chờ duyệt|This page is reserved|Trang này dành cho/.test(p.text))
    fail(`${p.url}: public internal review notice`);
}
for (const route of ["/vi", "/vi/doi-ngu"]) {
  const main = textOf(htmlAt(route).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "");
  if (/\bLS\.?\s+(George|Mike)/.test(main) ||
      !["LS Huỳnh Thành Nhân", "George G Ghobrial", "Mike Tran"].every((name) => main.includes(name)))
    fail(`${route}: Vietnamese staff name mismatch`);
}

// Staff updates (Dec 2026): names, titles and own portraits on EN/VI home and team pages
const LSE = { en: "Legal Solutions Engineer", vi: "Kỹ sư Giải pháp Pháp lý" };
const lawClerk = { en: "Law Clerk", vi: "Trợ lý Pháp lý" };
const staffChecks = [
  ["Alan Le", "alan-le", LSE], ["Tristan Tran", "tristan-tran", LSE], ["Justin Dang", "justin-dang-v2", LSE],
  ["Tim Nguyen", "tim-nguyen-v3", { en: "Solutions Engineer Intern", vi: "Thực tập sinh Kỹ sư Giải pháp" }],
  ["Vincent Duong", "vincent-duong", lawClerk],
  ["Lee Tran", "lee-tran", lawClerk],
  ["Queenie Doan", "queenie-doan", lawClerk],
  ["Henry Nguyen", "henry-nguyen", { en: "Business Development Manager", vi: "Quản lý Phát triển Kinh doanh" }],
];
for (const route of ["/", "/our-team", "/vi", "/vi/doi-ngu"]) {
  const lang = route.startsWith("/vi") ? "vi" : "en";
  const main = htmlAt(route).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  const mainText = textOf(main);
  for (const [name, slug, titles] of staffChecks) {
    const img = main.match(new RegExp(`<img[^>]*src="/images/team/${slug}-800\.webp"[^>]*>`))?.[0] ?? "";
    if (!mainText.includes(name) || !img || !img.includes(name)) fail(`${route}: ${name} name or portrait missing/mismatched`);
    // the title must sit directly after the name (card markup: name element, then title)
    const afterName = mainText.slice(mainText.indexOf(name) + name.length).trimStart();
    if (!afterName.toLowerCase().startsWith(titles[lang].toLowerCase())) fail(`${route}: ${name} should be followed by "${titles[lang]}"`);
  }
  if (/Huy T Nguyen|Office Admin|Admin Văn phòng|huy-t-nguyen/.test(main) || /Huy T Nguyen|huy-t-nguyen/.test(htmlAt(route))) fail(`${route}: outdated staff name or title remains`);
  if (/\bLS\.?\s+(?:Vincent Duong|Lee Tran|Queenie Doan)\b/.test(mainText)) fail(`${route}: law clerks must not carry the LS prefix`);
  const order = ["George G Ghobrial", "Mike Tran", "Christopher Huynh", "Henry Nguyen", "Vincent Duong", "Lee Tran", "Queenie Doan", "Justin Dang", "Alan Le", "Tristan Tran", "Tim Nguyen"];
  const imgPos = order.map((n) => main.search(new RegExp(`alt="(Portrait of|Ảnh chân dung) ${n}"`)));
  if (imgPos.some((p, i) => p < 0 || (i && p <= imgPos[i - 1]))) fail(`${route}: staff order differs from the approved order`);
}

let passed = 0;
for (const c of checks) {
  const targets = c.lang === "BOTH" ? [enText, viText] : c.lang === "VI" ? [viText] : [enText];
  if (targets.every((t) => t.includes(c.s))) passed++;
  else fail(`${c.id} (${c.lang}) missing: "${c.s}"`);
}
ok(`${passed}/${checks.length} inventory strings found verbatim`);

// ---------------------------------------------------------------- links & assets
console.log("\nInternal links and assets");
const exists = (u) => {
  const clean = decodeURI(u.split("#")[0].split("?")[0]);
  if (clean === "" || clean === "/") return existsSync(path.join(OUT, "index.html"));
  const p = path.join(OUT, clean);
  return existsSync(p) || existsSync(p + ".html") || existsSync(path.join(p, "index.html"));
};
let links = 0;
const seen = new Set();
for (const p of pages) {
  for (const m of p.html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const u = m[1];
    if (u.startsWith("//") || seen.has(u)) continue;
    seen.add(u);
    links++;
    if (!exists(u)) fail(`${p.url}: broken ${u}`);
  }
  for (const m of p.html.matchAll(/srcSet="([^"]+)"/gi))
    for (const part of m[1].split(",")) {
      const u = part.trim().split(" ")[0];
      if (!seen.has(u)) {
        seen.add(u);
        links++;
        if (!exists(u)) fail(`${p.url}: broken srcset ${u}`);
      }
    }
}
ok(`${links} unique internal URLs checked`);

// ---------------------------------------------------------------- page meta
console.log("\nPage metadata");
const draftMetadata = new Set();
let practiceDetails = 0;
for (const p of pages) {
  if (p.url === "/404") continue;
  const lang = p.html.match(/<html[^>]*lang="([^"]+)"/)?.[1];
  const want = p.vi ? "vi" : "en-AU";
  if (lang !== want) fail(`${p.url}: html lang=${lang}, expected ${want}`);
  if (!/<title>[^<]+<\/title>/.test(p.html)) fail(`${p.url}: no <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(p.html)) fail(`${p.url}: no description`);
  if (!/hrefLang="vi"/i.test(p.html) || !/hrefLang="en"/i.test(p.html)) fail(`${p.url}: missing hreflang`);
  const detail = p.url.match(/^\/(practice-areas|vi\/linh-vuc)\/([^/]+)$/);
  if (detail) {
    practiceDetails++;
    const demo = process.env.NEXT_PUBLIC_DEMO !== "false";
    const hasDraft = p.html.includes('data-review-status="principal-review"');
    if (hasDraft !== demo) fail(`${p.url}: wrong practice draft visibility for this build`);
    if (demo) {
      const faqCount = (p.html.match(/<summary(?:\s|>)/g) ?? []).length;
      if (faqCount < 2 || faqCount > 4) fail(`${p.url}: expected 2–4 FAQ entries`);
      const description = p.html.match(/<meta name="description" content="([^"]+)"/)?.[1];
      if (!description || draftMetadata.has(description)) fail(`${p.url}: missing or duplicate practice description`);
      draftMetadata.add(description);
    }
    const other = `/${p.vi ? "practice-areas" : "vi/linh-vuc"}/${detail[2]}`;
    const hasCounterpart = exists(other);
    const expectedSwitch = other;
    const hreflang = p.vi ? "en" : "vi";
    const switchLinks = [...p.html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag).filter((tag) => tag.includes(`hrefLang="${hreflang}"`));
    if (switchLinks.length !== 3 || switchLinks.some((tag) => !tag.includes(`href="${expectedSwitch}"`))) {
      fail(`${p.url}: incorrect language switch`);
    }
    if (!hasCounterpart) fail(`${p.url}: no matching language counterpart`);
    if (p.html.includes(`rel="alternate" hrefLang="${hreflang}"`) !== hasCounterpart) fail(`${p.url}: incorrect metadata alternate`);
  }
  if (process.env.NEXT_PUBLIC_DEMO !== "false" && !/<meta name="robots" content="noindex, nofollow/.test(p.html))
    fail(`${p.url}: missing noindex,nofollow`);
  if ((p.html.match(/<h1[\s>]/g) || []).length !== 1) fail(`${p.url}: expected exactly one <h1>`);
  if (/<img(?![^>]*\balt=)[^>]*>/.test(p.html)) fail(`${p.url}: <img> without alt`);
  if (/lorem|ipsum|TODO|placeholder text/i.test(p.text)) fail(`${p.url}: placeholder text found`);
}
if (practiceDetails !== 30) fail(`Expected 30 practice detail pages, found ${practiceDetails}`);
ok(`${pages.length} pages checked (${pages.filter((p) => p.vi).length} Vietnamese)`);

console.log(failures ? `\n${failures} problem(s) found.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
