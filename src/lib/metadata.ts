import type { Metadata } from "next";
import { type Locale, METADATA, OG_IMAGE_PATH, SITE_URL } from "./constants";

type PageOverrides = {
  /** ページのパス（"/2026" など）。canonical と OG の url に使う */
  path?: string;
  title?: string;
  description?: string;
  /** OGP 画像のパス（1200x630 の JPEG）。省略時はサイト共通の画像 */
  imagePath?: string;
};

/**
 * ロケールに応じたメタデータを生成。下層ページは path / title / description / imagePath を渡す
 */
export function getMetadata(
  locale: Locale,
  { path = "/", imagePath = OG_IMAGE_PATH, ...overrides }: PageOverrides = {},
): Metadata {
  const metadata = { ...METADATA[locale], ...overrides };
  const alternateLocale = locale === "ja" ? "en" : "ja";
  const currentUrl = `${SITE_URL}${path}`;
  const ogImageUrl = `${SITE_URL}${imagePath}`;

  const keywords =
    locale === "ja"
      ? [
          "XRP TOKYO",
          "XRP TOKYO 2027",
          "XRPL Japan",
          "XRP Ledger",
          "RWA",
          "DeFi",
          "NFT",
          "ブロックチェーン",
          "Web3",
          "イベント",
          "東京",
          "TEAMZ Summit",
        ]
      : [
          "XRP TOKYO",
          "XRP TOKYO 2027",
          "XRPL Japan",
          "XRP Ledger",
          "RWA",
          "DeFi",
          "NFT",
          "blockchain",
          "Web3",
          "event",
          "Tokyo",
          "TEAMZ Summit",
        ];

  return {
    title: metadata.title,
    description: metadata.description,
    keywords,
    authors: [{ name: "XRPL Japan" }],
    metadataBase: new URL(SITE_URL),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: metadata.title,
          type: "image/jpeg",
        },
      ],
      url: currentUrl,
      type: "website",
      locale: locale === "ja" ? "ja_JP" : "en_US",
      alternateLocale: alternateLocale === "ja" ? "ja_JP" : "en_US",
      siteName: "XRP TOKYO",
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: currentUrl,
    },
  };
}
