import Image from "next/image";
import { EVENT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

type WordmarkProps = {
  /** リンクの中で使うときは "" にして、リンク側の aria-label に任せる */
  alt: string;
  priority?: boolean;
  /** 「'27」の色 */
  yearClassName?: string;
};

/** XRP TOKYO のワードマークと、今回の年の下 2 桁（'27） */
export function Wordmark({ alt, priority, yearClassName }: WordmarkProps) {
  return (
    <>
      <Image
        src="/images/brand/logo-wordmark.svg"
        alt={alt}
        width={518}
        height={62}
        className="h-5 w-auto"
        priority={priority}
      />
      <span className={cn("font-mono text-xs", yearClassName)}>
        &apos;{String(EVENT_INFO.year).slice(2)}
      </span>
    </>
  );
}
