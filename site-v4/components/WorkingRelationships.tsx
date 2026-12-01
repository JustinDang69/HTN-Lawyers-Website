import type { Locale } from "@/content/copy";
import { PartnerLogoGrid } from "./PartnerLogoGrid";

/**
 * "Working relationships" — the approved grid of ten original organisation marks.
 * Shared by the About page and the homepage so the logo inventory, heading and
 * spacing stay identical in both places (and in both languages).
 * Non-endorsement and PEXA attribution remain on the standalone Disclaimer pages.
 */
export function WorkingRelationships({
  locale,
  headingClassName = "text-[2rem] sm:text-[2.75rem] lg:text-[3.25rem]",
}: {
  locale: Locale;
  headingClassName?: string;
}) {
  const en = locale === "en";
  return (
    <section aria-labelledby="working-relationships" className="border-t border-line-dark bg-night">
      <div className="container-site py-24 md:py-32">
        <h2 id="working-relationships" data-r="" className={`display-caps max-w-3xl ${headingClassName}`}>
          {en ? "Working relationships" : "Quan hệ đối tác"}
        </h2>
        <PartnerLogoGrid />
      </div>
    </section>
  );
}
