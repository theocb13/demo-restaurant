import type { MetadataRoute } from "next";
import { resto } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: resto.url, changeFrequency: "monthly", priority: 1 },
    { url: `${resto.url}/mentions-legales`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
