"use client";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { BRAND_STYLES } from "@/lib/styles/common";
import { cn } from "@/lib/utils";

type GiveawayDialogContextType = {
  openDialog: () => void;
};

const GiveawayDialogContext = createContext<
  GiveawayDialogContextType | undefined
>(undefined);

export function useGiveawayDialog() {
  const context = useContext(GiveawayDialogContext);
  if (context === undefined) {
    throw new Error(
      "useGiveawayDialog must be used within GiveawayDialogProvider",
    );
  }
  return context;
}

/** 2026 のお礼ダイアログを開くテキストリンク（フッター用） */
export function GiveawayLink({ label }: { label: string }) {
  const { openDialog } = useGiveawayDialog();
  return (
    <button
      type="button"
      onClick={openDialog}
      className="link-draw w-fit pb-0.5 text-left text-ink-muted transition-colors hover:text-foreground"
    >
      {label}
    </button>
  );
}

export function GiveawayDialogProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  // 2026 開催後のお礼メッセージ。2027 サイトでは自動では開かず、フッターのリンクからのみ開く
  const openDialog = useCallback(() => setIsOpen(true), []);
  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <GiveawayDialogContext.Provider value={{ openDialog }}>
      {children}
      <GiveawayDialogContent isOpen={isOpen} onClose={handleClose} />
    </GiveawayDialogContext.Provider>
  );
}

// Stagger container variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.18,
    },
  },
};

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

function GiveawayDialogContent({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("giveaway");
  // Body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const scrollY = window.scrollY;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  // ESC key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[9998] bg-black/40 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />

          <div
            key="scroll-container"
            className="fixed inset-0 z-[9999] overflow-y-auto overscroll-y-contain [-webkit-overflow-scrolling:touch]"
          >
            <div
              className="flex min-h-full items-center justify-center p-4 py-8"
              onClick={onClose}
            >
              <motion.div
                className={cn(
                  "relative w-[min(480px,calc(100%-2rem))] min-h-0",
                  "max-h-[min(92dvh,calc(100dvh-2rem))]",
                  "overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y [-webkit-overflow-scrolling:touch]",
                  "rounded-3xl",
                  "shadow-[0_8px_16px_-4px_rgba(232,17,17,0.15),0_24px_60px_-8px_rgba(232,17,17,0.2),0_0_0_1px_rgba(232,17,17,0.08)]",
                  "bg-white",
                )}
                role="dialog"
                aria-modal="true"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.91, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 16 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              >
                {/* Top accent line — animates from center out */}
                <motion.div
                  className={BRAND_STYLES.giveawayAccentLine}
                  aria-hidden="true"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.25 }}
                  style={{ transformOrigin: "center" }}
                />

                {/* Hero area */}
                <motion.div
                  className="relative flex flex-col items-center pt-8 pb-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {/* Thank You badge */}
                  <motion.div
                    variants={itemVariants}
                    className={cn(
                      "relative mb-5 px-5 py-1",
                      BRAND_STYLES.giveawayBadge,
                    )}
                  >
                    <span className={BRAND_STYLES.giveawayBadgeText}>
                      {t("kicker")}
                    </span>
                  </motion.div>

                  {/* Image — subtle pop + gentle float */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, scale: 0.82, y: 18 },
                      visible: {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        transition: { duration: 0.6, ease: EASE_OUT },
                      },
                    }}
                    animate={{
                      y: [0, -5, 0],
                      transition: {
                        delay: 1,
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  >
                    <Image
                      src="/images/giveaway/toushindai.webp"
                      alt="XRP Tokyo 2026"
                      width={1200}
                      height={1500}
                      sizes="(max-width: 640px) 150px, 170px"
                      className="relative w-[140px] sm:w-[160px] h-auto"
                      style={{ width: "auto", height: "auto" }}
                    />
                  </motion.div>
                </motion.div>

                {/* Content */}
                <motion.div
                  className="px-7 pt-5 pb-8 sm:px-9 sm:pb-10"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {/* Bilingual title */}
                  <motion.div
                    variants={itemVariants}
                    className="text-center mb-5"
                  >
                    <h2 className="text-[21px] sm:text-[23px] font-bold tracking-tight text-zinc-900 leading-snug">
                      {t("title")}
                    </h2>
                    <p className="mt-1.5 text-[13px] text-zinc-400 font-medium tracking-wide">
                      {t("titleAlt")}
                    </p>
                  </motion.div>

                  {/* Ornamental divider */}
                  <motion.div
                    variants={itemVariants}
                    className="flex items-center gap-3 mb-5"
                    aria-hidden="true"
                  >
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-zinc-200" />
                    <div
                      className={cn("w-1.5 h-1.5", BRAND_STYLES.giveawayDot)}
                    />
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-zinc-200" />
                  </motion.div>

                  {/* Japanese message */}
                  <motion.p
                    variants={itemVariants}
                    className="text-[13px] sm:text-[13.5px] leading-[2.05] text-zinc-600 mb-5 whitespace-pre-line"
                  >
                    {t("message")}
                  </motion.p>

                  <motion.div
                    variants={itemVariants}
                    className="flex items-center gap-2.5 mb-5"
                    aria-hidden="true"
                  >
                    <div className="flex-1 h-px bg-zinc-100" />
                    <span className="text-[9px] font-bold tracking-[0.3em] text-zinc-300 uppercase">
                      {t("altLanguageLabel")}
                    </span>
                    <div className="flex-1 h-px bg-zinc-100" />
                  </motion.div>

                  <motion.p
                    variants={itemVariants}
                    className="text-[12px] sm:text-[12.5px] leading-[1.9] text-zinc-400 mb-6 whitespace-pre-line"
                  >
                    {t("messageAlt")}
                  </motion.p>

                  <motion.div
                    variants={itemVariants}
                    className="text-center mb-7"
                  >
                    <p className="text-[13.5px] font-semibold text-zinc-800 tracking-wide">
                      {t("closing")}
                    </p>
                  </motion.div>

                  {/* Close button */}
                  <motion.button
                    type="button"
                    onClick={onClose}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, transition: { duration: 0.18 } }}
                    whileTap={{ scale: 0.97, transition: { duration: 0.1 } }}
                    className={cn(
                      "w-full flex items-center justify-center gap-2",
                      "h-11 rounded-full",
                      "bg-zinc-900 text-white",
                      "text-[13px] font-medium tracking-wide",
                      "transition-colors duration-200",
                      "hover:bg-zinc-700",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400",
                    )}
                  >
                    <span>{t("close")}</span>
                    <span className="text-zinc-500 text-[12px]">
                      / {t("closeAlt")}
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
