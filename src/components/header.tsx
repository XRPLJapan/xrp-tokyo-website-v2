"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Wordmark } from "@/components/brand/wordmark";
import { XLogoIcon } from "@/components/icons/social";
import { LanguageSelector } from "@/components/ui/language-selector";
import { useScrolled } from "@/hooks/use-scrolled";
import { SOCIAL_LINKS } from "@/lib/constants";
import { SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

const ICON_BUTTON =
  "flex size-10 items-center justify-center rounded-md text-foreground/75 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/70";

/**
 * Coming Soon 期間のヘッダー。ロゴ・2026 の記録・言語・X だけを置く（主要 CTA はページ本文に任せる）。
 * トップではヒーローの上に透明で重なり、スクロールすると背景が付く。
 */
export function Header() {
  const t = useTranslations("header");
  const pathname = usePathname();
  const isScrolled = useScrolled(24);
  const isHome = pathname === "/";
  const isSolid = isScrolled || !isHome;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-foreground transition-[background-color,border-color] duration-200",
        isSolid
          ? "border-b border-line bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          SECTION_STYLES.container,
          "flex h-16 items-center justify-between gap-4",
        )}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/70"
          aria-label={t("home")}
        >
          <Wordmark alt="" priority yearClassName="text-brand-text" />
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/2026"
            aria-current={pathname === "/2026" ? "page" : undefined}
            className="hidden rounded-md px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/70 aria-[current=page]:text-foreground md:inline-flex"
          >
            {t("recap")}
          </Link>
          <LanguageSelector className={cn(ICON_BUTTON, "p-0")} />
          <a
            href={SOCIAL_LINKS.x}
            target="_blank"
            rel="noopener noreferrer"
            className={ICON_BUTTON}
          >
            <span className="sr-only">{t("followOnX")}</span>
            <XLogoIcon className="size-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
