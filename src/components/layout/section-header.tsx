import type { ReactNode } from "react";
import { Sentences } from "@/components/layout/sentences";
import { SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

/** 見出し上の「01 / KICKER」 */
export function SectionKicker({
  index,
  kicker,
  className,
}: {
  index: string;
  kicker: string;
  className?: string;
}) {
  return (
    <p className={cn(SECTION_STYLES.kicker, className)}>
      <span className="text-brand-text">{index}</span>
      <span className="mx-2 text-foreground/30">/</span>
      {kicker}
    </p>
  );
}

type SectionHeaderProps = {
  /** 見出し上の番号（"01" など）。並び順はページ側で決めて渡す */
  index: string;
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  /** 見出しの要素。ページの主見出しにするときは h1 */
  titleAs?: "h1" | "h2";
  /** 右端に縦組みの明朝で置く印（「記録」など）。装飾なので読み上げない。lg 以上のみ */
  mark?: string;
};

/**
 * セクション見出し。左揃えで、見出し（既定は h2）が常にセクションの最初の要素になる。
 * デスクトップでは見出し（左 7 列）とリード文（右 4〜5 列）を下端で揃える。
 */
export function SectionHeader({
  index,
  kicker,
  title,
  lead,
  mark,
  titleAs: Title = "h2",
}: SectionHeaderProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
      <div className="lg:col-span-7">
        <SectionKicker index={index} kicker={kicker} />
        <Title className={cn(SECTION_STYLES.heading, "mt-5")}>{title}</Title>
      </div>
      {lead ? (
        <p
          className={cn(
            SECTION_STYLES.lead,
            mark ? "lg:col-span-4" : "lg:col-span-5",
          )}
        >
          {typeof lead === "string" ? <Sentences text={lead} /> : lead}
        </p>
      ) : null}
      {mark ? (
        <span
          aria-hidden="true"
          className={cn(
            SECTION_STYLES.tate,
            "hidden justify-self-end self-start text-6xl lg:col-span-1 lg:block",
          )}
        >
          {mark}
        </span>
      ) : null}
    </div>
  );
}
