import { cn } from "@/lib/utils";

/** XRP の X（ロゴの 2 本の弧） */
export const X_PATHS = [
  "M437,0h74L357,152.48c-55.77,55.19-146.19,55.19-202,0L.94,0H75L192,115.83a91.11,91.11,0,0,0,127.91,0Z",
  "M74.05,424H0L155,270.58c55.77-55.19,146.19-55.19,202,0L512,424H438L320,307.23a91.11,91.11,0,0,0-127.91,0Z",
];

/**
 * 判子のような赤い角印に X を抜いたもの。装飾なので読み上げない。
 * 大きさは className（size-*）で決める。
 */
export function SealMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid aspect-square place-items-center rounded-[14%] bg-brand",
        className,
      )}
    >
      <svg
        viewBox="0 0 512 424"
        className="w-[62%] fill-background"
        aria-hidden="true"
        focusable="false"
      >
        {X_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}
