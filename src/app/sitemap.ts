import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://redjewelsventures.com";
  const routes = [
    "",
    "/about",
    "/gallery",
    "/contact",
    "/mens-football",
    "/mens-football/about",
    "/mens-football/seasons",
    "/mens-football/achievements",
    "/mens-football/contact",
    "/womens-football",
    "/womens-football/about",
    "/womens-football/seasons",
    "/womens-football/achievements",
    "/womens-football/contact",
    "/constructions",
    "/constructions/about",
    "/constructions/projects",
    "/constructions/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
