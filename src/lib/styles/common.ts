/**
 * 共通のスタイルクラス定義
 */

export const SECTION_STYLES = {
  /** 全セクション共通の左右の端。ヘッダー・ヒーロー・各セクションでこの線を揃える */
  container: "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12",
  /** セクションの上下余白 */
  padding: "py-24 md:py-32",
  /** 見出し上の小さなラベル（等幅） */
  kicker: "font-mono text-xs uppercase tracking-[0.2em] text-ink-muted",
  /** セクション見出し（h2） */
  heading:
    "text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl md:text-5xl",
  /** 縦組みの明朝（セクションの印） */
  /** 縦組みは行の高さ 1 だと明朝の字面が幅からはみ出すので 1.25 にする */
  tate: "tate font-mincho font-extrabold leading-[1.25] tracking-[0.06em] text-foreground",
  /** 見出し下のリード文 */
  lead: "text-base leading-relaxed text-ink-muted [word-break:auto-phrase] md:text-lg",
} as const;

/** 写真・顔写真の枠。暗い写真が地に溶けないよう 1px の内側線を引く（角丸は使う側で付ける） */
export const MEDIA_FRAME =
  "overflow-hidden bg-surface-raised outline outline-1 -outline-offset-1 outline-foreground/10";

/** XRP Tokyo ブランドカラー（globals.css --brand-* と対応） */
export const BRAND_STYLES = {
  giveawayAccentLine:
    "h-[3px] bg-gradient-to-r from-transparent via-brand/60 to-transparent",
  giveawayBadge: "rounded-full bg-brand/[0.07] border border-brand/20",
  giveawayBadgeText:
    "text-[10px] font-bold tracking-[0.4em] text-brand uppercase",
  giveawayDot: "rounded-full bg-brand/35",
} as const;

/**
 * ボタン。サイト全体でこの 2 種類だけを使う。
 * 丸いボタン。hover で一段沈み、押下で 0.98 に縮む。光（グロー）は付けない。
 */
const BUTTON_BASE =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/80 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const BUTTON_STYLES = {
  primary: `${BUTTON_BASE} bg-brand text-white hover:bg-brand-muted`,
  secondary: `${BUTTON_BASE} border border-line-strong text-foreground hover:border-foreground/50 hover:bg-foreground/[0.06]`,
} as const;
