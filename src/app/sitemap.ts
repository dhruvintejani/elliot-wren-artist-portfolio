import type { MetadataRoute } from "next";
import { journalEntries } from "@/data/journal";

const siteUrl = "https://elliot-wren-artist-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/music", "/live", "/journal", "/gallery", "/book"];
  const staticPages = pages.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" as const : "monthly" as const,
    priority: path === "" ? 1 : 0.7
  }));

  const stories = journalEntries.map((entry) => ({
    url: `${siteUrl}/journal/${entry.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.55
  }));

  return [...staticPages, ...stories];
}