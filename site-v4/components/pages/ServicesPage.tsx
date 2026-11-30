import { enServicesStatement, ui, type Locale } from "@/content/copy";
import { legalServices, serviceGroups } from "@/content/services";
import { routes } from "@/lib/site";
import { Scales } from "../Motifs";
import { ArrowLink, PageHero, SectionLabel, Shell } from "../ui";

export function ServicesPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const services = legalServices(locale);
  return (
    <Shell locale={locale} page="services">
      <PageHero
        label={t.secServices}
        title={t.nav.services}
        compactTitle
        spacious
        lede={locale === "en" ? <p>{enServicesStatement}</p> : undefined}
        visual={
          <div className="flex aspect-square items-center justify-center bg-char p-12">
            <Scales className="w-full max-w-[18rem] text-gold/85" />
          </div>
        }
      />
      <section className="bg-stone text-text">
        <div className="container-site grid gap-14 py-32 md:py-44 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel as="h2" n="01" tone="light">{t.ourServices}</SectionLabel>
          </div>
          <div className="space-y-[3.25rem] lg:col-span-8">
            {serviceGroups.map(({ title, start, end }) => (
              <div key={start}>
                <h3 className="label mb-4 text-gold-deep">{title[locale]}</h3>
                <ul role="list" className="divide-y divide-line border-y border-line">
                  {services.slice(start, end).map(({ slug, title, description }) => (
                    <li key={slug} id={slug} data-service className="scroll-mt-24 py-9 md:py-10">
                      <h4 className="capitalise-first font-display text-lg leading-snug md:text-[1.375rem]">{title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-wrap gap-x-10 gap-y-4">
              <ArrowLink href={routes.practiceAreas[locale]} tone="light">{t.nav.practiceAreas}</ArrowLink>
              <ArrowLink href={routes.contact[locale]} tone="light">{t.contactCta}</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
