"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Building2 } from "lucide-react";
import { HERO_CONTENT, SITE_INFO } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { HeroIsometricDiorama } from "@/components/HeroIsometricDiorama";

export function Hero() {
  const [quickNeed, setQuickNeed] = useState("");

  const handleQuickSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = quickNeed.trim();
    const url = trimmed
      ? buildWhatsAppUrl(
          `Halo Esa Mandiri Cipta, saya ingin konsultasi pengadaan: ${trimmed}.`
        )
      : buildWhatsAppUrl();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="top"
      className="relative -mt-[78px] overflow-hidden bg-navy pb-12 pt-24 text-white sm:-mt-[84px] sm:pb-16 sm:pt-32 md:flex md:min-h-[100dvh] md:items-center lg:pb-16 lg:pt-28"
    >
      {/* Elemen geometris sampul company profile: lingkaran lembut transparan & garis emas diagonal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-24 h-[420px] w-[420px] rounded-full border border-gold/20 bg-gold/[0.04] sm:h-[560px] sm:w-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[300px] w-[300px] rounded-full border border-gold/15 bg-white/[0.02]"
      />

      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "right top" }}
        className="pointer-events-none absolute right-0 top-20 h-px w-[68vw] max-w-2xl -rotate-12 bg-gradient-to-l from-gold via-gold/70 to-transparent"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.55 }}
        transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "right top" }}
        className="pointer-events-none absolute right-0 top-28 h-px w-[52vw] max-w-xl -rotate-12 bg-gradient-to-l from-gold-light/80 via-gold/40 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Kolom kiri: judul bertumpuk, subjudul, dan bilah aksi cepat ke WhatsApp */}
          <div className="lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="text-[1.75rem] font-bold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
            >
              {HERO_CONTENT.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-4 max-w-[54ch] text-[15px] font-light leading-relaxed text-[#D6DCE5] sm:mt-5 sm:text-lg"
            >
              {HERO_CONTENT.subtitle}
            </motion.p>

            {/* Bilah input cepat ala referensi etail.me yang terhubung langsung ke WhatsApp */}
            <motion.form
              onSubmit={handleQuickSubmit}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.45 }}
              className="mt-7 flex flex-col gap-2 rounded-2xl border border-gold/40 bg-cream p-2 shadow-lg sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2 px-2">
                <span className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-navy/5 px-2.5 py-1.5 text-xs font-semibold text-navy sm:inline-flex">
                  <Building2 className="h-4 w-4 text-navy" aria-hidden="true" />
                  <span>Pengadaan</span>
                </span>
                <label htmlFor="hero-quick-need" className="sr-only">
                  Ketik kebutuhan pengadaan Anda
                </label>
                <input
                  id="hero-quick-need"
                  type="text"
                  value={quickNeed}
                  onChange={(e) => setQuickNeed(e.target.value)}
                  placeholder="Ketik kebutuhan (laptop, CCTV, ATK)..."
                  className="min-h-[44px] w-full rounded-lg bg-transparent px-1 text-base text-navy placeholder:text-[#3A455B]/75 focus-visible:outline-navy sm:px-1.5 sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="mv-btn mv-btn-gold-on-light inline-flex min-h-[46px] w-full shrink-0 items-center justify-center rounded-xl border border-gold bg-gold px-6 py-2.5 text-sm font-semibold text-navy sm:w-auto"
              >
                {HERO_CONTENT.primaryCta}
              </button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.6 }}
              className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <a
                href="#produk"
                className="mv-btn mv-btn-outline-dark inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-gold/60 bg-navy-surface/80 px-5 py-2.5 text-sm font-semibold text-white sm:w-auto"
              >
                {HERO_CONTENT.secondaryCta}
              </a>
              <span className="text-xs font-light leading-relaxed text-[#D6DCE5] sm:text-sm">
                {SITE_INFO.address}
              </span>
            </motion.div>
          </div>

          {/* Kolom kanan: diorama isometrik 3D bangunan & jalur pengadaan Esa Mandiri Cipta */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="lg:col-span-6 lg:-mr-10 xl:-mr-20"
          >
            <HeroIsometricDiorama />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
