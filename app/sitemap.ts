import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/a-propos`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/nos-projets`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/nous-soutenir`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/declaration-accessibilite`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/mentions-legales`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/confidentialite`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
