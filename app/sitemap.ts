import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";
import { abs, pages, alternates } from "@/lib/seo";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...Object.keys(pages).flatMap((path) => {
      const languages = alternates(path);
      return [languages.en, languages.th].map((url) => ({
        url,
        alternates: { languages },
      }));
    }),
    { url: abs("/blog") },
    ...(await getPublishedPosts()).map((post) => ({
      url: abs(`/blog/${post.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
