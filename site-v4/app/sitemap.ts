import type { MetadataRoute } from "next";
import { routes, SITE_URL } from "@/lib/site";
import { practiceAreas, practicePath } from "@/content/practice";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = Object.values(routes).flatMap((r) =>
    (["en", "vi"] as const).map((loc) => ({
      url: `${SITE_URL}${r[loc] === "/" ? "" : r[loc]}`,
      alternates: {
        languages: { en: `${SITE_URL}${r.en === "/" ? "" : r.en}`, vi: `${SITE_URL}${r.vi}` },
      },
    })),
  );
  const viSlugs = new Set(practiceAreas("vi").map(({ slug }) => slug));
  const details = practiceAreas("en").flatMap(({ slug }) => {
    const en = SITE_URL + practicePath("en", slug);
    if (!viSlugs.has(slug)) return [{ url: en }];
    const vi = SITE_URL + practicePath("vi", slug);
    const alternates = { languages: { en, vi } };
    return [{ url: en, alternates }, { url: vi, alternates }];
  });
  return [...main, ...details];
}
