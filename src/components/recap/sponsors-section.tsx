import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/layout/section-header";
import { Tier } from "@/config/enums";
import type { Sponsor } from "@/lib/site-data";
import { SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

/** 表示順。上位 Tier ほどロゴを大きく（列を少なく）する */
/**
 * ロゴ枠の大きさ。上位ほど大きく見せる（タイトルは 1 社を幅いっぱい、プラチナは 2 列）。
 * ロゴの元画像は幅 300〜500px ほどなので、余白で表示幅を抑えて引き伸ばさない
 */
const FRAME = {
  title: {
    box: "aspect-[2/1] p-8 sm:aspect-[3/1] sm:px-[24%] sm:py-14",
    sizes: "(min-width: 640px) 520px, 80vw",
  },
  platinum: {
    box: "aspect-[2/1] p-4 sm:p-12",
    sizes: "(min-width: 640px) 380px, 40vw",
  },
  default: {
    box: "aspect-[2/1] p-3.5",
    sizes: "(min-width: 1024px) 200px, 30vw",
  },
} as const;
type FrameSize = keyof typeof FRAME;

const TIER_ORDER: { tier: Tier; cols: string; frame?: FrameSize }[] = [
  { tier: Tier.Title, cols: "grid-cols-1", frame: "title" },
  { tier: Tier.Platinum, cols: "grid-cols-2", frame: "platinum" },
  { tier: Tier.Gold, cols: "grid-cols-3 sm:grid-cols-4" },
  { tier: Tier.Silver, cols: "grid-cols-3 sm:grid-cols-4" },
  { tier: Tier.Bronze, cols: "grid-cols-3 sm:grid-cols-5" },
  { tier: Tier.Research, cols: "grid-cols-3 sm:grid-cols-5" },
  { tier: Tier.Supporter, cols: "grid-cols-3 sm:grid-cols-5" },
  { tier: Tier.Media, cols: "grid-cols-3 sm:grid-cols-5" },
  { tier: Tier.Education, cols: "grid-cols-3 sm:grid-cols-5" },
  { tier: Tier.Community, cols: "grid-cols-3 sm:grid-cols-5" },
];

/** 2026 のスポンサー・パートナー全社を Tier ごとに */
export async function SponsorsSection({
  index,
  sponsors,
}: {
  index: string;
  sponsors: Sponsor[];
}) {
  const t = await getTranslations("sponsors");

  const groups = TIER_ORDER.map(({ tier, cols, frame = "default" }) => ({
    tier,
    cols,
    frame,
    items: sponsors.filter((s) => s.tier === tier),
  })).filter((group) => group.items.length > 0);

  return (
    <section
      id="sponsors"
      className={cn("border-t border-line", SECTION_STYLES.padding)}
    >
      <div className={SECTION_STYLES.container}>
        <SectionHeader
          index={index}
          kicker={t("kicker")}
          title={t("title")}
          lead={t("lead", { count: sponsors.length })}
        />

        <div className="mt-14 space-y-12 md:mt-20">
          {groups.map((group) => (
            <div
              key={group.tier}
              className="grid gap-4 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12"
            >
              <h3 className={cn(SECTION_STYLES.kicker, "lg:pt-3")}>
                {t(`tiers.${group.tier}`)}
              </h3>
              <ul className={cn("grid gap-3", group.cols)}>
                {group.items.map((sponsor) => (
                  <li key={`${sponsor.name}-${sponsor.logo ?? ""}`}>
                    <SponsorLogo sponsor={sponsor} frame={group.frame} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** スポンサーロゴの枠。リンクがあれば hover で 2px 浮いて枠線が明るくなる */
function SponsorLogo({
  sponsor,
  frame,
}: {
  sponsor: Sponsor;
  frame: FrameSize;
}) {
  const className = cn(
    "relative flex w-full items-center justify-center overflow-hidden rounded-md border transition-[transform,border-color] duration-150 ease-out",
    FRAME[frame].box,
    sponsor.forceWhiteBackground
      ? "border-transparent bg-white"
      : "border-line bg-foreground/[0.03]",
    sponsor.website &&
      "hover:-translate-y-0.5 hover:border-foreground/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/70",
  );

  // ロゴがない団体は名前を文字で出す
  const logo = sponsor.logo ? (
    <span
      className={cn(
        "relative block h-full w-full",
        sponsor.logoInset && "p-1.5",
      )}
    >
      <span className="relative block h-full w-full">
        <Image
          src={sponsor.logo}
          alt={sponsor.name}
          fill
          sizes={FRAME[frame].sizes}
          className={cn(
            "object-contain",
            sponsor.whiteLogo && "brightness-0 invert",
          )}
        />
      </span>
    </span>
  ) : (
    <span className="text-center text-xs font-semibold text-foreground">
      {sponsor.name}
    </span>
  );

  return sponsor.website ? (
    <a
      href={sponsor.website}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {logo}
    </a>
  ) : (
    <div className={className}>{logo}</div>
  );
}
