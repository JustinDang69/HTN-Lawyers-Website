# 05 — Content Migration Inventory

**Source:** https://www.htnlawyers.com/ (Google Sites), crawled 27 Nov 2026.
**Rule:** Everything below is copied **verbatim** from the live site — wording, capitalisation, punctuation, diacritics and spacing quirks (e.g. `Luật tài sản nhà đất/ trí tuệ`) are intentionally preserved. Nothing has been rewritten, translated, summarised or added.
**Raw evidence:** full text extracts of each page are in [research/raw-extracts/](research/raw-extracts/).

Each item has an ID so it can be ticked off during migration (Phase 3) and QA (Phase 4).
Status column: `☐` = not yet migrated. Language: **VI** = Vietnamese, **EN** = English.

---

## 1. Page and URL inventory

| ID | URL | `<title>` / og:title | Meta description | Primary language | Content |
|---|---|---|---|---|---|
| P1 | `/` (also served at `/home`) | `HTN LAWYERS` | none | VI (but `<html lang="en-US">`) | Hero, firm intro, legal services, practice areas, team, two offices + maps, strategic partners |
| P2 | `/home/english` | `HTN LAWYERS - English` | none | EN | Services statement, areas of practice, technology statement |
| P3 | `/home/our-team` | `HTN LAWYERS - Our Team` | none | EN (names in VI) | Six team members with English titles and post-nominals |
| P4 | `/home/contact-us` | `HTN LAWYERS - Contact Us` | none | EN/VI | Melbourne office only + map |

Domain behaviour (observed):
- `htnlawyers.com` → 301 → `http://www.htnlawyers.com` (note: redirects to **http**, not https).
- `www.htnlawyers.com` → Google Sites (`ghs.googlehosted.com`).
- No `robots.txt`, no `sitemap.xml` (both 404). No canonical tags. No meta descriptions. No structured data. No analytics tag detected.
- Site-wide: Google Sites search box, "Report abuse" footer link, Instagram-style floating icon bottom-left (Google Sites UI — not firm content).

**Navigation (all pages):** `Home` · `English` · `Our Team` · `Contact Us`

---

## 2. Brand content (all pages)

| ID | Item | Verbatim | Where | Status |
|---|---|---|---|---|
| B1 | Site / firm name (header) | `HTN LAWYERS` | Header, all pages | ☐ |
| B2 | Tagline (inside logo image) | `Trust   Excellence   Service` | Logo lockup image | ☐ |
| B3 | Emblem slogan (inside image) | `WE STAND FOR RIGHT` | Emblem image (P1, P2) | ☐ |
| B4 | Vietnamese firm name (hero) | `Công Ty Luật` / `HUỲNH THÀNH NHÂN` | P1 hero (two H2s; "Công Ty Luật" set in script font) | ☐ |
| B5 | Vietnamese slogan | `Tiên phong dẫn đầu chất lượng và dịch vụ` | P1 hero | ☐ |

---

## 3. Firm introduction / company statements

There is **no "About" or history content** on the existing site (no founding year, no history, no mission statement). The only firm-description content is:

### 3.1 Vietnamese — P1 (homepage)

| ID | Verbatim | Status |
|---|---|---|
| I-VI-1 | Công ty Luật Huỳnh Thành Nhân đầu tư công nghệ chuyển đổi số, công nghệ chuỗi khối và trí tuệ nhân tạo giúp bảo vệ môi trường, giảm thiểu chi phí, đảm bảo an ninh, bảo mật, tiện lợi, nhanh chóng và hiệu quả cho Quý khách hàng. | ☐ |
| I-VI-2 | Quý khách hàng của Công ty có thể gặp mặt với Luật sư, nhận tư vấn dịch vụ, ký kết thỏa thuận hợp đồng, truy cập thông tin tài liệu cá nhân hoàn toàn bằng các giao diện số, mọi lúc mọi nơi. | ☐ |
| I-VI-3 | Công ty Luật Huỳnh Thành Nhân sử dụng công nghệ dữ liệu lớn, dữ liệu nhỏ, kết nối trực tiếp các nền tảng số từ các cơ quan chức năng như Tòa án Bang Victoria, Sở địa chính, Văn phòng Đăng ký đất đai, Trung tâm đo đạc bản đồ, Sở tài chính chứng khoán, vv nhằm nâng cao năng lực dịch vụ. | ☐ |

### 3.2 English — P2 (/home/english)

| ID | Verbatim | Status |
|---|---|---|
| I-EN-1 | At HTN Lawyers, we provide legal services, legal advice, legal documents drafting, legal representation, litigation and advocacy, dispute resolution, appeal intervention and prosecution services, service of legal documents, debts recovery, injunction applications and court orders execution. | ☐ |
| I-EN-2 | HTN Lawyers invests and implements digitalisation technologies, blockchain technology, artificial intelligence technology, small data technology, cloud storage, electronic signatures and smart contracts to help save the environment, reduce costs, ensure security, maximise convenience, timely and best quality services for our clients. | ☐ |

> ⚠ The VI and EN statements are **not translations of each other** (see §9). Both must be kept as-is unless the firm approves changes.

---

## 4. Legal services (service types)

Implementation update on 30 November 2026: the source's general “Legal services” phrase serves as the heading. The ten specific English services and their Vietnamese translations are canonical in `site-v4/content/services.ts`. Both languages retain the original Vietnamese category concepts and present the same ten entries.

### 4.1 Vietnamese — P1 heading list (H2s, each prefixed with the `ᐁ` glyph)

| ID | Verbatim | Status |
|---|---|---|
| S-VI-1 | Dịch vụ Pháp lý | ☐ |
| S-VI-2 | Kiện tụng Bào chữa | ☐ |
| S-VI-3 | Can thiệp Pháp chế | ☐ |
| S-VI-4 | Tống đạt Thu hồi | ☐ |
| S-VI-5 | Cưỡng chế Thi hành án | ☐ |

These are headings only — there is no descriptive text under any of them on the live site. (The `ᐁ` glyph is decorative and need not be migrated.)

### 4.2 English — P2

Expressed as one sentence (I-EN-1 above), not as a list.

---

## 5. Practice areas

Current website: both homepage and directory display the 12 main areas below. The three additional English topics retain their detail routes and have Vietnamese counterparts on the demo. Transport Accident and Personal Injury are linked from Civil Law, and Administrative Law from Human Rights.

### 5.1 Vietnamese — P1, heading `Các lĩnh vực hoạt động` (12 items)

| ID | Verbatim | Status |
|---|---|---|
| A-VI-1 | Luật hình sự | ☐ |
| A-VI-2 | Luật dân sự | ☐ |
| A-VI-3 | Luật tài sản nhà đất/ trí tuệ | ☐ |
| A-VI-4 | Luật di trú quốc tịch | ☐ |
| A-VI-5 | Luật hôn nhân gia đình | ☐ |
| A-VI-6 | Luật di chúc thừa kế | ☐ |
| A-VI-7 | Luật thương mại tiêu dùng | ☐ |
| A-VI-8 | Luật công ty doanh nghiệp | ☐ |
| A-VI-9 | Luật thuế/ quỹ hưu trí | ☐ |
| A-VI-10 | Luật nhân quyền | ☐ |
| A-VI-11 | Luật lao động | ☐ |
| A-VI-12 | Luật bảo hiểm tai nạn lao động | ☐ |

### 5.2 English — P2, heading `OUR AREAS OF PRACTICE` (15 items)

| ID | Verbatim | Status |
|---|---|---|
| A-EN-1 | Criminal law | ☐ |
| A-EN-2 | Civil law | ☐ |
| A-EN-3 | Property law | ☐ |
| A-EN-4 | Immigration law | ☐ |
| A-EN-5 | Family and divorce law | ☐ |
| A-EN-6 | Wills and estate law | ☐ |
| A-EN-7 | Consumer and Commercial law | ☐ |
| A-EN-8 | Company law | ☐ |
| A-EN-9 | Taxation law | ☐ |
| A-EN-10 | Human Rights law | ☐ |
| A-EN-11 | Employment law | ☐ |
| A-EN-12 | WorkCover law | ☐ |
| A-EN-13 | Transport Accident law | ☐ |
| A-EN-14 | Personal Injury law | ☐ |
| A-EN-15 | Administrative law | ☐ |

### 5.3 VI ↔ EN alignment (for review only — not content)

| VI | Closest EN | Note |
|---|---|---|
| Luật hình sự | Criminal law | aligned |
| Luật dân sự | Civil law | aligned |
| Luật tài sản nhà đất/ trí tuệ | Property law | VI also covers intellectual property ("trí tuệ"); EN does not |
| Luật di trú quốc tịch | Immigration law | VI also covers citizenship ("quốc tịch") |
| Luật hôn nhân gia đình | Family and divorce law | aligned |
| Luật di chúc thừa kế | Wills and estate law | aligned |
| Luật thương mại tiêu dùng | Consumer and Commercial law | aligned |
| Luật công ty doanh nghiệp | Company law | aligned |
| Luật thuế/ quỹ hưu trí | Taxation law | VI also covers superannuation ("quỹ hưu trí") |
| Luật nhân quyền | Human Rights law | aligned |
| Luật lao động | Employment law | aligned |
| Luật bảo hiểm tai nạn lao động | WorkCover law | aligned |
| — | Transport Accident law | **no VI equivalent** |
| — | Personal Injury law | **no VI equivalent** |
| — | Administrative law | **no VI equivalent** |

---

## 6. Team profiles

Two versions exist: Vietnamese titles/qualifications on P1, English titles/post-nominals on P3. Display order differs between pages.

The principal approved **Nhan Thanh Huynh** for English display. The Vietnamese name remains Huỳnh Thành Nhân. George G Ghobrial and Mike Tran both use **Solicitor** in English.

| ID | Name (verbatim) | VI title & qualifications (P1) | EN title & post-nominals (P3) | Photo | Order P1 / P3 |
|---|---|---|---|---|---|
| T1 | LS Huỳnh Thành Nhân | Giám đốc/ Chánh Văn phòng · Cử nhân Thương mại · Thạc sĩ Thương mại · Tiến sĩ Luật sư · Cao học Đào tạo Hành nghề Luật sư | Director/ Principal Solicitor · BCom MCom JD GDLP | `team-huynh-thanh-nhan.jpg` | 1 / 1 |
| T2 | George G Ghobrial | Luật sư · Cử nhân Thương mại · Thạc sĩ Thương mại · Cử nhân Luật · Cao học Đào tạo Hành nghề Luật sư | Solicitor · BCom MCom LLB GDLP | `team-george-g-ghobrial.jpg` | 2 / 2 |
| T3 | Mike Tran | Luật sư · Cử nhân KH XHNV · Cử nhân Luật | Solicitor · BArts LLB | `team-mike-tran.jpg` | 3 / 3 |
| T4 | Christopher Huynh | Chuyển nhượng viên · Cao đẳng Nâng cao Luật Công chứng | Conveyancer · Adv Dip Conveyancing | **not downloaded** (see §8) | 4 / 5 |
| T5 | Henry Nguyen | Quản lý Phát triển Kinh doanh · Cử nhân QTKD | Business Development Manager · BBus | `team-huy-t-nguyen.jpg` | 5 / 6 |
| T6 | Justin Dang | Kỹ sư Giải pháp Pháp lý · Cao đẳng Kinh doanh | Legal Solutions Engineer · DipBus | `docs/assets/approved-staff/team-justin-dang.png` (approved 10 Dec 2026) | 6 / 4 |

Notes:
- The original Vietnamese source prefixed three names with LS. The latest instruction removes it from George and Mike on the Vietnamese homepage and team page. It remains on the principal’s Vietnamese name.
- No biographies, practice-area allocations, languages spoken, admission dates, phone/email per person, or LinkedIn links exist on the current site.

---

## 7. Offices and contact details

Current website: the principal restored Southbank. Head office is St Kilda Road Towers, Suite 601, 1 Queens Rd, Melbourne VIC 3004. Southbank is Level 9, 308–320 City Rd, Southbank VIC 3006. Both use **1800 866 888** and **info@htnlawyers.com**. The table records source history.

| ID | Field | Office 1 — Melbourne | Office 2 — Southbank |
|---|---|---|---|
| C1 | Office name (VI, P1) | Văn phòng HTN Lawyers Melbourne | Văn phòng HTN Lawyers Southbank |
| C2 | Office name (EN, P4) | HTN Lawyers Melbourne | *not on Contact page* |
| C3 | Phone | 0426 389 839 | 0432 891 996 |
| C4 | Email | info@htnlawyers.com | info@htnlawyers.com |
| C5 | Building (VI, P1) | Tòa nhà St Kilda Road Towers | Tòa nhà Melbourne by Peppers |
| C6 | Building (EN, P4) | St Kilda Road Towers | — |
| C7 | Address | Suite 601, 1 Queens Rd, Melbourne VIC 3004 | Level 9, 308-320 City Rd, Southbank VIC 3006 |
| C8 | Website line | www.htnlawyers.com | www.htnlawyers.com |
| C9 | Map embed | Google Maps, centre -37.835891,144.973816, pin -37.835768,144.973876, zoom 17 | Google Maps, centre -37.827165,144.958478, query "308 City Rd, Southbank VIC 3006", zoom 17 |
| C10 | Office photo | `office-st-kilda-road-towers.png` (HTN logo overlaid) | `office-southbank-city-road.jpg` (HTN logo + emblem overlaid) — *assumed to be Southbank; confirm* |

Section headings: `Contact Us` (P1 and P4).

No opening hours, ABN, ACN, fax, postal address, social media links, parking/transport notes, or booking link exist on the current site.

---

## 8. Strategic partners (P1, heading `Đối tác chiến lược của chúng tôi`)

Ten logos, displayed in this order (no captions, no links):

| ID | Logo | Asset |
|---|---|---|
| SP1 | High Court of Australia | not downloaded |
| SP2 | Federal Court of Australia | not downloaded |
| SP3 | Family Court of Australia | not downloaded |
| SP4 | Supreme Court of Victoria | not downloaded |
| SP5 | County Court Victoria | `partner-logo-county-court-victoria.png` |
| SP6 | Sheriff's Office Victoria | `partner-logo-sheriffs-office-victoria.jpg` |
| SP7 | Victoria Police | not downloaded |
| SP8 | PEXA | not downloaded |
| SP9 | LEAP | not downloaded |
| SP10 | "Interpreter Translator" badge (NAATI-style) | not downloaded |

> ⚠ **Requires a decision before migration** — see [08-open-questions.md](08-open-questions.md) Q1. Courts, the Sheriff's Office and Victoria Police are public bodies, not commercial partners, and their insignia (several use the Commonwealth or Royal coat of arms) are subject to usage restrictions. We will not migrate this section until the firm confirms.

---

## 9. Media asset catalogue

Stored in [assets/existing-site/](assets/existing-site/). Exact duplicates (the same file used on several pages) are in `_duplicates/`.

| File | Px | Description | Used on | Quality / notes |
|---|---|---|---|---|
| `logo-mark-lady-justice.png` | 500×499 | Lady Justice illustration, olive/grey on transparent | Header icon + favicon, all pages | Good. Transparent PNG. Raster only. |
| `logo-htn-lawyers-full-lockup.png` | 841×840 | Lady Justice + "HTN LAWYERS" (gold serif) + rule + "Trust Excellence Service" | P1 hero | Raster only; gold on transparent. **Vector (SVG/AI/EPS) needed.** |
| `emblem-we-stand-for-right.png` | 489×480 | Laurel wreath + scales + arrow, "WE STAND FOR RIGHT", gold | P1, P2 | Raster only. Vector needed. |
| `team-huynh-thanh-nhan.jpg` | 1280×1280 | B/W headshot, suit | P1, P3 | Good. |
| `team-george-g-ghobrial.jpg` | 1280×1280 | B/W headshot, tight crop | P1, P3 | **Low quality** — upscaled/pixelated, busy background. Re-shoot recommended. |
| `team-mike-tran.jpg` | 876×876 | B/W headshot, suit, glasses | P1, P3 | Good; smaller source. |
| `team-huy-t-nguyen.jpg` | 1280×1280 | B/W headshot, suit | P1, P3 | Good. |
| `team-justin-dang.jpg` | 1280×1280 | B/W headshot, open collar | P1, P3 | Good; less formal attire than others. |
| `office-st-kilda-road-towers.png` | 1280×840 | St Kilda Road Towers entrance, colour, HTN logo overlaid bottom-left and emblem bottom-right | P1 | Overlaid logos are baked in — **a clean original without overlays is needed**. 1.8 MB PNG. |
| `office-southbank-city-road.jpg` | 1280×864 | Southbank streetscape/towers, colour, HTN logo + emblem overlaid | P1 | Same — need clean original. |
| `partner-logo-county-court-victoria.png` | 1200×584 | County Court Victoria logo | P1 | See §8. |
| `partner-logo-sheriffs-office-victoria.jpg` | 672×655 | Sheriff's Office Victoria badge | P1 | See §8. |

**Not downloaded** (Google's image server began returning 403 during the crawl; they are visible on the live site and should be exported from the Google Sites editor / original files by the firm):
- Christopher Huynh headshot (B/W, suit).
- 8 partner logos (SP1–SP4, SP7–SP10).
- P2 imagery: gavel-and-document desk photo (appears to be stock) and one further image.
- P4 image (one).
- Homepage section backgrounds: dark desk/laptop/notebook/coffee photo behind services, dark legal-document/gavel photo behind the intro (CSS backgrounds; appear to be stock).

---

## 10. Functionality inventory

| ID | Function | Current implementation | Migration requirement |
|---|---|---|---|
| F1 | Navigation | Google Sites top nav, mobile hamburger | Rebuild |
| F2 | Site search | Google Sites built-in search | Not needed for a ~10-page site (recommend drop — confirm) |
| F3 | Maps | 2 × Google Maps iframe embeds | Keep (or click-to-load / link-out for performance & privacy) |
| F4 | Phone / email | **Plain text — not clickable** (`tel:`/`mailto:` links absent) | Make clickable |
| F5 | Contact / enquiry form | **None** | Decision required (Q6) |
| F6 | Language switching | Separate "English" page in nav | Proper bilingual routing |
| F7 | Analytics | None detected | Decision required (Q9) |
| F8 | Email hosting | Microsoft 365 (MX → `htnlawyers-com.mail.protection.outlook.com`, SPF Outlook) | **Must not be disturbed at launch** |
| F9 | DNS | Google Cloud DNS (`ns-cloud-c*.googledomains.com`); apex A record `198.49.23.145` (forwarding service) | Changes only at Phase 5, with approval |

---

## 11. Migration checklist summary

| Group | Items | Count |
|---|---|---|
| Pages / URLs | P1–P4 | 4 |
| Brand strings | B1–B5 | 5 |
| Intro statements | I-VI-1–3, I-EN-1–2 | 5 |
| Service types (VI) | S-VI-1–5 | 5 |
| Practice areas | A-VI-1–12, A-EN-1–15 | 27 |
| Team members | T1–T6 (× VI + EN fields) | 6 |
| Office/contact fields | C1–C10 × 2 offices | 20 |
| Strategic partners | SP1–SP10 | 10 (pending decision) |
| Media assets | 12 downloaded + ~14 outstanding | 26 |
| Functions | F1–F9 | 9 |

In Phase 3 this inventory will be converted into a typed content file (`content/*.ts`) so that every string on the new site traces back to an ID here, and QA (Phase 4) will diff the new site's text against [research/raw-extracts/](research/raw-extracts/).
