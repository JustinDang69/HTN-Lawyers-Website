import Link from "next/link";
import type { Locale } from "@/content/copy";
import { routes } from "@/lib/site";

/**
 * Interim logo: the original Lady Justice mark (recoloured from the firm's
 * PNG) with the "HTN LAWYERS" name typeset. Replace with the firm's vector
 * lockup when supplied.
 */
export function Brand({
  locale,
  tone = "light",
  size = "md",
}: {
  locale: Locale;
  tone?: "light" | "dark";
  size?: "md" | "lg";
}) {
  const mark = tone === "light" ? "/images/brand/mark-gold.png" : "/images/brand/mark-ink.png";
  return (
    <Link
      href={routes.home[locale]}
      className="group inline-flex shrink-0 items-center gap-2.5 xs:gap-3"
      aria-label={locale === "en" ? "HTN Lawyers — home" : "HTN Lawyers — trang chủ"}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={mark}
        alt=""
        width={size === "lg" ? 34 : 26}
        height={size === "lg" ? 52 : 40}
        className={size === "lg" ? "h-[52px] w-auto" : "h-9 w-auto xs:h-10"}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display font-semibold tracking-[0.1em] xs:tracking-[0.14em] ${
            size === "lg" ? "text-2xl" : "text-[0.9375rem] xs:text-[1.25rem]"
          } ${tone === "light" ? "text-ivory" : "text-ink"}`}
        >
          HTN LAWYERS
        </span>
      </span>
    </Link>
  );
}
