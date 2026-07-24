import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/menu",
    "/restaurant",
    "/private-dining",
    "/gifts",
    "/reservations",
    "/contact",
    "/legal/privacy",
    "/legal/cookies",
    "/legal/terms",
    "/legal/accessibility",
  ];
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/menu" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/reservations" ? 0.9 : 0.7,
  }));
}
