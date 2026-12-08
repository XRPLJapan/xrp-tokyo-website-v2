import { getTranslations } from "next-intl/server";
import { Wordmark } from "@/components/brand/wordmark";
import { GiveawayLink } from "@/components/giveaway-dialog";
import { LinkedInLogoIcon, XLogoIcon } from "@/components/icons/social";
import { EVENT_INFO, SOCIAL_LINKS } from "@/lib/constants";
import { SECTION_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

/** 全ページ共通の細いフッター（ロゴ・SNS・お礼メッセージ・コピーライト） */
export async function SiteFooter() {
  const t = await getTranslations("footer");

  const socials = [
    { href: SOCIAL_LINKS.x, label: t("followX"), Icon: XLogoIcon },
    {
      href: SOCIAL_LINKS.linkedin,
      label: t("followLinkedIn"),
      Icon: LinkedInLogoIcon,
    },
  ];

  return (
    <footer
      id="site-footer"
      className="border-t border-line bg-background pb-4 md:pb-0"
    >
      <div
        className={cn(
          SECTION_STYLES.container,
          "flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between",
        )}
      >
        <div className="flex items-center gap-3">
          <Wordmark
            alt={`XRP Tokyo ${EVENT_INFO.year}`}
            yearClassName="text-foreground/50"
          />
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-11 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:border-foreground/35 hover:bg-foreground/5"
              aria-label={label}
            >
              <Icon className="size-4 text-foreground" />
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-1 text-xs text-ink-muted md:items-end">
          <GiveawayLink label={t("thanks2026")} />
          <p>
            {t("copyright")}
            <span className="mx-2 text-foreground/20">·</span>
            {t("poweredBy")}
          </p>
        </div>
      </div>
    </footer>
  );
}
