import type { MetadataRoute } from "next";

const base = "https://annthe.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/about", "/contact"].map((path) => ({
    url: base + path,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
