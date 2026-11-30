import Link from "next/link";
import { ui, type Locale } from "@/content/copy";
import { brand, firmContact, offices } from "@/content/firm";
import { primaryNav, routes, type PageKey } from "@/lib/site";
import { OfficeBlock } from "./blocks";
import { LanguageSwitch } from "./LanguageSwitch";

export function SiteFooter({ locale, page, alternatePath }: { locale: Locale; page: PageKey; alternatePath?: string | null }) {
  const t = ui[locale];
  const en = locale === "en";
  return (
    <footer className="border-t border-line-dark bg-ink text-ivory">
      <div className="container-site pb-10 pt-20 md:pt-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[17.5rem_minmax(0,1fr)_auto] lg:gap-8 xl:gap-14">
          <div>
            <p className="whitespace-nowrap font-brand text-[clamp(1.35rem,6vw,1.75rem)] tracking-[0.22em] sm:tracking-[0.3em]">HTN LAWYERS</p>
            <p className="label mt-4 text-gold" lang="en">
              {brand.tagline.join(" · ")}
            </p>
            {!en && <p className="mt-5 max-w-sm font-display text-xl italic text-ivory-muted">{brand.viSlogan}</p>}
          </div>
          <div className="text-sm leading-relaxed">
            <div className="grid gap-7 sm:grid-cols-2">
              {offices.map((office) => <OfficeBlock key={office.id} office={office} locale={locale} />)}
            </div>
            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              <a href={firmContact.phoneHref} className="link-quiet text-ivory">{firmContact.phone}</a>
              <a href={`mailto:${firmContact.email}`} className="link-quiet text-ivory">{firmContact.email}</a>
            </p>
          </div>
          <nav aria-label={en ? "Footer" : "Chân trang"}>
            <ul className="space-y-3">
              {(["home", ...primaryNav] as PageKey[]).map((k) => (
                <li key={k}>
                  <Link href={routes[k][locale]} className="label text-ivory-muted transition-colors hover:text-gold">
                    {t.nav[k as keyof typeof t.nav]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-20 flex flex-col gap-5 border-t border-line-dark pt-8 text-xs text-ivory-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} HTN Lawyers. {t.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href={routes.privacy[locale]} className="link-quiet hover:text-ivory">
              {t.nav.privacy}
            </Link>
            <Link href={routes.disclaimer[locale]} className="link-quiet hover:text-ivory">
              {t.nav.disclaimer}
            </Link>
            <LanguageSwitch locale={locale} page={page} alternatePath={alternatePath} variant="footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
