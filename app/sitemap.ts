import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const siteUrl = "https://sharminakter.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: siteUrl, lastModified: new Date() },
    ...projectRoutes,
  ];
}
