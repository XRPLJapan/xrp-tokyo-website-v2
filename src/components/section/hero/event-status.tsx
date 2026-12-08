import { getLocale, getTranslations } from "next-intl/server";
import { EVENT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** 日程の表示。終了日があれば範囲で出す */
function formatDates(locale: string, start: string, end: string | null) {
  const format = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "Asia/Tokyo",
  });
  return end
    ? format.formatRange(new Date(start), new Date(end))
    : format.format(new Date(start));
}

/**
 * 決まったこと / 未定のことの一覧。EVENT_INFO の値をそのまま出し、null の項目は「未定」にする。
 * 決まった順に埋まっていくこと自体を告知として使う
 */
export async function EventStatus({ className }: { className?: string }) {
  const [t, locale] = await Promise.all([
    getTranslations("hero.status"),
    getLocale(),
  ]);

  const edition = t("editionValue", { year: String(EVENT_INFO.year) });
  const rows: { key: string; label: string; value: string | null }[] = [
    {
      key: "edition",
      label: t("edition"),
      value: EVENT_INFO.confirmed
        ? edition
        : `${edition}${t("planningSuffix")}`,
    },
    {
      key: "dates",
      label: t("dates"),
      value: EVENT_INFO.startDateIso
        ? formatDates(locale, EVENT_INFO.startDateIso, EVENT_INFO.endDateIso)
        : null,
    },
    { key: "venue", label: t("venue"), value: EVENT_INFO.venue },
    {
      key: "tickets",
      label: t("tickets"),
      value: EVENT_INFO.ticketUrl ? t("onSale") : null,
    },
  ];

  return (
    <dl
      aria-label={t("label")}
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 sm:grid-cols-[auto_auto_auto_auto] sm:justify-start sm:gap-x-10",
        className,
      )}
    >
      {rows.map((row) => (
        <div key={row.key}>
          <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
            {row.label}
          </dt>
          <dd
            className={cn(
              "mt-1.5 flex items-center gap-2 text-sm",
              row.value ? "text-foreground" : "text-ink-muted",
            )}
          >
            {row.value ?? (
              <>
                {/* 未定の印。意味は「未定」の文字が持つので、点は飾り */}
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-ink-muted motion-safe:animate-pulse"
                />
                {t("tba")}
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
