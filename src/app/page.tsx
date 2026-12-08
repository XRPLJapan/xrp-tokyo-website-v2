import { SiteFooter } from "@/components/home/site-footer";
import { Hero } from "@/components/section/hero";
import { ComingSoonSplash } from "@/components/splash/coming-soon-splash";

/**
 * 2027 の Coming Soon ページ。最初の 1 回だけスプラッシュ → ティザー 1 画面と、細いフッター。
 * 2026 の記録とプログラムは /2026 にまとめている。
 */
export default function Home() {
  return (
    <>
      <ComingSoonSplash />
      <main className="bg-background">
        <Hero />
      </main>
      <SiteFooter />
    </>
  );
}
