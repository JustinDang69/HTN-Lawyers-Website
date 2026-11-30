import { headings, ui, type Locale } from "@/content/copy";
import { firmContact, office, offices } from "@/content/firm";
import { MapEmbed } from "../MapEmbed";
import { OfficeBlock } from "../blocks";
import { FirmJsonLd } from "../JsonLd";
import { PageHero, Shell } from "../ui";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const en = locale === "en";
  return (
    <Shell locale={locale} page="contact">
      <FirmJsonLd locale={locale} />
      <PageHero
        label={t.secContact}
        title={en ? headings.contactUs : t.nav.contact}
        visual={
          <figure className="zoom relative aspect-[4/5] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/offices/skr-portrait-dusk.webp" alt={en ? office.photo.altEn : office.photo.altVi} width={900} height={1090} className="h-full w-full object-cover" />
          </figure>
        }
      >
        <a href={firmContact.phoneHref} className="mt-10 inline-block font-display text-[2.5rem] leading-none text-ivory hover:text-gold md:text-[3.25rem]">
          {firmContact.phone}
        </a>
        <p className="mt-4"><a className="link-quiet text-ivory" href={`mailto:${firmContact.email}`}>{firmContact.email}</a></p>
      </PageHero>

      <section aria-label={en ? "Office locations" : "Địa điểm văn phòng"} className="bg-stone text-text">
        <div className="container-site grid gap-12 py-24 md:grid-cols-2 md:py-32">
          {offices.map((location) => (
            <div key={location.id} className="space-y-6">
              <OfficeBlock office={location} locale={locale} tone="light" photo />
              <MapEmbed src={location.mapEmbed} title={t.mapTitle(en ? location.nameEn : location.nameVi)} label={t.loadMap} address={location.address} />
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
