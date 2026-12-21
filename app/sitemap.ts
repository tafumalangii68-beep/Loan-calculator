import type { MetadataRoute } from "next";
import { loanTypes } from "@/data/loan-types";
import { guides } from "@/data/guides";
import { calculatorGuides } from "@/data/calculator-guides";
import { countries } from "@/data/countries";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { getCountryImage, getPageImage } from "@/lib/images";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Each entry lists the page's illustration, so image search can find it.
  const page = (path: string, lastModified: string, priority: number): MetadataRoute.Sitemap[number] => {
    const country = countries.find((c) => `/${c.slug}` === path);
    const image = country ? getCountryImage(country.slug, country.region) : getPageImage(path);
    return {
      url: absoluteUrl(path),
      lastModified,
      priority,
      ...(image && { images: [absoluteUrl(image.src)] }),
    };
  };
  const launched = "2026-11-13";
  // Guides launch and the site-wide SEO update (country titles and links).
  const topicsLaunched = "2026-12-21";
  const europeLaunched = "2026-11-17";

  return [
    page("/", topicsLaunched, 1),
    ...loanTypes.map((p) => page(`/${p.slug}`, topicsLaunched, 0.9)),
    page("/countries", europeLaunched, 0.8),
    ...countries.map((c) => page(`/${c.slug}`, topicsLaunched, 0.8)),
    page("/blog", launched, 0.6),
    ...guides.map((g) => page(`/blog/${g.slug}`, g.updated, 0.7)),
    page("/guides", topicsLaunched, 0.6),
    ...calculatorGuides.map((g) => page(`/guides/${g.slug}`, g.updated, 0.7)),
    page("/faq", launched, 0.5),
    page("/about", launched, 0.4),
    page("/contact", launched, 0.3),
    page("/disclaimer", siteConfig.legalUpdated, 0.2),
    page("/privacy-policy", siteConfig.legalUpdated, 0.2),
    page("/terms-and-conditions", siteConfig.legalUpdated, 0.2),
    page("/cookie-policy", siteConfig.legalUpdated, 0.2),
  ];
}
