"use client";

import { useEffect, useState } from "react";
import { PrimaryCtaLink } from "@/components/primary-cta-link";
import { cn } from "@/lib/utils";

/** 同じ CTA を持つ要素。これらが画面に入っている間は固定バーを隠す */
const CTA_SECTION_IDS = ["updates", "site-footer"];

/**
 * スマホ用の下部固定 CTA。
 * 締めのセクション（#updates）には同じボタンがあるので、そこが見えている間は出さない。
 * フッター（#site-footer）が見えている間も、コピーライトを隠さないよう出さない。
 */
export function MobileTicketButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const targets = CTA_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const inView = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target);
          else inView.delete(entry.target);
        }
        setIsVisible(inView.size === 0);
      },
      // 下端 120px（固定バーの高さぶん）は「見えていない」扱いにする
      { rootMargin: "0px 0px -120px 0px" },
    );
    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-background/90 px-5 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur-md transition-transform duration-200 ease-out md:hidden",
        isVisible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <PrimaryCtaLink location="mobile_fixed" className="w-full" />
    </div>
  );
}
