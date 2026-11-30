import Link from "next/link";
import { ui, type Locale } from "@/content/copy";
import { routes, type PageKey } from "@/lib/site";

/** EN | VI switch — always visible; links to the equivalent page. */
export function LanguageSwitch({
  locale,
  page,
  alternatePath,
  variant = "header",
}: {
  locale: Locale;
  page: PageKey;
  alternatePath?: string | null;
  variant?: "header" | "footer" | "menu";
}) {
  const t = ui[locale];
  const other: Locale = locale === "en" ? "vi" : "en";
  const size = variant === "menu" ? "text-sm" : "text-[0.6875rem]";
  return (
    <nav aria-label={t.languageLabel} className={`flex items-center font-medium tracking-[0.2em] ${size}`}>
      <span className="px-1.5 py-1 text-ivory" aria-current="true" lang={locale} title={locale === "en" ? "English" : "Tiếng Việt"}>
        {t.currentShort}
      </span>
      <span aria-hidden="true" className="text-ivory-muted/60">/</span>
      <Link
        href={alternatePath ?? routes[page][other]}
        hrefLang={other}
        lang={other}
        className="inline-flex min-h-11 items-center px-1.5 py-1 text-ivory-muted transition-colors hover:text-gold"
      >
        <span className="sr-only">{alternatePath === null ? "Danh mục lĩnh vực tiếng Việt: " : `${t.switchTo}: `}</span>
        {t.switchShort}
      </Link>
    </nav>
  );
}
