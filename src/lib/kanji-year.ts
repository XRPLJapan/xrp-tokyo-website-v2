/** 2027 → 「二〇二七」 */
export function toKanjiYear(year: number) {
  return [...String(year)]
    .map((d) => "〇一二三四五六七八九"[Number(d)])
    .join("");
}
