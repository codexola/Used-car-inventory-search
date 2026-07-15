import type { MetadataRoute } from "next";
import { CARS } from "@/data/cars";

const BASE = "https://carfront-demo.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/cars`, changeFrequency: "hourly", priority: 0.9 },
  ];

  const carRoutes: MetadataRoute.Sitemap = CARS.map((c) => ({
    url: `${BASE}/cars/${c.id}`,
    lastModified: c.updatedAt,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  return [...staticRoutes, ...carRoutes];
}
