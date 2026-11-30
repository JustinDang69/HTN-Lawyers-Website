import Link from "next/link";
import { ui, type Locale } from "@/content/copy";
import { firmContact, offices } from "@/content/firm";
import { primaryNav, routes, type PageKey } from "@/lib/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";

/** Varenn-inspired header: spaced serif wordmark, small uppercase navigation. */
export function SiteHeader({ locale, page, alternatePath }: { locale: Locale; page: PageKey; alternatePath?: string | null }) {
  const t = ui[locale];
  const currentType = alternatePath === undefined ? "page" : "location";
  const items = (["home", ...primaryNav] as PageKey[]).map((key) => ({
    key,
    href: routes[key][locale],
    label: t.nav[key as keyof typeof t.nav],
    current: key === page ? currentType : undefined,
  } as const));

  return (
    <header className="sticky top-0 z-40 border-b border-line-dark bg-ink/92 text-ivory backdrop-blur-md">
      <div className="container-site flex h-[76px] items-center justify-between gap-3 sm:gap-6">
        <Link
          href={routes.home[locale]}
          className="flex shrink-0 items-center gap-3"
          aria-label={locale === "en" ? "HTN Lawyers — home" : "HTN Lawyers — trang chủ"}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/mark-gold.png" alt="" width={24} height={37} className="h-8 w-auto max-[359px]:hidden xs:h-9" />
          <span className="whitespace-nowrap font-brand text-[0.9375rem] tracking-[0.16em] text-ivory xs:text-[1.0625rem] xs:tracking-[0.24em] md:text-[1.1875rem] md:tracking-[0.3em]">
            HTN LAWYERS
          </span>
        </Link>

        <nav aria-label={locale === "en" ? "Main" : "Điều hướng chính"} className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-6">
            {items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={item.current}
                    className={`label relative py-2 text-[0.53125rem] transition-colors duration-300 hover:text-ivory ${
                      item.current ? "text-gold" : "text-ivory-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-5">
          <LanguageSwitch locale={locale} page={page} alternatePath={alternatePath} />
          <a href={firmContact.phoneHref} className="btn btn-gold hidden !min-h-10 !px-4 !py-2.5 xl:inline-flex">
            {firmContact.phone}
          </a>
          <MobileMenu
            locale={locale}
            items={items}
            labels={{ menu: t.menu, close: t.close }}
            offices={offices.map((office) => ({ name: locale === "en" ? office.buildingEn : office.buildingVi, address: office.address }))}
            contact={firmContact}
            languageSwitch={<LanguageSwitch locale={locale} page={page} alternatePath={alternatePath} variant="menu" />}
          />
        </div>
      </div>
    </header>
  );
}
