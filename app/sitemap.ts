
import type { MetadataRoute } from "next";

const siteUrl = "https://www.therealtrack.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/buy",
    "/rent",
    "/about",
    "/contact",
    "/list-property",
    "/locations/dadri",
    "/locations/greater-noida",
    "/locations/noida",
  ];

  return pages.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
