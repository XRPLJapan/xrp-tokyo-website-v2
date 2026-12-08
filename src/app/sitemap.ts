import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

/**
 * sitemap.xmlを生成
 * 検索エンジンにサイト構造を伝える
 * （Cookie ベース i18n のため URL は / と /2026 のみ。/agenda は /2026 へリダイレクト）
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
