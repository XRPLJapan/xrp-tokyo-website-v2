import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ClosingSection } from "@/components/home/closing-section";
import { SiteFooter } from "@/components/home/site-footer";
import { MobileTicketButton } from "@/components/mobile-ticket-button";
import { ProgramSection } from "@/components/recap/program-section";
import { RecapIntro } from "@/components/recap/recap-intro";
import { SponsorsSection } from "@/components/recap/sponsors-section";
import { OG_IMAGE_PATH_2026 } from "@/lib/constants";
import { getServerLocale } from "@/lib/locale-server";
import { getMetadata } from "@/lib/metadata";
import { loadSiteData } from "@/lib/site-data";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const t = await getTranslations("recap");
  return getMetadata(locale, {
    path: "/2026",
    title: t("title"),
    description: t("lead"),
    imagePath: OG_IMAGE_PATH_2026,
  });
}

/**
 * 2026 の記録（旧 /agenda を統合）。
 * 01 記録（数字・写真）→ 02 プログラム（午前・午後・夜）→ 03 企業・団体 → 04 2027 への導線。
 */
export default async function Recap2026Page() {
  const [locale, { speakers, sponsors }] = await Promise.all([
    getServerLocale(),
    loadSiteData(),
  ]);

  return (
    <>
      <main className="bg-background pt-16">
        <RecapIntro
          index="01"
          speakerCount={speakers.length}
          sponsorCount={sponsors.length}
        />
        <ProgramSection index="02" speakers={speakers} locale={locale} />
        <SponsorsSection index="03" sponsors={sponsors} />
        <ClosingSection index="04" />
      </main>
      <SiteFooter />
      <MobileTicketButton />
    </>
  );
}
