import { getTranslations } from "next-intl/server";
import { SealMark } from "@/components/brand/seal-mark";
import { SectionKicker } from "@/components/layout/section-header";
import { Sentences } from "@/components/layout/sentences";
import { PrimaryCtaLink, SponsorCtaLink } from "@/components/primary-cta-link";
import { SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

/**
 * 締め: 2027 の最新情報への導線。id="updates" はスマホの固定 CTA が「同じボタンが見えている」判定に使う。
 */
export async function ClosingSection({ index }: { index: string }) {
  const t = await getTranslations("closing");

  return (
    <section
      id="updates"
      className="border-t border-line pb-24 pt-24 md:pb-32 md:pt-36"
    >
      <div
        className={cn(
          SECTION_STYLES.container,
          "grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16",
        )}
      >
        <div>
          <SealMark className="size-12" />
          <SectionKicker index={index} kicker={t("kicker")} className="mt-8" />
          <h2
            className={cn(
              SECTION_STYLES.heading,
              "mt-5 max-w-4xl text-4xl leading-[1.1] sm:text-5xl md:text-7xl",
            )}
          >
            {t("title")}
          </h2>
          <p className={cn(SECTION_STYLES.lead, "mt-6 max-w-xl")}>
            <Sentences text={t("lead")} />
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <PrimaryCtaLink location="closing" />
            <SponsorCtaLink location="closing" />
          </div>
        </div>
        {/* 縦組みの結び。装飾なので読み上げない */}
        <span
          aria-hidden="true"
          className={cn(
            SECTION_STYLES.tate,
            "hidden text-[clamp(4rem,9vh,6.5rem)] lg:block lg:border-l lg:border-line lg:pl-12",
          )}
        >
          {t("mark")}
        </span>
      </div>
    </section>
  );
}
