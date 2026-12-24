"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import {
  ABOUT_CONTENT,
  HERO_CONTENT,
  VISION_MISSION_CONTENT,
} from "@/lib/content";

type CardId = "misi" | "visi" | "target";

function MissionTargetIcon({
  reducedMotion,
  className,
}: {
  reducedMotion: boolean | null;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 160"
      width={180}
      height={160}
      aria-hidden="true"
      className={
        className ??
        "h-32 w-32 transition-transform duration-300 ease-out group-hover:scale-110 sm:h-36 sm:w-36"
      }
    >
      <circle cx="84" cy="84" r="60" fill="#0E1628" />
      <circle cx="84" cy="84" r="46" fill="#FAF7F0" />
      <circle cx="84" cy="84" r="33" fill="#C8A14A" />
      <circle cx="84" cy="84" r="20" fill="#FAF7F0" />
      <circle cx="84" cy="84" r="9" fill="#0E1628" />

      <line
        x1="84"
        y1="84"
        x2="128"
        y2="128"
        stroke="#0E1628"
        strokeOpacity="0.28"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <motion.g
        initial={reducedMotion ? undefined : { x: 18, y: -18, opacity: 0 }}
        whileInView={{ x: 0, y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <line
          x1="84"
          y1="84"
          x2="146"
          y2="22"
          stroke="#C8A14A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <polygon points="132,36 146,16 154,24 140,38" fill="#E8D399" />
        <polygon points="140,28 156,22 158,34 144,36" fill="#C8A14A" />
        <circle cx="84" cy="84" r="4" fill="#E8D399" />
      </motion.g>
    </svg>
  );
}

function VisionEyeIcon({
  reducedMotion,
  className,
}: {
  reducedMotion: boolean | null;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 160"
      width={180}
      height={160}
      aria-hidden="true"
      className={
        className ??
        "h-32 w-32 transition-transform duration-300 ease-out group-hover:scale-110 sm:h-36 sm:w-36"
      }
    >
      <motion.path
        d="M16 84 C40 36, 140 36, 164 84 C140 132, 40 132, 16 84 Z"
        fill="#FFFFFF"
        stroke="#0E1628"
        strokeOpacity="0.16"
        strokeWidth="2"
        initial={reducedMotion ? undefined : { scaleY: 0.2, opacity: 0.4 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "90px 84px" }}
      />

      <circle cx="90" cy="84" r="30" fill="#C8A14A" />
      <path d="M90 54 A30 30 0 0 1 116 99 L90 84 Z" fill="#E8D399" />

      <motion.g
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, 2.5, 0, -2.5, 0],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <circle cx="90" cy="84" r="14" fill="#0E1628" />
        <circle cx="96" cy="78" r="4" fill="#FFFFFF" />
      </motion.g>
    </svg>
  );
}

function TargetDiamondIcon({
  reducedMotion,
  className,
}: {
  reducedMotion: boolean | null;
  className?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 180 160"
      width={180}
      height={160}
      aria-hidden="true"
      animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      className={
        className ??
        "h-32 w-32 transition-transform duration-300 ease-out group-hover:scale-110 sm:h-36 sm:w-36"
      }
    >
      <polygon points="50,36 130,36 154,66 26,66" fill="#E8D399" />
      <polygon points="50,36 90,36 72,66 26,66" fill="#C8A14A" />
      <polygon points="90,36 130,36 108,66 72,66" fill="#0E1628" />
      <polygon points="130,36 154,66 108,66" fill="#D4B05E" />

      <polygon points="26,66 72,66 90,136" fill="#16213A" />
      <polygon points="72,66 108,66 90,136" fill="#C8A14A" />
      <polygon points="108,66 154,66 90,136" fill="#E8D399" />

      <polygon
        points="100,118 134,76 141,76 104,124"
        fill="#FFFFFF"
        fillOpacity="0.7"
      />
      <polygon
        points="114,112 139,82 143,82 117,116"
        fill="#FFFFFF"
        fillOpacity="0.45"
      />
    </motion.svg>
  );
}

const CARDS: Array<{
  id: CardId;
  eyebrow: string;
  title: string;
  surface: "white" | "cream";
  delay: number;
}> = [
  {
    id: "misi",
    eyebrow: "Komitmen Layanan",
    title: "Misi",
    surface: "white",
    delay: 0,
  },
  {
    id: "visi",
    eyebrow: "Arah Utama",
    title: "Visi",
    surface: "cream",
    delay: 0.1,
  },
  {
    id: "target",
    eyebrow: "Jangkauan Layanan",
    title: "Target Kami",
    surface: "white",
    delay: 0.2,
  },
];

export function VisionMission() {
  const reducedMotion = useReducedMotion();
  const [activeCardId, setActiveCardId] = useState<CardId | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const activeCard = CARDS.find((c) => c.id === activeCardId) ?? null;

  useEffect(() => {
    if (!activeCardId) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveCardId(null);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [activeCardId]);

  const renderIcon = (id: CardId, className?: string) => {
    if (id === "misi") {
      return (
        <MissionTargetIcon
          reducedMotion={reducedMotion}
          className={className}
        />
      );
    }
    if (id === "visi") {
      return (
        <VisionEyeIcon reducedMotion={reducedMotion} className={className} />
      );
    }
    return (
      <TargetDiamondIcon reducedMotion={reducedMotion} className={className} />
    );
  };

  return (
    <section
      id="visi-misi"
      className="relative overflow-hidden bg-navy py-12 text-white sm:py-20 lg:py-24"
    >
      {/* Latar diagonal arsitektural di belakang 3 kartu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-1/4 top-1/2 h-[380px] w-[150%] -translate-y-1/2 -rotate-12 bg-gradient-to-r from-navy-surface via-[#1E3158] to-navy-surface opacity-95 sm:h-[440px]" />
        <div className="absolute -left-1/4 top-1/2 h-[380px] w-[150%] -translate-y-1/2 -rotate-12 border-y border-gold/35 sm:h-[440px]" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rotate-12 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header section terpusat */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-0.5 w-7 bg-gold" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
              Arah &amp; Prinsip Perusahaan
            </p>
            <span aria-hidden="true" className="h-0.5 w-7 bg-gold" />
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Visi, Misi &amp; Target Kami
          </h2>
          <p className="mt-2.5 text-sm text-[#D6DCE5]">
            Klik salah satu kartu untuk membaca uraian lengkapnya.
          </p>
        </div>

        {/* 3 Kartu Vertikal Sejajar (Ringkas, Simetris, Hover 3D Lift, Klik -> Pop-up Modal) */}
        <div className="mt-9 grid gap-5 sm:mt-12 sm:gap-7 md:grid-cols-3 lg:items-stretch lg:gap-8">
          {CARDS.map((card) => {
            const isCream = card.surface === "cream";

            return (
              <motion.article
                key={card.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : card.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => setActiveCardId(card.id)}
                  aria-haspopup="dialog"
                  className={`group relative flex w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl border border-gold/25 px-6 py-7 text-center text-navy shadow-[0_24px_54px_rgba(4,8,18,0.42)] transition-all duration-300 ease-out active:scale-[0.99] sm:px-7 sm:py-9 lg:px-8 lg:py-10 [@media(hover:hover)]:hover:-translate-x-1 [@media(hover:hover)]:hover:-translate-y-2 [@media(hover:hover)]:hover:border-gold [@media(hover:hover)]:hover:shadow-[8px_10px_0_0_#C8A14A,0_26px_54px_rgba(4,8,18,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                    isCream ? "bg-cream" : "bg-white"
                  }`}
                >
                  {/* Garis aksen emas atas meluncur saat hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />

                  <span className="flex w-full items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3A455B]">
                    <span>{card.eyebrow}</span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-navy/25 transition-colors duration-200 group-hover:bg-gold"
                    />
                  </span>

                  <span className="my-7 flex justify-center">
                    {renderIcon(card.id)}
                  </span>

                  <span className="flex flex-col items-center">
                    <span className="block text-2xl font-bold uppercase tracking-[0.14em] text-navy sm:text-[1.7rem]">
                      {card.title}
                    </span>

                    <span className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-full border border-navy/20 bg-white px-5 py-2 text-xs font-semibold text-navy transition-all duration-200 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
                      Lihat Detail
                    </span>
                  </span>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Pop-up Modal Modern untuk menampilkan isi Misi / Visi / Target Kami */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            key="visi-misi-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveCardId(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="visi-misi-modal-title"
              onClick={(e) => e.stopPropagation()}
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-gold/40 bg-cream text-navy shadow-[0_32px_80px_rgba(4,8,18,0.65)] sm:rounded-3xl"
            >
              {/* Header Modal Navy dengan Medali Ilustrasi */}
              <div className="relative shrink-0 overflow-hidden bg-navy px-5 py-5 text-white sm:px-8 sm:py-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold/30"
                />

                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <div className="flex min-w-0 items-center gap-3.5 sm:gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-cream p-1.5 sm:h-20 sm:w-20 sm:p-2">
                      {renderIcon(activeCard.id, "h-11 w-11 sm:h-16 sm:w-16")}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-gold-light sm:text-[11px] sm:tracking-[0.16em]">
                        {activeCard.eyebrow}
                      </p>
                      <h3
                        id="visi-misi-modal-title"
                        className="mt-0.5 text-xl font-bold uppercase tracking-[0.08em] text-white sm:mt-1 sm:text-3xl sm:tracking-[0.1em]"
                      >
                        {activeCard.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setActiveCardId(null)}
                    aria-label="Tutup dialog"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-navy-surface text-white transition-colors duration-200 hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Isi Detail Modal */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-7"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCard.id}
                    initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    {activeCard.id === "misi" && (
                      <ul className="space-y-3">
                        {VISION_MISSION_CONTENT.missions.map((mission) => (
                          <li
                            key={mission}
                            className="flex items-start gap-3.5 rounded-2xl border border-navy/10 bg-white p-4 text-sm leading-relaxed text-navy sm:text-[15px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-gold-light"
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                            </span>
                            <span className="text-[#263248]">{mission}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeCard.id === "visi" && (
                      <div className="space-y-5">
                        <div className="rounded-2xl border border-navy/10 bg-white p-6">
                          <div className="flex gap-4">
                            <span
                              aria-hidden="true"
                              className="w-1 shrink-0 rounded-full bg-gold"
                            />
                            <p className="text-base font-medium leading-relaxed text-navy sm:text-lg">
                              {VISION_MISSION_CONTENT.vision}
                            </p>
                          </div>
                        </div>
                        <p className="text-center text-sm font-semibold italic text-[#3A455B]">
                          {ABOUT_CONTENT.closingLine}
                        </p>
                      </div>
                    )}

                    {activeCard.id === "target" && (
                      <div className="space-y-5">
                        <div className="rounded-2xl border border-navy/10 bg-white p-6">
                          <p className="text-base font-medium leading-relaxed text-navy sm:text-lg">
                            {VISION_MISSION_CONTENT.target}
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3A455B]">
                            Fokus Bidang Pengadaan
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {HERO_CONTENT.categories.map((cat) => (
                              <span
                                key={cat}
                                className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-gold"
                                />
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer Modal: tombol Tutup */}
              <div className="flex shrink-0 items-center justify-end border-t border-navy/15 bg-white px-5 py-3.5 sm:px-8 sm:py-4">
                <button
                  type="button"
                  onClick={() => setActiveCardId(null)}
                  className="mv-btn mv-btn-navy inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-navy bg-navy px-6 py-2 text-xs font-semibold text-white sm:w-auto"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
