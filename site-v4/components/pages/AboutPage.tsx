import { enServicesStatement, enTechnologyStatement, ui, viStatements, type Locale } from "@/content/copy";
import { brand } from "@/content/firm";
import { routes } from "@/lib/site";
import { Column } from "../Motifs";
import { WorkingRelationships } from "../WorkingRelationships";
import { ArrowLink, PageHero, SectionLabel, Shell } from "../ui";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const en = locale === "en";

  return (
    <Shell locale={locale} page="about">
      <PageHero
        label={t.aboutFirm}
        title={
          en ? (
            "HTN Lawyers"
          ) : (
            <>
              <span className="block font-display text-[1.5rem] normal-case italic text-ivory-muted md:text-[2rem]">{brand.viFirmPrefix}</span>
              <span className="mt-2 block">{brand.viFirmName}</span>
            </>
          )
        }
        lede={en ? <p>{enServicesStatement}</p> : <p className="font-display text-2xl italic text-ivory md:text-3xl">{brand.viSlogan}</p>}
        visual={
          <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden bg-char">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/legal/statue-1200.webp" alt={en ? "Bronze statue of Lady Justice holding the sword and the scales" : "Tượng Nữ thần Công lý bằng đồng cầm kiếm và cán cân"} width={1200} height={1200} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        }
      />

      {/* Values */}
      <section aria-labelledby="values" className="bg-stone text-text">
        <div className="container-site grid grid-cols-1 gap-14 py-28 md:py-40 lg:grid-cols-12 lg:items-center">
          <div className="flex justify-center lg:col-span-4 lg:justify-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/emblem-ink.png" alt={brand.emblemSlogan} width={480} height={471} loading="lazy" className="h-auto w-52 md:w-60" />
          </div>
          <div className="lg:col-span-8">
            <SectionLabel n="01" tone="light">
              {t.secValues}
            </SectionLabel>
            <h2 id="values" className="sr-only">
              {brand.tagline.join(", ")}
            </h2>
            <ul className="mt-8 grid border-t border-line sm:grid-cols-3" lang="en">
              {brand.tagline.map((w, i) => (
                <li key={w} className="flex items-baseline gap-4 border-b border-line py-6 sm:border-b-0 sm:border-r sm:px-6 sm:py-10 sm:first:pl-0 sm:last:border-r-0">
                  <span aria-hidden="true" className="label text-gold-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display-caps text-[1.375rem] leading-tight md:text-[1.625rem] xl:text-[1.75rem]">{w}</span>
                </li>
              ))}
            </ul>
            <p className="label mt-10 text-text" lang="en">
              {brand.emblemSlogan}
            </p>
          </div>
        </div>
      </section>

      {/* Technology statements — preserved, deliberately understated (Q2) */}
      <section aria-labelledby="technology" className="bg-ink">
        <div className="container-site grid grid-cols-1 gap-12 py-28 md:py-40 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="02" as="h2" id="technology">{t.secTechnology}</SectionLabel>
            <Column className="mt-10 hidden h-56 w-auto text-gold/60 lg:block" />
          </div>
          <div className="space-y-6 text-[1.0625rem] leading-[1.85] text-ivory-muted lg:col-span-7 lg:col-start-6">
            {en ? <p>{enTechnologyStatement}</p> : viStatements.map((s) => <p key={s}>{s}</p>)}
          </div>
          <div className="flex flex-wrap gap-x-12 gap-y-6 lg:col-span-7 lg:col-start-6">
            <ArrowLink href={routes.team[locale]}>{t.meetTeam}</ArrowLink>
            <ArrowLink href={routes.contact[locale]}>{t.contactCta}</ArrowLink>
          </div>
        </div>
      </section>

      <WorkingRelationships locale={locale} />
    </Shell>
  );
}
