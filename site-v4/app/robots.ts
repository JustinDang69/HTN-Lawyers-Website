import type { MetadataRoute } from "next";
import { DEMO, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Demo: crawling is allowed so search engines can see the noindex/nofollow
  // directives on every page (blocking crawling would hide them).
  return DEMO
    ? { rules: { userAgent: "*", allow: "/" } }
    : { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
