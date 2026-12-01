import Link from "next/link";
import { headings, ui, type Locale } from "@/content/copy";
import { brand, office, offices, personName, team } from "@/content/firm";
import { primaryPracticeRows } from "@/content/practice";
import { legalServices } from "@/content/services";
import { routes } from "@/lib/site";
import { IndexRows, OfficeBlock, Portrait, PrincipalPortrait } from "../blocks";
import { FirmJsonLd } from "../JsonLd";
import { Courthouse, Scales } from "../Motifs";
import { ArrowLink, SectionLabel, Shell } from "../ui";
import { WorkingRelationships } from "../WorkingRelationships";
import { MaskLines } from "../MotionStatic";

const alignLeft = "pl-5 md:pl-11 xl:pl-[max(2.75rem,calc((100vw-82rem)/2+2.75rem))]";
const majorHeadingSize = "text-[clamp(1.9rem,8.4vw,2.45rem)] xs:text-[2.6rem] md:text-[3.8rem] lg:text-[3.15rem] xl:text-[clamp(4rem,4.76vw,4.4rem)]";

export function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const en = locale === "en";
  const practice = primaryPracticeRows(locale);
  const services = legalServices(locale);
  const [principal, ...others] = team;

  return (
    <Shell locale={locale} page="home">
      <FirmJsonLd locale={locale} />

      {/* OPENING — brand first: the original HTN golden Lady Justice lockup */}
      <section aria-label="HTN Lawyers" className="relative flex min-h-[calc(100svh-76px)] flex-col items-center justify-center overflow-hidden bg-ink px-6 py-12">
        <div className="brand-open flex flex-col items-center text-center">
          {/* The original lockup, split so the wordmark can be set large and crisp:
              Lady Justice figure (original art) → HTN LAWYERS (live text, gold) → original tagline art */}
          <div className="logo flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/lockup-figure.png"
              alt=""
              width={297}
              height={401}
              fetchPriority="high"
              className="h-auto w-[clamp(8.5rem,40vw,14.4rem)]"
            />
            <p
              lang="en"
              className="mt-7 whitespace-nowrap bg-linear-to-b from-[#f6dc8c] via-[#e7c062] to-[#c79f45] bg-clip-text font-brand text-[clamp(1.625rem,7.5vw,2.8rem)] font-semibold uppercase leading-none tracking-[0.04em] text-transparent"
            >
              HTN Lawyers
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/lockup-tagline.png"
              alt="Trust · Excellence · Service"
              width={390}
              height={49}
              className="mt-5 h-auto w-[clamp(10rem,47vw,17.4rem)]"
            />
          </div>
          <span aria-hidden="true" className="rule mt-10 block h-px w-24 bg-gold/70" />
          {en ? (
            <p className="tag label mt-7 text-ivory-muted">Melbourne · St Kilda Road</p>
          ) : (
            <p className="tag mt-7 font-display text-base font-medium leading-normal tracking-wide text-ivory md:text-[1.0625rem]">
              {brand.viFirmPrefix} Huỳnh Thành Nhân
            </p>
          )}
        </div>
        <a href="#intro" className={`scroll-cue flex flex-col items-center gap-3 text-ivory-muted hover:text-gold ${en ? "mt-7" : "mt-8"}`}>
          <span className="label">{en ? "Scroll" : "Cuộn xuống"}</span>
          <span aria-hidden="true" className="relative block h-12 w-px overflow-hidden bg-line-dark">
            <span className="dot absolute inset-x-0 top-0 block h-1/3 bg-gold" />
          </span>
        </a>
      </section>

      {/* HERO — editorial headline + Lady Justice photograph ----------- */}
      <section id="intro" className="grid scroll-mt-20 grid-cols-1 border-t border-line-dark bg-ink lg:min-h-[46rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,42%)]">
        <div className={`flex flex-col justify-center py-24 md:py-32 ${alignLeft} pr-5 md:pr-11 lg:pr-16`}>
          <SectionLabel>{t.heroLabel}</SectionLabel>
          <MaskLines as="h1" lang={en ? undefined : "en"} lines={["We stand", "for right."]} className={`display-caps mt-10 leading-[1.04] ${majorHeadingSize}`} />
          <span aria-hidden="true" data-r="" className="mt-10 block h-px w-16 bg-gold" />
          <p data-r="" className="mt-8 max-w-md text-[1.0625rem] leading-relaxed text-ivory-muted">
            {en ? "Legal advice, legal representation, litigation and advocacy, and dispute resolution." : brand.viSlogan}
          </p>
          <div data-r="" className="mt-11 flex flex-wrap items-center gap-4">
            <Link href={routes.practiceAreas[locale]} className="btn btn-gold">
              {t.nav.practiceAreas} <span aria-hidden="true">→</span>
            </Link>
            <a href={office.phoneHref} className="btn btn-ghost">
              <span className="sr-only">{t.callUs} </span>
              {office.phone}
            </a>
          </div>
          <p data-r="" className="label mt-14 hidden text-ivory-muted/80 md:block">{practice.slice(0, 5).map(({ title }) => title).join("  /  ")}</p>
        </div>
        <figure data-r="img" data-parallax="36" className="relative min-h-[30rem] overflow-hidden bg-[#a3a79f] lg:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/legal/justice-figurine-1200.webp"
            srcSet="/images/legal/justice-figurine-800.webp 800w, /images/legal/justice-figurine-1200.webp 1200w, /images/legal/justice-figurine-1600.webp 1600w"
            sizes="(min-width: 1024px) 42vw, 100vw"
            alt={en ? "Bronze statue of Lady Justice, blindfolded, holding the scales and sword" : "Tượng Nữ thần Công lý bằng đồng bịt mắt, cầm cán cân và kiếm"}
            width={1200}
            height={1800}
            className="px absolute inset-0 h-full w-full object-cover object-[55%_38%]"
          />
        </figure>
      </section>

      {/* 01 / THE FIRM — stone relief ---------------------------------- */}
      <section aria-labelledby="firm" className="bg-stone text-text">
        <div className="container-site grid grid-cols-1 gap-14 py-28 md:py-44 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionLabel n="01" tone="light">
              {t.secFirm}
            </SectionLabel>
            {en ? (
              <MaskLines id="firm" lines={["Trust.", "Excellence.", "Service."]} className={`display-caps mt-10 leading-[1.02] ${majorHeadingSize}`} />
            ) : (
              <h2 id="firm" data-r="" className={`display-caps mt-10 leading-[1.16] lg:w-[calc(100%+2rem)] ${majorHeadingSize}`}>
                <span className="block">VỮNG CHUYÊN MÔN.</span>
                <span className="block">TRỌN NIỀM TIN.</span>
              </h2>
            )}
          </div>
          <div className="lg:col-span-5">
            <Scales className="h-24 w-24 text-gold-deep md:h-28 md:w-28" />
            <div data-firm-introduction className="mt-8 max-w-md">
              {en ? (
                <p className="text-[1.0625rem] leading-relaxed text-muted">
                  At <strong className="font-display text-xl font-semibold text-text">HTN Lawyers</strong>, we provide legal services, legal advice, legal documents drafting, legal representation, litigation and advocacy.
                </p>
              ) : (
                <>
                  <p className="font-display text-[1.375rem] font-semibold leading-snug tracking-normal text-text md:text-[1.625rem]">
                    {brand.viFirmPrefix} <span className="inline-block whitespace-nowrap">Huỳnh Thành Nhân</span>
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    <span className="block">{office.buildingVi}</span>
                    {office.address}
                  </p>
                </>
              )}
            </div>
            <div className="mt-9">
              <ArrowLink href={routes.about[locale]} tone="light">
                {t.aboutFirm}
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / PRACTICE AREAS ------------------------------------------- */}
      <section aria-labelledby="practice" className="bg-ink">
        <div className="container-site grid grid-cols-1 gap-14 py-28 md:py-44 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel n="02">{t.secPractice}</SectionLabel>
            <h2 id="practice" data-r="" className={`display-caps mt-10 leading-[1.08] ${majorHeadingSize}${en ? "" : " lg:w-[calc(100%+2rem)]"}`}>
              {en ? headings.enPracticeAreas : headings.viPracticeAreas}
            </h2>
            <div className="mt-12 hidden aspect-[4/3] items-center justify-center bg-char p-10 lg:flex">
              <Courthouse className="w-full max-w-sm text-gold/80" />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pt-16">
            <IndexRows items={practice} compact linkLabel={t.viewPractice} />
          </div>
        </div>
      </section>

      {/* WE STAND FOR RIGHT — classical columns photograph ----------- */}
      <section aria-label={brand.emblemSlogan} className="relative min-h-[28rem] overflow-hidden bg-ink md:min-h-[38rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/legal/columns-1920.webp"
          srcSet="/images/legal/columns-1200.webp 1200w, /images/legal/columns-1920.webp 1920w"
          sizes="100vw"
          alt=""
          width={1920}
          height={1920}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
        />
        <div className="container-site relative flex min-h-[28rem] items-end pb-14 md:min-h-[38rem] md:pb-20">
          <div data-r="" className="bg-ink/90 px-8 py-9 md:px-12 md:py-11">
            <p className="label text-gold">HTN Lawyers</p>
            <p className={`display-caps mt-5 text-balance leading-[1.05] ${majorHeadingSize}`} lang="en">
              {brand.emblemSlogan}
            </p>
          </div>
        </div>
      </section>

      <section aria-label={en ? "Office locations" : "Địa điểm văn phòng"} className="border-y border-line-dark bg-night">
        <div className="container-site grid gap-9 py-10 sm:grid-cols-2 lg:gap-12 lg:py-14">
          {offices.map((location) => <OfficeBlock key={location.id} office={location} locale={locale} photo />)}
        </div>
      </section>

      {/* 03 / LEGAL SERVICES */}
      <section aria-labelledby="services" className="bg-night">
        <div className="container-site grid gap-10 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel n="03">{t.secServices}</SectionLabel>
            <h2 id="services" data-r="" className="display-caps mt-8 text-[2.125rem] leading-[1.08] md:text-[3rem]">{t.nav.services}</h2>
          </div>
          <div className="lg:col-span-7">
            <IndexRows items={services.map(({ title, slug }) => ({ title, href: `${routes.services[locale]}#${slug}` }))} compact />
          </div>
        </div>
      </section>

      {/* 04 / OUR TEAM — stone relief ---------------------------------- */}
      <section aria-labelledby="team" className="bg-stone text-text">
        <div className="container-site pb-12 pt-28 md:pb-20 md:pt-44">
          <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0">
            <div className="lg:col-span-7 lg:row-start-1 lg:self-end">
              <SectionLabel as="h2" id="team" n="04" tone="light">
                {t.secTeam}
              </SectionLabel>
            </div>
            <PrincipalPortrait person={principal} locale={locale} className="lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:self-center" />
            <div className="lg:col-span-7 lg:row-start-2">
              <h3 data-r="" className="display-caps text-[2.125rem] leading-[1.12] md:text-[3.125rem] lg:mt-10">
                {personName(principal, locale)}
              </h3>
              <p className="label mt-6 text-gold-deep">{en ? principal.titleEn : principal.titleVi}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {(en ? principal.credentialsEn.split(" ") : principal.credentialsVi).map((c) => (
                  <span key={c} className="border border-line px-3 py-2 text-xs tracking-[0.1em] text-text">
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-10">
                <ArrowLink href={routes.team[locale]} tone="light">
                  {t.meetFull}
                </ArrowLink>
              </div>
            </div>
          </div>
          {/* Centred rows (desktop 4 + 3) keep the seven portraits balanced at the previous one-fifth card width. */}
          <div className="mt-24 border-t border-line pt-14">
          <ul data-r="stagger" className="mx-auto flex flex-wrap justify-center gap-x-5 gap-y-12 lg:max-w-[calc((100%-6rem)*0.8+4.5rem)] lg:gap-x-6">
            {others.map((p) => {
              const fitName = !en && p.id === "T2";
              const title = en ? p.titleEn : p.titleVi;
              return (
                <li key={p.id} className={`w-[calc((100%-1.25rem)/2)] sm:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-4.5rem)/4)] ${fitName ? "zoom @container" : "zoom"}`}>
                  <div className="overflow-hidden">
                    <Portrait person={p} locale={locale} sizes="(min-width: 1024px) 18vw, 45vw" />
                  </div>
                  <p className={`mt-4 font-display ${fitName ? "whitespace-nowrap text-[clamp(0.9375rem,12cqi,1.25rem)] tracking-[-0.035em] @min-[13.5rem]:tracking-normal" : "text-[1.25rem]"} leading-tight`}>{personName(p, locale)}</p>
                  {title && <p className="label mt-1.5 text-muted">{title}</p>}
                </li>
              );
            })}
          </ul>
          </div>
        </div>
      </section>

      <WorkingRelationships locale={locale} headingClassName={majorHeadingSize} />
    </Shell>
  );
}
