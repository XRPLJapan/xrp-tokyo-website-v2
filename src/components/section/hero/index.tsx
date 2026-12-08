import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { SealMark } from "@/components/brand/seal-mark";
import { Sentences } from "@/components/layout/sentences";
import { PrimaryCtaLink } from "@/components/primary-cta-link";
import { EventStatus } from "@/components/section/hero/event-status";
import { EVENT_INFO } from "@/lib/constants";
import { toKanjiYear } from "@/lib/kanji-year";
import { BUTTON_STYLES, SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

/** 登場アニメーションの遅延（秒）。globals.css の enter-* が --delay を読む */
const delay = (seconds: number) =>
  ({ "--delay": `${seconds}s` }) as CSSProperties;

/**
 * Coming Soon のティザー。左に横組みの案内、右に縦組みの「東京 / 二〇二七年」。
 * 読み込み時に一度だけ（CSS のみ）: 縦書きが上から書き下ろされ、角印が押され、本文とボタンが上がる。
 */
export async function Hero() {
  const [t, tCta] = await Promise.all([
    getTranslations("hero"),
    getTranslations("cta"),
  ]);

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] flex-col bg-background"
    >
      <div
        className={cn(
          SECTION_STYLES.container,
          "flex flex-1 flex-col pb-10 pt-20 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:pb-14 lg:pt-16",
        )}
      >
        {/* 右（モバイルでは上）: 縦組みの東京 / 二〇二七年。読み上げは h1 と本文に任せる */}
        <div
          aria-hidden="true"
          className="flex justify-end gap-4 pt-6 sm:gap-6 lg:order-2 lg:gap-7 lg:border-l lg:border-line lg:pl-12 lg:pt-16"
        >
          <span className="enter-brush tate font-mono text-xs uppercase tracking-[0.3em] text-ink-muted">
            {t("presents")}
          </span>
          <span
            style={delay(0.08)}
            className="enter-brush tate font-mincho text-[26px] font-medium leading-[1.25] tracking-[0.18em] text-ink-muted sm:text-[clamp(1.5rem,6.4vh,4.5rem)]"
          >
            <span className="text-brand-text">
              {toKanjiYear(EVENT_INFO.year)}
            </span>
            年
          </span>
          <span
            style={delay(0.16)}
            className="enter-brush tate font-mincho text-[88px] font-extrabold leading-[1.25] tracking-[0.04em] sm:text-[clamp(5rem,22vh,14.5rem)] lg:text-[clamp(7.5rem,20vh,14.5rem)]"
          >
            東京
          </span>
        </div>

        {/* 左（モバイルでは下）: 横組みの案内 */}
        <div className="mt-auto flex max-w-3xl flex-col pt-10 lg:order-1 lg:pt-0">
          <div
            style={delay(0.3)}
            className="enter-stamp self-start [@media(max-height:500px)]:hidden"
          >
            <SealMark className="size-14 lg:size-20" />
          </div>
          <p
            style={delay(0.3)}
            className={cn(
              SECTION_STYLES.kicker,
              "enter-rise mt-8 lg:mt-10 [@media(max-height:500px)]:mt-0",
            )}
          >
            XRP Tokyo {EVENT_INFO.year} — {t("comingSoon")}
          </p>
          <h1
            style={delay(0.35)}
            className="enter-rise mt-4 text-[clamp(1.875rem,9.4vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[clamp(3.5rem,5.6vw,5.75rem)]"
          >
            {t("title")}
            <span className="text-ink-muted">{t("titleAccent")}</span>
          </h1>
          <p
            style={delay(0.42)}
            className="enter-rise mt-6 max-w-[34em] text-base leading-relaxed text-foreground/80 [word-break:auto-phrase] md:text-lg"
          >
            <Sentences text={t("lead")} />
          </p>
          <div style={delay(0.46)} className="enter-rise mt-8 lg:mt-10">
            <EventStatus />
          </div>
          <div
            style={delay(0.5)}
            className="enter-rise mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10"
          >
            <PrimaryCtaLink location="hero" />
            <Link href="/2026" className={BUTTON_STYLES.secondary}>
              {tCta("seeRecap")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
