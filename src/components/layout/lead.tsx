import type { ComponentProps } from "react";
import { SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

/** 数字と漢字・かなの間の空白（「3,000 人」「9 時」）で行が割れないよう、改行しない空白にする */
const NUMBER_UNIT_SPACE =
  /(\d) (?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/gu;

/**
 * リード文。日本語は「。」ごとに区切り、入りきらない文は次の行の頭から始める
 * （「日程・／会場」のように文の途中で行が割れるのを防ぐ）。文節での折り返しは globals.css の :lang(ja)
 */
export function Lead({
  text,
  className,
  ...props
}: { text: string } & Omit<ComponentProps<"p">, "children">) {
  const parts = text
    .replace(NUMBER_UNIT_SPACE, "$1 ")
    .split(/(?<=。)/)
    .filter(Boolean);
  return (
    <p className={cn(SECTION_STYLES.lead, className)} {...props}>
      {parts.length < 2
        ? parts[0]
        : parts.map((part) => (
            <span key={part} className="inline-block">
              {part}
            </span>
          ))}
    </p>
  );
}
