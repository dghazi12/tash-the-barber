import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.siteUrl, lastModified: new Date() },
    { url: `${site.siteUrl}/privacy`, lastModified: new Date() },
  ];
}
