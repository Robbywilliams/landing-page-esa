"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [showWa, setShowWa] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowWa(y > 360);
      setShowTop(y > 900);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <div
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
      className="fixed right-4 z-40 flex items-center gap-2 sm:right-5 sm:gap-2.5"
    >
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-navy text-gold-light shadow-lg transition-colors hover:bg-navy-surface active:scale-95 sm:h-12 sm:w-12"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showWa && (
          <motion.a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat WhatsApp Esa Mandiri Cipta"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className="inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-navy/20 bg-gold text-sm font-semibold text-navy shadow-lg transition-colors hover:bg-gold-light active:scale-95 sm:h-auto sm:min-h-[48px] sm:w-auto sm:px-4 sm:py-2.5"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Chat WhatsApp</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
