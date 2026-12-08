import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/layout/section-header";
import { AGENDA_ITEMS, type AgendaItem } from "@/config/agenda";
import type { Speaker } from "@/config/speakers";
import type { Locale } from "@/lib/constants";
import { pickLocalizedString } from "@/lib/i18n-fields";
import {
  type AgendaSpeakerProfile,
  buildSpeakerProfileMap,
} from "@/lib/speakers";
import { MEDIA_FRAME, SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

type ChapterId = "morning" | "afternoon" | "night";

/** 章の横に置く写真（元画像が小さいので、章の列幅以上には広げない） */
const CHAPTER_PHOTOS: Record<
  ChapterId,
  { src: string; altKey: string; width: number; height: number }[]
> = {
  morning: [
    {
      src: "/images/highlights/conference-hall.webp",
      altKey: "alt.hall",
      width: 556,
      height: 371,
    },
  ],
  afternoon: [],
  night: [
    {
      src: "/images/highlights/party-conversation.webp",
      altKey: "alt.conversation",
      width: 494,
      height: 330,
    },
    {
      src: "/images/highlights/party-networking.webp",
      altKey: "alt.networking",
      width: 458,
      height: 306,
    },
  ],
};

function chapterOf({ start }: AgendaItem): ChapterId {
  if (start < "12:00") return "morning";
  if (start < "18:00") return "afternoon";
  return "night";
}

/** 章ごとのセッション（静的データなのでモジュール読み込み時に一度だけ分ける） */
const CHAPTERS = (["morning", "afternoon", "night"] as const)
  .map((id) => ({
    id,
    items: AGENDA_ITEMS.filter((item) => chapterOf(item) === id),
  }))
  .filter((chapter) => chapter.items.length > 0);

type ProgramSectionProps = {
  index: string;
  speakers: Speaker[];
  locale: Locale;
};

/**
 * 2026 のプログラム。午前・午後・夜の 3 章に分け、章ごとに縦組みの見出しと写真を添える。
 * （旧 /agenda。/agenda は /2026#program にリダイレクトしている）
 */
export async function ProgramSection({
  index,
  speakers,
  locale,
}: ProgramSectionProps) {
  const [t, tRecap] = await Promise.all([
    getTranslations("program"),
    getTranslations("recap"),
  ]);
  const speakerMap = buildSpeakerProfileMap(speakers, locale);

  return (
    <section
      id="program"
      className={cn(
        "scroll-mt-16 border-t border-line",
        SECTION_STYLES.padding,
      )}
    >
      <div className={SECTION_STYLES.container}>
        <SectionHeader
          index={index}
          kicker={t("kicker")}
          title={t("title")}
          lead={t("lead")}
        />

        <div className="mt-14 md:mt-20">
          {CHAPTERS.map((chapter) => (
            <div
              key={chapter.id}
              className="grid grid-cols-[minmax(0,1fr)] gap-6 border-t border-line-strong pt-8 pb-14 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12 lg:pt-10 lg:pb-20"
            >
              <div className="flex flex-col gap-6">
                <h3
                  className={cn(
                    "w-fit font-mincho text-3xl font-extrabold leading-[1.25] text-foreground",
                    locale === "ja" &&
                      "lg:tate lg:text-6xl lg:tracking-[0.06em]",
                  )}
                >
                  {t(`chapters.${chapter.id}`)}
                </h3>
                {CHAPTER_PHOTOS[chapter.id].length > 0 ? (
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                    {CHAPTER_PHOTOS[chapter.id].map((photo) => (
                      <div
                        key={photo.src}
                        className={cn(MEDIA_FRAME, "rounded-sm")}
                      >
                        <Image
                          src={photo.src}
                          alt={tRecap(photo.altKey)}
                          width={photo.width}
                          height={photo.height}
                          sizes="(min-width: 1024px) 200px, 50vw"
                          className="h-auto w-full"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              <ol className="divide-y divide-line">
                {chapter.items.map((item) => (
                  <ProgramRow
                    key={`${item.start}-${item.title}`}
                    item={item}
                    locale={locale}
                    speakerMap={speakerMap}
                    moderatorLabel={t("moderator")}
                  />
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramRow({
  item,
  locale,
  speakerMap,
  moderatorLabel,
}: {
  item: AgendaItem;
  locale: Locale;
  speakerMap: Map<string, AgendaSpeakerProfile>;
  moderatorLabel: string;
}) {
  const title = pickLocalizedString(locale, item.title, item.titleJa);
  const notice = pickLocalizedString(locale, item.notice, item.noticeJa);
  const people = [
    ...item.speakerNames.map((name) => ({ name, tag: undefined })),
    ...(item.moderatorNames ?? []).map((name) => ({
      name,
      tag: moderatorLabel,
    })),
  ];

  return (
    <li className="grid grid-cols-[minmax(0,1fr)] gap-2 py-6 first:pt-0 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-6">
      <p className="font-mono text-sm text-ink-muted tabular-nums">
        <time>{item.end ? `${item.start}–${item.end}` : item.start}</time>
      </p>
      <div>
        {item.track ? (
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-text">
            {item.track}
          </p>
        ) : null}
        <h4 className="mt-1.5 text-lg [overflow-wrap:anywhere] font-semibold leading-snug text-foreground md:text-xl">
          {title}
        </h4>
        {notice ? (
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {notice}
          </p>
        ) : null}
        {people.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {people.map(({ name, tag }) => {
              const profile = speakerMap.get(name);
              return (
                <li
                  key={`${name}-${tag ?? "speaker"}`}
                  className="flex min-w-0 items-center gap-3"
                >
                  <span
                    className={cn(
                      MEDIA_FRAME,
                      "relative size-10 shrink-0 rounded-full",
                    )}
                  >
                    {profile?.image ? (
                      <Image
                        src={profile.image}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover object-top"
                      />
                    ) : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">
                      {profile?.name ?? name}
                      {tag ? (
                        <span className="ml-2 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-ink-muted">
                          {tag}
                        </span>
                      ) : null}
                    </span>
                    {profile?.company ? (
                      <span className="block text-xs text-ink-muted">
                        {profile.company}
                      </span>
                    ) : null}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </li>
  );
}
