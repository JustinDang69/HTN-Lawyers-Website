import { enPracticeAreas, viPracticeAreas, type Locale } from "./copy";

type Visual = "courthouse" | "scales" | "files" | "commercial";
export type Practice = { slug: string; title: string; visual: Visual; related: readonly number[] };

// Twelve primary areas followed by three existing companion topics.
export const primaryPracticeCount = 12;
const entries: readonly (readonly [string, Visual, readonly number[]])[] = [
  ["criminal-law", "courthouse", [1, 9]],
  ["civil-law", "courthouse", [6, 13, 12]],
  ["property-law", "files", [5, 6]],
  ["immigration-law", "files", [9, 14]],
  ["family-law", "scales", [5, 2]],
  ["wills-and-estates", "files", [2, 4]],
  ["consumer-and-commercial-law", "commercial", [7, 1]],
  ["company-law", "commercial", [6, 8]],
  ["taxation-law", "commercial", [7, 6]],
  ["human-rights-law", "scales", [10, 3, 14]],
  ["employment-law", "scales", [11, 9]],
  ["workcover-law", "scales", [10, 13]],
  ["transport-accident-law", "courthouse", [13, 1]],
  ["personal-injury-law", "scales", [12, 11]],
  ["administrative-law", "courthouse", [9, 3]],
];

export function practiceAreas(locale: Locale): Practice[] {
  const titles = locale === "en" ? enPracticeAreas : viPracticeAreas;
  return titles.map((title, index) => {
    const [slug, visual, related] = entries[index];
    return { slug, title, visual, related };
  });
}

export function practicePath(locale: Locale, slug: string) {
  return `${locale === "en" ? "/practice-areas" : "/vi/linh-vuc"}/${slug}`;
}

export function practiceRows(locale: Locale, areas = practiceAreas(locale)) {
  return areas.map(({ title, slug }) => ({ title, href: practicePath(locale, slug) }));
}

export function primaryPracticeRows(locale: Locale) {
  return practiceRows(locale, practiceAreas(locale).slice(0, primaryPracticeCount));
}
