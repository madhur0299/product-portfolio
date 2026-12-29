import type { MetadataRoute } from "next";
import { caseStudies, contentUpdated } from "@/data/portfolio";
import { siteUrl } from "@/lib/metadata";


export default function sitemap(): MetadataRoute.Sitemap {
  const portfolioRoutes = ["work", "experience", "coach", "skills", "how-i-work", "resume"];

  return [
    {
      url: siteUrl,
      lastModified: contentUpdated,
    },
    ...portfolioRoutes.map((route) => ({
      url: `${siteUrl}/${route}`,
      lastModified: contentUpdated,
    })),
    ...caseStudies.map((caseStudy) => ({
      url: `${siteUrl}/work/${caseStudy.slug}`,
      lastModified: contentUpdated,
    })),
  ];
}
