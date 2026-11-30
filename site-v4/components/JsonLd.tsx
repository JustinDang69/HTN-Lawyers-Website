import { brand, offices } from "@/content/firm";
import { SITE_URL } from "@/lib/site";

/** Structured data built only from existing factual content. */
export function FirmJsonLd({ locale }: { locale: "en" | "vi" }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": offices.map((o) => ({
      "@type": "LegalService",
      "@id": `${SITE_URL}/#${o.id}`,
      name: o.nameEn,
      ...(locale === "vi" ? { alternateName: `${brand.viFirmPrefix} Huỳnh Thành Nhân` } : {}),
      url: SITE_URL,
      telephone: o.phone,
      email: o.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: o.addressLines[0],
        addressLocality: o.locality,
        addressRegion: "VIC",
        postalCode: o.postcode,
        addressCountry: "AU",
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
