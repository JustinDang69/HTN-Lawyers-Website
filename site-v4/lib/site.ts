import type { Metadata } from "next";
import type { Locale } from "@/content/copy";
import { firmContact, offices, personName, team } from "@/content/firm";

/**
 * DEMO mode (default ON): adds noindex/nofollow and includes draft practice
 * information. Build for the official site with NEXT_PUBLIC_DEMO=false.
 */
export const DEMO = process.env.NEXT_PUBLIC_DEMO !== "false";

/** Canonical production origin (used for canonical/hreflang/OG URLs). */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.htnlawyers.com";

const OG_IMAGE = { url: "/images/og-image.png", width: 1200, height: 630, alt: "HTN Lawyers" };

export type PageKey =
  | "home"
  | "services"
  | "practiceAreas"
  | "team"
  | "about"
  | "contact"
  | "privacy"
  | "disclaimer";

/** English is the default language at the root; Vietnamese lives under /vi. */
export const routes: Record<PageKey, Record<Locale, string>> = {
  home: { en: "/", vi: "/vi" },
  services: { en: "/services", vi: "/vi/dich-vu" },
  practiceAreas: { en: "/practice-areas", vi: "/vi/linh-vuc" },
  team: { en: "/our-team", vi: "/vi/doi-ngu" },
  about: { en: "/about", vi: "/vi/gioi-thieu" },
  contact: { en: "/contact", vi: "/vi/lien-he" },
  privacy: { en: "/privacy", vi: "/vi/chinh-sach-bao-mat" },
  disclaimer: { en: "/disclaimer", vi: "/vi/mien-tru" },
};

export const primaryNav: PageKey[] = ["services", "practiceAreas", "team", "about", "contact"];

const titles: Record<PageKey, Record<Locale, string>> = {
  home: { en: "HTN Lawyers | Melbourne and Southbank", vi: "Công Ty Luật Huỳnh Thành Nhân | HTN Lawyers" },
  services: { en: "Legal Services", vi: "Dịch vụ Pháp lý" },
  practiceAreas: { en: "Practice Areas", vi: "Lĩnh vực hoạt động" },
  team: { en: "Our Team", vi: "Đội ngũ" },
  about: { en: "About the Firm", vi: "Giới thiệu" },
  contact: { en: "Contact Us", vi: "Liên hệ" },
  privacy: { en: "Privacy", vi: "Chính sách bảo mật" },
  disclaimer: { en: "Disclaimer", vi: "Miễn trừ trách nhiệm" },
};

/** Descriptions are factual (names, offices) – no marketing claims. */
const officeDescriptions = (locale: Locale) => offices.map((office) =>
  `${locale === "en" ? office.buildingEn : office.buildingVi}, ${office.address}`
).join(" · ");

const descriptions: Record<PageKey, Record<Locale, string>> = {
  home: {
    en: `HTN Lawyers — ${officeDescriptions("en")}. Phone ${firmContact.phone}.`,
    vi: `Công Ty Luật Huỳnh Thành Nhân (HTN Lawyers) — ${officeDescriptions("vi")}. Điện thoại ${firmContact.phone}.`,
  },
  services: {
    en: "Legal services provided by HTN Lawyers, Melbourne.",
    vi: "Dịch vụ pháp lý của Công Ty Luật Huỳnh Thành Nhân (HTN Lawyers), Melbourne.",
  },
  practiceAreas: {
    en: "Areas of practice of HTN Lawyers, Melbourne.",
    vi: "Các lĩnh vực hoạt động của Công Ty Luật Huỳnh Thành Nhân (HTN Lawyers).",
  },
  team: {
    en: `The team at HTN Lawyers: ${team.map((person) => personName(person, "en")).join(", ")}.`,
    vi: `Đội ngũ HTN Lawyers: ${team.map((person) => personName(person, "vi")).join(", ")}.`,
  },
  about: {
    en: "About HTN Lawyers — Trust, Excellence, Service.",
    vi: "Giới thiệu Công Ty Luật Huỳnh Thành Nhân — Tiên phong dẫn đầu chất lượng và dịch vụ.",
  },
  contact: {
    en: `Contact HTN Lawyers: ${officeDescriptions("en")} · ${firmContact.phone} · ${firmContact.email}.`,
    vi: `Liên hệ HTN Lawyers: ${officeDescriptions("vi")} · ${firmContact.phone} · ${firmContact.email}.`,
  },
  privacy: { en: "Privacy information for HTN Lawyers.", vi: "Chính sách bảo mật của HTN Lawyers." },
  disclaimer: { en: "Website disclaimer for HTN Lawyers.", vi: "Miễn trừ trách nhiệm của HTN Lawyers." },
};

export function pageMetadata(key: PageKey, locale: Locale): Metadata {
  const path = routes[key][locale];
  const title = key === "home" ? { absolute: titles[key][locale] } : titles[key][locale];
  return {
    title,
    description: descriptions[key][locale],
    alternates: {
      canonical: path,
      languages: { en: routes[key].en, vi: routes[key].vi, "x-default": routes[key].en },
    },
    openGraph: {
      title: typeof title === "string" ? `${title} | HTN Lawyers` : title.absolute,
      description: descriptions[key][locale],
      url: path,
      siteName: "HTN Lawyers",
      locale: locale === "en" ? "en_AU" : "vi_VN",
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

export function baseMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: titles.home[locale], template: "%s | HTN Lawyers" },
    description: descriptions.home[locale],
    robots: DEMO
      ? { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } }
      : { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}
