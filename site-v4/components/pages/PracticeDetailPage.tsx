import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ui, type Locale } from "@/content/copy";
import { office } from "@/content/firm";
import { practiceAreas, practicePath, practiceRows } from "@/content/practice";
import { englishPracticeDrafts } from "@/content/practice-drafts/en";
import { vietnamesePracticeDrafts } from "@/content/practice-drafts/vi";
import { practiceDraftStatus, type PracticeDraft } from "@/content/practice-drafts/types";
import { DEMO, routes } from "@/lib/site";
import { IndexRows } from "../blocks";
import { Column, LegalDocument, Scales } from "../Motifs";
import { ArrowLink, PageHero, Shell } from "../ui";

const visuals = {
  courthouse: { src: "columns-1200.webp", small: "columns-640.webp 640w", width: 1200, position: "object-[50%_36%]", Motif: Column, wide: true },
  scales: { src: "justice-classic-wide-mono.webp", small: "justice-classic-wide-mono-640.webp 640w", width: 1600, position: "object-[55%_43%]", Motif: Scales, wide: true },
  files: { src: "statue-1200.webp", small: "statue-640.webp 640w", width: 1200, position: "object-[50%_35%]", Motif: LegalDocument, wide: false },
  commercial: { src: "justice-figurine-1200.webp", small: "justice-figurine-800.webp 800w", width: 1200, position: "object-[50%_32%]", Motif: LegalDocument, wide: false },
};

const secondaryHeading = "display-caps text-[1.4375rem] leading-snug md:text-[1.75rem]";

function PracticeReaderGuide({ draft, locale }: { draft: PracticeDraft; locale: Locale }) {
  const en = locale === "en";
  return (
    <div data-review-status={practiceDraftStatus}>
      <section aria-labelledby="practice-situations" className="border-t border-line-dark bg-night">
        <div className="container-site grid gap-8 py-16 md:gap-12 md:py-24 lg:grid-cols-[2fr_3fr]">
          <div data-r="">
            <LegalDocument className="mb-5 h-10 w-10 text-gold" />
            <h2 id="practice-situations" className="display-caps text-3xl md:text-4xl">
              {en ? "Common situations" : "Tình huống thường gặp"}
            </h2>
          </div>
          <ul className="border-t border-line-dark">
            {draft.situations.map((situation) => (
              <li key={situation} className="flex gap-4 border-b border-line-dark py-5 leading-relaxed text-ivory">
                <span aria-hidden="true" className="text-gold">—</span>
                {situation}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="practice-faq" className="border-t border-line-dark bg-ink">
        <div className="container-site grid gap-8 py-16 md:gap-12 md:py-24 lg:grid-cols-[2fr_3fr]">
          <h2 id="practice-faq" data-r="" className={secondaryHeading}>
            {en ? "Frequently asked questions" : "Câu hỏi thường gặp"}
          </h2>
          <div className="border-t border-line-dark">
            {draft.questions.map(({ question, answer }) => (
              <details key={question} className="group border-b border-line-dark">
                <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-xl leading-snug hover:text-gold md:text-2xl [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden="true" className="shrink-0 text-gold group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden shrink-0 text-gold group-open:inline">−</span>
                </summary>
                <p className="max-w-2xl pb-6 pr-6 leading-relaxed text-ivory-muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function practiceRoute(locale: Locale) {
  function resolve(slug: string) {
    const area = practiceAreas(locale).find((entry) => entry.slug === slug);
    if (!area) notFound();
    const en = locale === "en";
    const other = en ? "vi" : "en";
    const alternatePath = practiceAreas(other).some((entry) => entry.slug === slug) ? practicePath(other, slug) : null;
    const lede = en ? "An area of practice at HTN Lawyers, Melbourne." : "Một lĩnh vực hoạt động của HTN Lawyers tại Melbourne.";
    const draft = DEMO ? (en ? englishPracticeDrafts : vietnamesePracticeDrafts)[slug] : undefined;
    return { area, en, other, alternatePath, lede, draft };
  }
  return {
    params: () => practiceAreas(locale).map(({ slug }) => ({ slug })),
    async metadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
      const { area, other, alternatePath, lede, draft } = resolve((await params).slug);
      const canonical = practicePath(locale, area.slug);
      return {
        title: draft?.title ?? area.title,
        description: draft?.description ?? `${area.title}. ${lede}`,
        alternates: {
          canonical,
          languages: { [locale]: canonical, ...(alternatePath ? { [other]: alternatePath } : {}), "x-default": practicePath("en", area.slug) },
        },
      };
    },
    async Page({ params }: { params: Promise<{ slug: string }> }) {
      const { area, en, alternatePath, lede, draft } = resolve((await params).slug);
      const t = ui[locale];
      const { Motif, src, small, width, position, wide } = visuals[area.visual];
      const allAreas = practiceAreas(locale);
      const related = area.related.flatMap((index) => allAreas[index] ? [allAreas[index]] : []);

      return (
        <Shell locale={locale} page="practiceAreas" alternatePath={alternatePath}>
          <PageHero
            compact
            label={<Link href={routes.practiceAreas[locale]} className="link-quiet hover:text-gold">← {t.nav.practiceAreas}</Link>}
            title={area.title}
            lede={<p>{draft?.introduction ?? lede}</p>}
            visual={
              <figure className={`relative overflow-hidden bg-char ${wide ? "aspect-[4/3]" : "aspect-square"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/legal/${src}`}
                  srcSet={`/images/legal/${small}, /images/legal/${src} ${width}w`}
                  sizes="(min-width: 1024px) min(38vw, 31rem), (min-width: 768px) calc(100vw - 88px), calc(100vw - 40px)"
                  alt=""
                  fetchPriority="high"
                  className={`absolute inset-0 h-full w-full object-cover grayscale ${position}`}
                />
              </figure>
            }
          >
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2">
              <ArrowLink href={routes.contact[locale]}>{t.contactCta}</ArrowLink>
              <ArrowLink href={routes.services[locale]}>{t.nav.services}</ArrowLink>
            </div>
            {draft && (
              <p className="mt-6 max-w-lg text-xs leading-relaxed text-ivory-muted">
                {en ? "General legal information only." : "Thông tin pháp lý chung."}
              </p>
            )}
          </PageHero>

          {draft && <PracticeReaderGuide draft={draft} locale={locale} />}

          <section aria-labelledby="related-practice" className="border-t border-line-dark bg-night">
            <div className="container-site grid gap-10 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:items-start">
              <div data-r="" className="flex flex-col items-start gap-6">
                <Motif className="h-14 w-14 text-gold" />
                <h2 id="related-practice" className={secondaryHeading}>{en ? "Related practice areas" : "Lĩnh vực liên quan"}</h2>
              </div>
              <IndexRows items={practiceRows(locale, related)} smallTitles />
            </div>
          </section>

          <section aria-labelledby="practice-contact" className="bg-stone text-text">
            <div className="container-site flex flex-col justify-between gap-7 py-16 md:flex-row md:items-end md:py-24">
              <div data-r="">
                <p className="label text-gold-deep">HTN Lawyers</p>
                <h2 id="practice-contact" className="display-caps mt-5 text-3xl md:text-5xl">{t.speakWithUs}</h2>
              </div>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <a href={office.phoneHref} className="btn btn-solid-dark">{office.phone}</a>
                <ArrowLink href={routes.contact[locale]} tone="light">{t.contactCta}</ArrowLink>
              </div>
            </div>
          </section>
        </Shell>
      );
    },
  };
}
