import { headings, ui, type Locale } from "@/content/copy";
import { primaryPracticeRows } from "@/content/practice";
import { routes } from "@/lib/site";
import { IndexRows } from "../blocks";
import { Courthouse } from "../Motifs";
import { ArrowLink, PageHero, Shell } from "../ui";

export function PracticeAreasPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const en = locale === "en";
  const items = primaryPracticeRows(locale);
  return (
    <Shell locale={locale} page="practiceAreas">
      <PageHero
        compactTitle
        label={t.secPractice}
        title={en ? headings.enPracticeAreas : headings.viPracticeAreas}
        lede={<p>{t.allAreas(items.length)}</p>}
        visual={
          <div className="flex aspect-[4/3] items-center justify-center bg-char p-10">
            <Courthouse className="w-full max-w-sm text-gold/80" />
          </div>
        }
      />
      <section data-practice-directory aria-label={t.nav.practiceAreas} className="bg-night">
        <div className="container-site py-24 md:py-32">
          <IndexRows items={items} columns={2} compact linkLabel={t.viewPractice} />
          <div className="mt-14 flex flex-wrap gap-x-12 gap-y-6">
            <ArrowLink href={routes.team[locale]}>{t.meetTeam}</ArrowLink>
            <ArrowLink href={routes.contact[locale]}>{t.contactCta}</ArrowLink>
          </div>
        </div>
      </section>
    </Shell>
  );
}
