import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/layout/section-header";
import { PAST_EVENT } from "@/lib/constants";
import { MEDIA_FRAME, SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

type RecapIntroProps = {
  index: string;
  speakerCount: number;
  sponsorCount: number;
};

/** /2026 の冒頭。ページの h1、数字、会場の写真 1 枚 */
export async function RecapIntro({
  index,
  speakerCount,
  sponsorCount,
}: RecapIntroProps) {
  const t = await getTranslations("recap");

  const stats = [
    { value: PAST_EVENT.attendees, label: t("stats.attendees") },
    { value: String(speakerCount), label: t("stats.speakers") },
    { value: String(sponsorCount), label: t("stats.sponsors") },
  ];

  return (
    <section id="recap" className="pb-16 pt-20 md:pb-24 md:pt-28">
      <div className={SECTION_STYLES.container}>
        <SectionHeader
          index={index}
          kicker={t("kicker")}
          title={t("title")}
          lead={t("lead")}
          mark={t("mark")}
          titleAs="h1"
        />

        <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-line-strong md:mt-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end pt-5"
            >
              <dt className="mt-2 text-xs text-ink-muted sm:text-sm">
                {stat.label}
              </dt>
              <dd className="text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl lg:text-6xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div
          className={cn(
            MEDIA_FRAME,
            "relative mt-12 aspect-[16/9] rounded-sm md:mt-16 md:aspect-[16/7]",
          )}
        >
          <Image
            src="/images/highlights/party-crowd.webp"
            alt={t("alt.crowd")}
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
