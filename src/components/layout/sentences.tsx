/**
 * 日本語の段落を「。」ごとに区切り、入りきらない文は次の行の頭から始める。
 * 「日程・／会場」のように文の途中で行が割れるのを防ぐ。文が 1 つならそのまま返す
 */
export function Sentences({ text }: { text: string }) {
  const parts = text.split(/(?<=。)/).filter(Boolean);
  if (parts.length < 2) return text;
  return parts.map((part) => (
    <span key={part} className="inline-block">
      {part}
    </span>
  ));
}
