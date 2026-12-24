import Image from "next/image";

type WordmarkProps = {
  /** リンクの中で使うときは "" にして、リンク側の aria-label に任せる */
  alt: string;
  priority?: boolean;
};

/** XRP TOKYO '27 のワードマーク（2027 公式ロゴから文字部分だけを切り出したもの） */
export function Wordmark({ alt, priority }: WordmarkProps) {
  return (
    <Image
      src="/images/brand/logo-wordmark.svg"
      alt={alt}
      width={566}
      height={62}
      className="h-5 w-auto self-start md:self-auto"
      priority={priority}
    />
  );
}
