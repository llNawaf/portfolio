import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";


export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${siteUrl}/en`, ar: `${siteUrl}/ar` };
  return ["en", "ar"].map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
