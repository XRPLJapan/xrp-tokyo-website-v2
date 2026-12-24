/**
 * イベント情報の定数定義
 */

/**
 * 今回（2027）の開催情報。未確定の項目は null にしておき、確定したらここだけ書き換える。
 * - startDateIso / endDateIso が null の間は JSON-LD（Event）を出力しない
 * - ticketUrl が null の間はチケット CTA の代わりに X フォロー CTA を出す（src/components/primary-cta-link.tsx）
 * - confirmed / startDateIso / venue / ticketUrl はトップの状態一覧（src/components/section/hero/event-status.tsx）にも出る。null の項目は「未定」
 */
export const EVENT_INFO: {
  year: number;
  /** 開催そのものが確定したら true。false の間は「計画中」と出す */
  confirmed: boolean;
  startDateIso: string | null;
  endDateIso: string | null;
  location: string;
  /** 会場名（例: "八芳園"）。未定なら null */
  venue: string | null;
  locationUrl: string | null;
  host: string;
  ticketUrl: string | null;
} = {
  year: 2027,
  confirmed: false,
  startDateIso: null,
  endDateIso: null,
  location: "東京",
  venue: null,
  locationUrl: null,
  host: "XRPL Japan",
  ticketUrl: null,
};

/** 前回（2026）の開催実績。/2026 の記録ページで使う */
export const PAST_EVENT = {
  attendees: "3,000+",
} as const;

export const SOCIAL_LINKS = {
  x: "https://x.com/XRPLJapan",
  linkedin: "https://www.linkedin.com/company/xrpl-japan",
} as const;

export const SPONSOR_LINKS = {
  teamz: "https://forms.gle/2EA5CyN4sZJB3aNZ6",
} as const;

export const LOCALES = [
  { code: "ja", label: "日本語", shortLabel: "JA" },
  { code: "en", label: "English", shortLabel: "EN" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

/**
 * サイトの基本情報
 * 本番: https://xrp-tokyo.io
 * OGP など絶対URLはここを参照。vercel.app は dev へリダイレクトするため使用しない。
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://xrp-tokyo.io";

/**
 * メタデータ用の説明文
 */
export const METADATA = {
  ja: {
    title: "XRP Tokyo 2027",
    description:
      "「XRP Tokyo 2027」は、XRPL Japanが主催するアジア最大級のXRPカンファレンス。2027年に東京で開催予定です。XRP Ledgerの決済・RWA・DeFiをテーマに、国内外の開発者・企業・投資家が集まります。日程・会場・チケット情報は順次公開します。",
  },
  en: {
    title: "XRP Tokyo 2027",
    description:
      "Official website of XRP Tokyo 2027, Asia's largest XRP conference hosted by XRPL Japan, coming to Tokyo in 2027. Payments, RWA and DeFi on the XRP Ledger. Dates, venue and tickets will be announced here.",
  },
} as const;

/**
 * OGP画像のパス
 */
export const OG_IMAGE_PATH = "/ogp.jpg";

/** 2026 の記録（/2026）の OGP 画像 */
export const OG_IMAGE_PATH_2026 = "/images/brand/ogp-2026.jpg";
