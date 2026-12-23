import Link from "next/link";
import type { ReactNode } from "react";
import { ui, type Locale } from "@/content/copy";
import { personName, type Office, type Person } from "@/content/firm";

/* ------------------------------------------------------------------ */
/* Portraits                                                           */
/* ------------------------------------------------------------------ */

export function Portrait({
  person,
  locale,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw",
  className = "aspect-[4/5]",
}: {
  person: Person;
  locale: Locale;
  sizes?: string;
  className?: string;
}) {
  if (!person.photo) {
    return (
      <div
        role="img"
        aria-label={personName(person, locale)}
        className={`relative flex w-full flex-col items-center justify-center bg-char-2 text-ivory ${className}`}
      >
        <span aria-hidden="true" className="font-display text-5xl tracking-[0.1em] text-ivory/85">
          {person.initials}
        </span>
        <span aria-hidden="true" className="mt-5 h-px w-10 bg-gold" />
      </div>
    );
  }
  const base = `/images/team/${person.photo}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}-800.webp`}
      srcSet={`${base}-480.webp 480w, ${base}-800.webp 800w`}
      sizes={sizes}
      width={800}
      height={1000}
      alt={locale === "en" ? `Portrait of ${personName(person, locale)}` : `Ảnh chân dung ${person.name}`}
      loading="lazy"
      decoding="async"
      className={`w-full bg-stone-2 object-cover object-top ${className}`}
    />
  );
}

export function PersonCard({ person, locale, tone = "dark" }: { person: Person; locale: Locale; tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  const fitName = locale === "vi" && person.id === "T2";
  return (
    <article className={fitName ? "zoom group @container" : "zoom group"}>
      <div className="overflow-hidden">
        <Portrait person={person} locale={locale} sizes={staffPortraitSizes} />
      </div>
      <div className={`mt-5 border-t pt-4 ${dark ? "border-line-dark" : "border-line"}`}>
        <h3 className={`font-display ${fitName ? "whitespace-nowrap text-[clamp(0.9375rem,12cqi,1.5rem)] tracking-[-0.035em] @min-[13.5rem]:tracking-normal" : "text-[1.5rem]"} leading-tight ${dark ? "text-ivory" : "text-text"}`}>{personName(person, locale)}</h3>
        {(locale === "en" ? person.titleEn : person.titleVi) && (
          <p className={`label mt-2 ${dark ? "text-gold" : "text-gold-deep"}`}>{locale === "en" ? person.titleEn : person.titleVi}</p>
        )}
        {locale === "en" ? (
          person.credentialsEn && <p className={`mt-2 text-[0.8125rem] tracking-[0.08em] ${dark ? "text-ivory-muted" : "text-muted"}`}>{person.credentialsEn}</p>
        ) : (
          person.credentialsVi.length > 0 && <ul className={`mt-2 space-y-0.5 text-[0.8125rem] ${dark ? "text-ivory-muted" : "text-muted"}`}>
            {person.credentialsVi.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function PrincipalPortrait({ person, locale, className = "" }: { person: Person; locale: Locale; className?: string }) {
  return (
    <div data-r="img" data-principal-portrait className={`w-full max-w-[14rem] overflow-hidden md:max-w-[15.625rem] lg:max-w-[16.5rem] ${className}`}>
      <Portrait person={person} locale={locale} sizes="(min-width: 1024px) 264px, (min-width: 768px) 250px, 224px" />
    </div>
  );
}

export const staffPortraitSizes = "(min-width: 1024px) 18vw, 45vw";

export function StaffRows({ people, renderCard }: {
  people: Person[];
  renderCard: (person: Person) => ReactNode;
}) {
  const groupedRoles = [
    ["Law Clerk"],
    ["Legal Solutions Engineer", "Solutions Engineer Intern"],
  ];
  const separateRoles = groupedRoles.flat();
  const groups = [
    people.filter((person) => !separateRoles.includes(person.titleEn)),
    ...groupedRoles.map((roles) => people.filter((person) => roles.includes(person.titleEn))),
  ];

  return (
    <div className="mx-auto grid gap-y-12 lg:max-w-[calc((100%-6rem)*0.8+4.5rem)]">
      {groups.filter((group) => group.length > 0).map((group) => (
        <ul key={group[0].id} role="list" data-r="stagger" className="flex flex-wrap justify-center gap-x-5 gap-y-12 lg:gap-x-6">
          {group.map((person) => (
            <li key={person.id} className="w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-4.5rem)/4)]">
              {renderCard(person)}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Index rows (practice areas / services)                              */
/* ------------------------------------------------------------------ */

export function IndexRows({
  items,
  tone = "dark",
  linkLabel,
  columns = 1,
  compact = false,
  smallTitles = false,
}: {
  items: readonly (string | { title: string; href: string })[];
  tone?: "dark" | "light";
  linkLabel?: string;
  columns?: 1 | 2;
  compact?: boolean;
  smallTitles?: boolean;
}) {
  const dark = tone === "dark";
  const titleSize = smallTitles ? "text-lg md:text-[1.4375rem]" : compact ? "text-lg md:text-[1.375rem]" : "text-[1.5rem] md:text-[1.875rem]";
  return (
    <ol data-r="stagger" className={`grid ${columns === 2 ? "md:grid-cols-2 md:gap-x-16" : ""} border-t ${dark ? "border-line-dark" : "border-line"}`}>
      {items.map((item, i) => {
        const title = typeof item === "string" ? item : item.title;
        const rowClass = `grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-2 ${compact ? "min-h-12 py-3.5 md:py-4" : "py-7 md:py-9"} ${typeof item === "string" ? "" : "row-link group"}`;
        const content = <>
          <span className={`label ${dark ? "text-gold" : "text-gold-deep"}`}>{String(i + 1).padStart(2, "0")}</span>
          <span className={`font-display ${titleSize} leading-snug ${dark ? "text-ivory" : "text-text"} capitalise-first`}>{title}</span>
          {typeof item !== "string" && (
            <span aria-hidden="true" className={`label transition-colors ${dark ? "text-ivory-muted group-hover:text-gold" : "text-muted group-hover:text-text"}`}>
              {linkLabel && <span className="mr-2 hidden xl:inline">{linkLabel}</span>}<span className="arw">→</span>
            </span>
          )}
        </>;
        return (
          <li key={title} className={`border-b ${dark ? "border-line-dark" : "border-line"}`}>
            {typeof item === "string" ? <div className={rowClass}>{content}</div> : <Link href={item.href} className={rowClass}>{content}</Link>}
          </li>
        );
      })}
    </ol>
  );
}

/** Kept for compatibility. */
export function NumberedList({ items, tone = "dark" }: { items: readonly string[]; columns?: 2 | 3; tone?: "light" | "dark"; capitalise?: boolean }) {
  return <IndexRows items={items} tone={tone} columns={2} />;
}

/* ------------------------------------------------------------------ */
/* Office cards                                                       */
/* ------------------------------------------------------------------ */

export function OfficeBlock({ office, locale, tone = "dark", photo = false }: { office: Office; locale: Locale; tone?: "dark" | "light"; photo?: boolean }) {
  const t = ui[locale];
  const dark = tone === "dark";
  return (
    <div data-office={office.id}>
      <p className={`label ${dark ? "text-gold" : "text-gold-deep"}`}>{locale === "en" ? office.labelEn : office.labelVi}</p>
      {photo && (
        <figure className="mt-4 aspect-[4/3] overflow-hidden bg-char sm:aspect-[3/2]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={office.photo.src} alt={locale === "en" ? office.photo.altEn : office.photo.altVi} width={office.photo.width} height={office.photo.height} loading="lazy" decoding="async" className={`h-full w-full object-cover ${office.photo.position}`} />
        </figure>
      )}
      <p className={`mt-4 font-display ${photo ? "text-[1.5rem]" : "text-lg"} leading-tight ${dark ? "text-ivory" : "text-text"}`}>
        {locale === "en" ? office.buildingEn : office.buildingVi}
      </p>
      <p className={`mt-2 ${dark ? "text-ivory-muted" : "text-muted"}`}>{office.address}</p>
      <a
        href={office.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`link-caps mt-2 min-h-11 border-b pb-1 ${dark ? "border-line-dark text-ivory hover:border-gold hover:text-gold" : "border-line text-text"}`}
      >
        {t.getDirections} <span aria-hidden="true">↗</span>
        <span className="sr-only"> — {locale === "en" ? office.buildingEn : office.buildingVi} ({locale === "en" ? "opens in a new tab" : "mở trong thẻ mới"})</span>
      </a>
    </div>
  );
}

