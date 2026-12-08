import { EVENT_INFO, OG_IMAGE_PATH, SITE_URL } from "@/lib/constants";

/**
 * イベント情報の構造化データ（JSON-LD）を生成
 * Schema.org Event schemaを使用。
 * Event は startDate が必須のため、日程が未確定（null）の間は出力しない。
 */
export function StructuredData() {
  if (!EVENT_INFO.startDateIso) return null;

  const name = `XRP Tokyo ${EVENT_INFO.year}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Event",
    name,
    description: `「${name}」は、XRPL Japanが主催するアジア最大級のXRPカンファレンス。XRP Ledgerの決済・RWA・DeFiをテーマに、国内外の開発者・企業・投資家が集まります。`,
    startDate: EVENT_INFO.startDateIso,
    endDate: EVENT_INFO.endDateIso ?? undefined,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: EVENT_INFO.venue ?? EVENT_INFO.location,
      url: EVENT_INFO.locationUrl ?? undefined,
    },
    organizer: {
      "@type": "Organization",
      name: EVENT_INFO.host,
      url: SITE_URL,
    },
    offers: EVENT_INFO.ticketUrl
      ? {
          "@type": "Offer",
          url: EVENT_INFO.ticketUrl,
          availability: "https://schema.org/InStock",
        }
      : undefined,
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    url: SITE_URL,
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
