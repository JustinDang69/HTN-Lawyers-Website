import { headings, ui, type Locale } from "@/content/copy";
import { personName, team } from "@/content/firm";
import { routes } from "@/lib/site";
import { PersonCard, Portrait, PrincipalPortrait, StaffRows } from "../blocks";
import { ArrowLink, PageHero, SectionLabel, Shell } from "../ui";

export function TeamPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const en = locale === "en";
  const [principal, ...others] = team; // order preserved from the existing site

  return (
    <Shell locale={locale} page="team">
      <PageHero
        label={t.secTeam}
        title={en ? headings.ourTeam : t.nav.team}
        visual={
          <div className="grid grid-cols-3 gap-2">
            {team.slice(0, 6).map((p) => (
              <div key={p.id} className="overflow-hidden">
                <Portrait person={p} locale={locale} className="aspect-[3/4]" sizes="12vw" />
              </div>
            ))}
          </div>
        }
      />

      <section aria-labelledby="principal" className="bg-stone text-text">
        <div className="container-site grid grid-cols-1 gap-9 py-28 md:py-40 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:items-center lg:gap-16">
          <PrincipalPortrait person={principal} locale={locale} />
          <div className="max-w-3xl">
            <SectionLabel n="01" tone="light">
              {en ? principal.titleEn : principal.titleVi}
            </SectionLabel>
            <h2 id="principal" data-r="" className="display-caps mt-10 text-[2.25rem] leading-[1.1] md:text-[3.375rem]">
              {personName(principal, locale)}
            </h2>
            <div className="mt-10 border-t border-line pt-6">
              <p className="label text-muted">{t.qualifications}</p>
              {en ? (
                <p className="mt-3 text-lg tracking-[0.08em]">{principal.credentialsEn}</p>
              ) : (
                <ul className="mt-3 space-y-1.5 text-lg">
                  {principal.credentialsVi.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      <section aria-label={t.nav.team} className="bg-ink">
        <div className="container-site py-28 md:py-40">
          <SectionLabel n="02">{t.teamLabel}</SectionLabel>
          <div className="mt-12">
            <StaffRows people={others} renderCard={(person) => <PersonCard person={person} locale={locale} />} />
          </div>
          <div className="mt-14">
            <ArrowLink href={routes.contact[locale]}>{t.contactCta}</ArrowLink>
          </div>
        </div>
      </section>
    </Shell>
  );
}
