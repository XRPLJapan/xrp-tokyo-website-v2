"use client";

import { Ticket } from "lucide-react";
import { useTranslations } from "next-intl";
import { XLogoIcon } from "@/components/icons/social";
import { EVENT_INFO, SOCIAL_LINKS, SPONSOR_LINKS } from "@/lib/constants";
import { trackEvent, trackTicketButtonClick } from "@/lib/gtag";
import { BUTTON_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

type PrimaryCtaLinkProps = {
  /** 計測用の設置場所（button_location）。例: "hero", "closing", "mobile_fixed" */
  location: string;
  className?: string;
};

/**
 * サイトの主要 CTA。
 * - チケット URL（EVENT_INFO.ticketUrl）があればチケット購入。クリックは trackTicketButtonClick で計測（GA + 広告コンバージョン）
 * - 未定（null）の間は X フォローで最新情報を受け取る導線にする
 */
export function PrimaryCtaLink({
  location,
  className,
}: PrimaryCtaLinkProps) {
  const t = useTranslations("cta");
  const ticketUrl = EVENT_INFO.ticketUrl;

  const cta = ticketUrl
    ? {
        href: ticketUrl,
        onClick: () => trackTicketButtonClick(location),
        icon: <Ticket className="size-4" aria-hidden="true" />,
        label: t("getTicket"),
      }
    : {
        href: SOCIAL_LINKS.x,
        onClick: () =>
          trackEvent("follow_x_click", {
            button_location: location,
            event_category: "engagement",
          }),
        icon: <XLogoIcon className="size-4 text-white" />,
        label: t("followUpdates"),
      };

  return (
    <a
      href={cta.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={cta.onClick}
      className={cn(BUTTON_STYLES.primary, className)}
    >
      {cta.icon}
      {cta.label}
    </a>
  );
}

/** スポンサー募集フォームへのリンク（副 CTA） */
export function SponsorCtaLink({
  location,
  className,
}: {
  location: string;
  className?: string;
}) {
  const t = useTranslations("cta");
  return (
    <a
      href={SPONSOR_LINKS.teamz}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("sponsor_inquiry_click", {
          button_location: location,
          event_category: "engagement",
        })
      }
      className={cn(BUTTON_STYLES.secondary, className)}
    >
      {t("becomeSponsor")}
    </a>
  );
}
