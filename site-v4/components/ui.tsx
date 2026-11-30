import Link from "next/link";
import type { Locale } from "@/content/copy";
import { ui } from "@/content/copy";
import type { PageKey } from "@/lib/site";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { MotionController } from "./Motion";

export function Shell({ locale, page, alternatePath, children }: { locale: Locale; page: PageKey; alternatePath?: string | null; children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-ivory px-4 py-3 text-sm text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {ui[locale].skip}
      </a>
      <SiteHeader locale={locale} page={page} alternatePath={alternatePath} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter locale={locale} page={page} alternatePath={alternatePath} />
      <MotionController />
    </>
  );
}

/** "02 / PRACTICE AREAS" style label. */
export function SectionLabel({ n, children, tone = "dark", as: Tag = "p", id }: { n?: string; children: React.ReactNode; tone?: "dark" | "light"; as?: "p" | "h2"; id?: string }) {
  return (
    <Tag id={id} data-r="" className={`label ${tone === "dark" ? "text-ivory-muted" : "text-muted"}`}>
      {n && <span className={tone === "dark" ? "text-gold" : "text-gold-deep"}>{n} / </span>}
      {children}
    </Tag>
  );
}

/**
 * Image-led page header for internal pages: uppercase serif title on black,
 * with a visual (photo or line-art motif) on the right.
 */
export function PageHero({
  label,
  title,
  lede,
  visual,
  children,
  compact = false,
  compactTitle = false,
  spacious = false,
}: {
  label: React.ReactNode;
  title: React.ReactNode;
  lede?: React.ReactNode;
  visual?: React.ReactNode;
  children?: React.ReactNode;
  compact?: boolean;
  compactTitle?: boolean;
  spacious?: boolean;
}) {
  const spacing = spacious
    ? "gap-16 pb-32 pt-28 md:pb-48 md:pt-44"
    : `md:gap-12 md:pb-36 md:pt-32 ${compact ? "gap-8 pb-14 pt-12" : "gap-12 pb-24 pt-20"}`;
  return (
    <section className="relative overflow-hidden bg-ink text-ivory">
      <div className={`container-site grid grid-cols-1 items-end lg:grid-cols-12 ${spacing}`}>
        <div className="lg:col-span-7">
          <SectionLabel>{label}</SectionLabel>
          <h1 data-r="" className={`display-caps mt-10 leading-[1.12] ${compactTitle ? "text-[clamp(1.875rem,7.5vw,2.5rem)] md:text-[3.25rem] lg:text-[3.75rem]" : "text-[clamp(2rem,8.75vw,2.75rem)] md:text-[4rem] lg:text-[4.75rem]"}`}>{title}</h1>
          <span aria-hidden="true" className={`block h-px w-16 bg-gold ${compact ? "mt-7 md:mt-12" : "mt-12"}`} />
          {lede && <div className={`max-w-lg text-[1.0625rem] leading-relaxed text-ivory-muted ${compact ? "mt-6 md:mt-9" : "mt-9"}`}>{lede}</div>}
          {children}
        </div>
        {visual && <div className="lg:col-span-5" data-r="img">{visual}</div>}
      </div>
    </section>
  );
}

export function ArrowLink({ href, children, tone = "dark" }: { href: string; children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      href={href}
      className={`row-link link-caps min-h-11 border-b pb-1 ${
        tone === "dark" ? "border-line-dark text-ivory hover:border-gold hover:text-gold" : "border-line text-text hover:border-text"
      }`}
    >
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Kept for compatibility with older imports. */
export function SectionHeading({ eyebrow, title, tone = "light", id, aside }: { eyebrow?: string; title: React.ReactNode; tone?: "light" | "dark"; id?: string; aside?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && <SectionLabel tone={tone === "dark" ? "dark" : "light"}>{eyebrow}</SectionLabel>}
        <h2 id={id} className={`display-caps mt-6 text-[2.25rem] md:text-[3.25rem] ${tone === "dark" ? "text-ivory" : "text-text"}`}>
          {title}
        </h2>
      </div>
      {aside}
    </div>
  );
}
