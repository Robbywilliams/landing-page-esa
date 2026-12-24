"use client";

import { motion, useReducedMotion } from "motion/react";
import { SplashLink } from "@/components/SplashNavigation";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_INFO } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const reducedMotion = useReducedMotion();

  const quickActionIcons = [
    {
      label: "Chat WhatsApp Esa Mandiri Cipta",
      href: buildWhatsAppUrl(),
      external: true,
      Icon: MessageCircle,
    },
    {
      label: "Hubungi telepon Esa Mandiri Cipta",
      href: `tel:${SITE_INFO.phoneDisplay}`,
      external: false,
      Icon: Phone,
    },
    {
      label: "Kirim email ke Esa Mandiri Cipta",
      href: `mailto:${SITE_INFO.email}`,
      external: false,
      Icon: Mail,
    },
    {
      label: "Buka lokasi Esa Mandiri Cipta di Google Maps",
      href: SITE_INFO.mapsDirectUrl,
      external: true,
      Icon: MapPin,
    },
  ];

  return (
    <footer className="relative w-full overflow-hidden bg-navy text-white">
      {/* Gambar gedung kantor & ruang kerja modern menyatu penuh di sisi kanan */}
      <img
        src="/images/footer-atmosphere.webp"
        alt=""
        aria-hidden="true"
        width={1344}
        height={756}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-95"
      />

      {/* Lapisan gradasi menyatu mulus ke #0E1628 di sisi kiri, atas, kanan, dan bawah */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E1628] via-[#0E1628]/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E1628] via-transparent to-[#0E1628]/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0E1628]/65 to-transparent sm:w-36"
      />

      {/* Konten Footer menyatu penuh tanpa bingkai card */}
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8 lg:pt-20"
      >
        {/* Logo resmi Esa Mandiri Cipta */}
        <div>
          <SplashLink
            href="/"
            splashLabel="Menuju Beranda"
            aria-label="Kembali ke beranda Esa Mandiri Cipta"
            className="inline-flex min-h-[44px] items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <img
              src="/logo-dark.webp"
              alt="Logo Esa Mandiri Cipta"
              width={124}
              height={36}
              className="h-8 w-auto sm:h-9"
            />
          </SplashLink>
        </div>

        {/* Wordmark Raksasa ESA. */}
        <div className="mt-8 sm:mt-10 lg:mt-12">
          <div className="inline-flex flex-col">
            <p
              aria-hidden="true"
              className="select-none text-[clamp(3.75rem,17vw,9rem)] font-extrabold leading-[0.86] tracking-[-0.045em] text-cream"
            >
              ESA<span className="text-gold">.</span>
            </p>
            <span className="mt-2 pl-1 text-[11px] font-bold uppercase tracking-[0.34em] text-gold-light sm:text-xs">
              Mandiri Cipta
            </span>
          </div>
        </div>

        {/* Baris Tagline Beraksen Garis Emas (Kiri) + 4 Tombol Ikon Aksi (Kanan) */}
        <div className="mt-8 flex flex-col gap-6 sm:mt-10 md:flex-row md:items-end md:justify-between">
          <div className="flex items-stretch gap-4">
            <span
              aria-hidden="true"
              className="w-1.5 shrink-0 rounded-full bg-gold"
            />
            <p className="max-w-[38ch] text-sm font-light leading-relaxed text-[#E5E9F0] sm:text-base">
              {SITE_INFO.tagline}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {quickActionIcons.map(({ label, href, external, Icon }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                title={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-navy/75 text-cream backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Garis Pembatas & Baris Bawah: Copyright Kiri | Info Kontak Cepat Kanan */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-[#D6DCE5] sm:mt-12 sm:gap-4 sm:pt-6 sm:text-sm md:flex-row md:items-center md:justify-between">
          <p>{SITE_INFO.copyright}</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-6">
            <a
              href={SITE_INFO.mapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-gold-light md:min-h-0"
            >
              Tandes, Surabaya
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-gold-light md:min-h-0"
            >
              {SITE_INFO.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex min-h-[44px] items-center break-all transition-colors hover:text-gold-light md:min-h-0"
            >
              {SITE_INFO.email}
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
