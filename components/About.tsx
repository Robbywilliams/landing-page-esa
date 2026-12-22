"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ABOUT_CONTENT, HERO_CONTENT } from "@/lib/content";

function PillarArchitecturalGraphic({ index }: { index: number }) {
  // Menonjolkan bagian bangunan klasik logo sesuai pilar aktif:
  // 0 (ESA) = atap segitiga kesatuan, 1 (MANDIRI) = pilar penopang kokoh, 2 (CIPTA) = alas karya & struktur utuh
  return (
    <svg
      viewBox="0 0 120 120"
      width={88}
      height={88}
      aria-hidden="true"
      className="h-20 w-20 shrink-0 sm:h-24 sm:w-24"
    >
      <rect width="120" height="120" rx="14" fill="#0E1628" />
      <line
        x1="12"
        y1="104"
        x2="108"
        y2="16"
        stroke="#C8A14A"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      {/* Atap segitiga */}
      <polygon
        points="60,18 98,38 22,38"
        fill={index === 0 ? "#E8D399" : "#C8A14A"}
        opacity={index === 0 ? 1 : 0.45}
      />
      {/* Pilar & garis huruf E */}
      <g opacity={index === 1 ? 1 : index === 2 ? 0.85 : 0.45}>
        <polygon
          points="27,44 41,44 41,84 33,84 33,52"
          fill={index === 1 ? "#FFFFFF" : "#D6DCE5"}
        />
        <polygon
          points="45,44 92,44 86,52 45,52"
          fill={index === 1 ? "#FFFFFF" : "#D6DCE5"}
        />
        <polygon
          points="41,60 83,60 83,68 41,68"
          fill={index === 1 ? "#E8D399" : "#C8A14A"}
        />
        <polygon
          points="45,76 86,76 86,84 45,84"
          fill={index === 1 ? "#FFFFFF" : "#D6DCE5"}
        />
      </g>
      {/* Alas trapesium */}
      <polygon
        points="24,90 96,90 102,100 18,100"
        fill={index === 2 ? "#E8D399" : "#C8A14A"}
        opacity={index === 2 ? 1 : 0.45}
      />
    </svg>
  );
}

const PILLAR_SUBTITLES = [
  "Utuh & Tunggal",
  "Profesional & Bertanggung Jawab",
  "Karya & Solusi Nyata",
];

export function About() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = ABOUT_CONTENT.nameMeanings[activeIndex];

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const total = ABOUT_CONTENT.nameMeanings.length;
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowRight"
    ) {
      event.preventDefault();
      const next = (idx + 1) % total;
      setActiveIndex(next);
      document.getElementById(`about-pillar-tab-${next}`)?.focus();
    } else if (
      event.key === "ArrowUp" ||
      event.key === "ArrowLeft"
    ) {
      event.preventDefault();
      const prev = (idx - 1 + total) % total;
      setActiveIndex(prev);
      document.getElementById(`about-pillar-tab-${prev}`)?.focus();
    }
  };

  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-cream py-12 text-navy sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Bagian atas: editorial kiri + plakat identitas navy kanan */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-gold" />
              <p className="text-sm font-semibold text-[#3A455B]">
                {ABOUT_CONTENT.sectionTitle}
              </p>
            </div>

            <h2 className="mt-3 text-2xl font-bold leading-snug text-navy sm:text-3xl lg:text-[2.25rem] lg:leading-tight">
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[#3A455B] sm:text-lg">
              {ABOUT_CONTENT.description}
            </p>
          </motion.div>

          {/* Plakat ringkasan identitas & cakupan bidang di kanan */}
          <motion.aside
            aria-label="Komitmen dan bidang pengadaan Esa Mandiri Cipta"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl border border-gold/30 bg-navy p-6 text-white sm:p-8 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border border-gold/20 bg-gold/[0.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-6 h-px w-48 -rotate-12 bg-gradient-to-l from-gold/70 to-transparent"
            />

            <img
              src="/logo-dark.webp"
              alt="Logo Esa Mandiri Cipta"
              width={110}
              height={40}
              className="relative h-9 w-auto"
            />

            <p className="relative mt-5 text-base font-semibold italic leading-relaxed text-gold-light sm:text-lg">
              {ABOUT_CONTENT.closingLine}
            </p>

            <div className="relative mt-6 border-t border-white/15 pt-5">
              <p className="text-xs font-semibold text-[#D6DCE5]">
                Fokus Bidang Pengadaan
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-white sm:grid-cols-2 sm:gap-2.5">
                {HERO_CONTENT.categories.map((category) => (
                  <li
                    key={category}
                    className="flex items-center gap-2 rounded-md border border-white/10 bg-navy-surface px-3 py-2 text-xs font-medium sm:text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    />
                    <span>{category}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>

        {/* Bagian bawah: Makna Nama interaktif (Tiga Pilar Esa Mandiri Cipta) */}
        <div className="mt-12 border-t border-navy/15 pt-10 lg:mt-14 lg:pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#3A455B]">
                Makna Nama Perusahaan
              </p>
              <h3 className="mt-1 text-xl font-bold text-navy sm:text-2xl">
                Tiga nilai dasar di balik Esa Mandiri Cipta
              </h3>
            </div>
            <p className="text-sm text-[#3A455B]">
              Pilih pilar untuk melihat maknanya
            </p>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Selector pilar: baris 3 tombol di mobile/tablet, daftar vertikal di desktop */}
            <div
              role="tablist"
              aria-label="Makna nama Esa Mandiri Cipta"
              className="grid grid-cols-3 gap-2.5 lg:col-span-5 lg:grid-cols-1 lg:gap-3"
            >
              {ABOUT_CONTENT.nameMeanings.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.term}
                    id={`about-pillar-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`about-pillar-panel-${idx}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`group relative flex min-h-[48px] flex-col justify-center rounded-xl border px-2 py-2.5 text-center transition-colors sm:min-h-[52px] sm:px-5 sm:py-4 lg:text-left ${
                      isActive
                        ? "border-navy bg-navy text-white shadow-sm"
                        : "border-navy/15 bg-white text-navy hover:border-navy/40"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-3 lg:justify-between">
                      <div>
                        <span
                          className={`block text-xs font-bold tracking-wide sm:text-lg ${
                            isActive ? "text-white" : "text-navy"
                          }`}
                        >
                          {item.term}
                        </span>
                        <span
                          className={`mt-0.5 hidden text-xs sm:block ${
                            isActive ? "text-gold-light" : "text-[#3A455B]"
                          }`}
                        >
                          {PILLAR_SUBTITLES[idx]}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`hidden h-2.5 w-2.5 shrink-0 rounded-full transition-colors lg:block ${
                          isActive ? "bg-gold" : "bg-navy/15 group-hover:bg-navy/35"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Panggung detail pilar aktif */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.term}
                  id={`about-pillar-panel-${activeIndex}`}
                  role="tabpanel"
                  aria-labelledby={`about-pillar-tab-${activeIndex}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="flex h-full flex-col justify-between rounded-2xl border border-navy/15 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <PillarArchitecturalGraphic index={activeIndex} />
                    <div>
                      <p className="text-xs font-semibold text-[#3A455B]">
                        {PILLAR_SUBTITLES[activeIndex]}
                      </p>
                      <h4 className="mt-1 text-2xl font-bold tracking-wide text-navy sm:text-3xl">
                        {activePillar.term}
                      </h4>
                      <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-[#3A455B] sm:text-lg">
                        {activePillar.meaning}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4 text-xs font-medium text-[#3A455B] sm:mt-7">
                    <span>{ABOUT_CONTENT.closingLine}</span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {ABOUT_CONTENT.nameMeanings.map((m, i) => (
                        <span
                          key={m.term}
                          className={`h-1.5 rounded-full transition-colors ${
                            i === activeIndex
                              ? "w-6 bg-navy"
                              : "w-1.5 bg-navy/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
