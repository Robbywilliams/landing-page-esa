"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileSpreadsheet,
  MessageSquareText,
  PackageCheck,
  Truck,
} from "lucide-react";
import { PROCESS_STEPS } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const STEP_META = [
  {
    badge: "TAHAP AWAL",
    output: "Ringkasan kebutuhan, spesifikasi, dan kisaran anggaran",
  },
  {
    badge: "PENAWARAN RESMI",
    output: "Rincian produk, spesifikasi teknis, dan harga transparan",
  },
  {
    badge: "PERSIAPAN UNIT",
    output: "Penyiapan barang dan pengecekan kesesuaian sebelum kirim",
  },
  {
    badge: "DISTRIBUSI & PASANG",
    output: "Pengiriman ke lokasi beserta instalasi perangkat siap pakai",
  },
  {
    badge: "FINALISASI",
    output: "Pemeriksaan bersama dan serah terima sesuai kesepakatan",
  },
] as const;

const AUTO_CYCLE_MS = 4800;

function StepIcon({ index, className }: { index: number; className: string }) {
  if (index === 0) {
    return (
      <MessageSquareText
        className={className}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    );
  }
  if (index === 1) {
    return (
      <FileSpreadsheet
        className={className}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    );
  }
  if (index === 2) {
    return (
      <PackageCheck
        className={className}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    );
  }
  if (index === 3) {
    return <Truck className={className} strokeWidth={1.8} aria-hidden="true" />;
  }
  return (
    <ClipboardCheck
      className={className}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}

function StepStageIllustration({
  stepIndex,
  reducedMotion,
}: {
  stepIndex: number;
  reducedMotion: boolean | null;
}) {
  const drawTransition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-navy-surface px-4 sm:h-48">
      {/* Grid arsitektural tipis di latar belakang */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <defs>
          <pattern
            id="process-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#E8D399"
              strokeOpacity="0.3"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#process-grid)" />
      </svg>

      <AnimatePresence mode="wait">
        <motion.svg
          key={stepIndex}
          viewBox="0 0 320 150"
          width={320}
          height={150}
          aria-hidden="true"
          initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 h-36 w-full max-w-[300px]"
        >
          {/* 01: Konsultasi - dua dialog terhubung ke titik solusi */}
          {stepIndex === 0 && (
            <g>
              <motion.rect
                x="28"
                y="26"
                width="112"
                height="56"
                rx="12"
                fill="#0E1628"
                stroke="#C8A14A"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={drawTransition}
              />
              <line
                x1="46"
                y1="46"
                x2="116"
                y2="46"
                stroke="#FAF7F0"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="46"
                y1="62"
                x2="94"
                y2="62"
                stroke="#E8D399"
                strokeOpacity="0.75"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <motion.path
                d="M140 54 C162 54, 162 94, 184 94"
                fill="none"
                stroke="#E8D399"
                strokeWidth="2"
                strokeDasharray="5 5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ ...drawTransition, delay: 0.15 }}
              />
              <motion.rect
                x="184"
                y="66"
                width="108"
                height="56"
                rx="12"
                fill="#0E1628"
                stroke="#FAF7F0"
                strokeOpacity="0.7"
                strokeWidth="2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...drawTransition, delay: 0.18 }}
              />
              <line
                x1="202"
                y1="88"
                x2="268"
                y2="88"
                stroke="#C8A14A"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="202"
                y1="103"
                x2="248"
                y2="103"
                stroke="#D6DCE5"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="162" cy="74" r="5" fill="#C8A14A" />
            </g>
          )}

          {/* 02: Penawaran - dokumen spesifikasi & stempel persetujuan emas */}
          {stepIndex === 1 && (
            <g>
              <motion.rect
                x="76"
                y="18"
                width="148"
                height="114"
                rx="12"
                fill="#0E1628"
                stroke="#C8A14A"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={drawTransition}
              />
              <rect x="96" y="36" width="54" height="6" rx="3" fill="#E8D399" />
              {[56, 74, 92].map((y, idx) => (
                <motion.g
                  key={y}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...drawTransition, delay: 0.1 + idx * 0.1 }}
                >
                  <line
                    x1="96"
                    y1={y}
                    x2="174"
                    y2={y}
                    stroke="#D6DCE5"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <line
                    x1="186"
                    y1={y}
                    x2="204"
                    y2={y}
                    stroke="#C8A14A"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </motion.g>
              ))}
              <motion.circle
                cx="222"
                cy="104"
                r="22"
                fill="#16213A"
                stroke="#C8A14A"
                strokeWidth="2.2"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ ...drawTransition, delay: 0.25 }}
                style={{ transformOrigin: "222px 104px" }}
              />
              <motion.path
                d="M213 104 L220 111 L233 97"
                fill="none"
                stroke="#FAF7F0"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ ...drawTransition, delay: 0.35 }}
              />
            </g>
          )}

          {/* 03: Pengadaan - 3 modul unit tersusun & terverifikasi */}
          {stepIndex === 2 && (
            <g>
              {[52, 130, 208].map((x, idx) => (
                <motion.g
                  key={x}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...drawTransition, delay: idx * 0.12 }}
                >
                  <rect
                    x={x}
                    y="42"
                    width="60"
                    height="66"
                    rx="10"
                    fill="#0E1628"
                    stroke={idx === 1 ? "#C8A14A" : "#FAF7F0"}
                    strokeOpacity={idx === 1 ? 1 : 0.45}
                    strokeWidth="2"
                  />
                  <line
                    x1={x + 14}
                    y1="62"
                    x2={x + 46}
                    y2="62"
                    stroke="#E8D399"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx={x + 30}
                    cy="86"
                    r="10"
                    fill={idx === 1 ? "#C8A14A" : "#16213A"}
                    stroke="#C8A14A"
                    strokeWidth="1.5"
                  />
                  <path
                    d={`M${x + 25} 86 L${x + 29} 90 L${x + 36} 82`}
                    fill="none"
                    stroke={idx === 1 ? "#0E1628" : "#FAF7F0"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.g>
              ))}
              <motion.line
                x1="44"
                y1="122"
                x2="276"
                y2="122"
                stroke="#C8A14A"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={drawTransition}
              />
            </g>
          )}

          {/* 04: Pengiriman - rute terarah dari gudang ke lokasi tujuan */}
          {stepIndex === 3 && (
            <g>
              <path
                d="M44 102 C108 102, 120 48, 190 48 L272 48"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.2"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <motion.path
                d="M44 102 C108 102, 120 48, 190 48 L272 48"
                fill="none"
                stroke="#C8A14A"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={drawTransition}
              />
              {/* Titik asal */}
              <circle
                cx="44"
                cy="102"
                r="10"
                fill="#0E1628"
                stroke="#E8D399"
                strokeWidth="2.5"
              />
              {/* Paket bergerak di lintasan */}
              <motion.g
                initial={{ x: -56, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ ...drawTransition, delay: 0.2 }}
              >
                <rect
                  x="166"
                  y="32"
                  width="46"
                  height="32"
                  rx="8"
                  fill="#0E1628"
                  stroke="#FAF7F0"
                  strokeWidth="2"
                />
                <line
                  x1="176"
                  y1="48"
                  x2="202"
                  y2="48"
                  stroke="#C8A14A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </motion.g>
              {/* Titik tujuan */}
              <circle
                cx="272"
                cy="48"
                r="12"
                fill="#C8A14A"
                stroke="#FAF7F0"
                strokeWidth="2"
              />
              <path
                d="M267 48 L271 52 L278 44"
                fill="none"
                stroke="#0E1628"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="44"
                y="128"
                fill="#E8D399"
                fontSize="10"
                fontWeight="700"
                textAnchor="middle"
              >
                ESA
              </text>
              <text
                x="272"
                y="78"
                fill="#FAF7F0"
                fontSize="10"
                fontWeight="700"
                textAnchor="middle"
              >
                LOKASI
              </text>
            </g>
          )}

          {/* 05: Serah Terima - cincin penyelesaian emas & tanda terima */}
          {stepIndex === 4 && (
            <g>
              <circle
                cx="160"
                cy="75"
                r="46"
                fill="#0E1628"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="3"
              />
              <motion.circle
                cx="160"
                cy="75"
                r="46"
                fill="none"
                stroke="#C8A14A"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={drawTransition}
              />
              <circle
                cx="160"
                cy="75"
                r="34"
                fill="#16213A"
                stroke="#E8D399"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              <motion.path
                d="M144 75 L155 86 L178 63"
                fill="none"
                stroke="#FAF7F0"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ ...drawTransition, delay: 0.25 }}
              />
            </g>
          )}
        </motion.svg>
      </AnimatePresence>
    </div>
  );
}

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const reducedMotion = useReducedMotion();

  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSteps = PROCESS_STEPS.length;
  const currentStep = PROCESS_STEPS[activeStep];
  const currentMeta = STEP_META[activeStep];

  useEffect(() => {
    if (reducedMotion || !isInView || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % totalSteps);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isInView, isPaused, reducedMotion, totalSteps]);

  const handleSelectStep = (idx: number) => {
    setActiveStep(idx);
    setIsPaused(true);
  };

  const handlePrev = () => {
    setActiveStep((prev) => (prev - 1 + totalSteps) % totalSteps);
    setIsPaused(true);
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % totalSteps);
    setIsPaused(true);
  };

  const progressPercent = ((activeStep + 1) / totalSteps) * 100;

  return (
    <section
      id="alur"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-x-clip bg-cream py-12 text-navy sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header editorial 2 kolom dengan indikator progres & tombol navigasi */}
        <div className="flex flex-col gap-5 border-b border-navy/15 pb-6 sm:gap-6 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-gold" />
              <p className="text-sm font-semibold text-[#3A455B]">
                Tahapan Kerja Sama
              </p>
            </div>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
              Alur Pengadaan
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-start">
            <div className="min-w-[130px] flex-1 sm:min-w-[140px] sm:flex-none">
              <div className="flex items-baseline justify-between text-xs font-bold tracking-[0.14em] text-navy">
                <span>TAHAP</span>
                <span>
                  {currentStep.number} / 0{totalSteps}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy/15">
                <motion.div
                  aria-hidden="true"
                  className="h-full rounded-full bg-gold"
                  animate={{ width: `${progressPercent}%` }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                  }
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Tahap sebelumnya"
                className="mv-btn mv-btn-outline inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/25 bg-white text-navy"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Tahap berikutnya"
                className="mv-btn mv-btn-outline inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/25 bg-white text-navy"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Layout modern 2 kolom: Panel visual interaktif Navy (kiri) + Rail 5 langkah interaktif (kanan) */}
        <div className="mt-8 grid gap-7 sm:mt-10 sm:gap-8 lg:grid-cols-12 lg:items-start">
          {/* Kiri: Stage Navy Interaktif */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            {/* Pemilih cepat 01-05 khusus mobile tepat di atas kartu visual agar langsung terlihat */}
            <div
              role="group"
              aria-label="Pilih nomor tahapan pengadaan"
              className="mb-3 grid grid-cols-5 gap-2 lg:hidden"
            >
              {PROCESS_STEPS.map((step, idx) => {
                const selected = idx === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    aria-pressed={selected}
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-xl border text-xs font-bold transition-colors ${
                      selected
                        ? "border-gold bg-navy text-gold-light"
                        : "border-navy/20 bg-white text-navy hover:border-navy/45"
                    }`}
                  >
                    {step.number}
                  </button>
                );
              })}
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-navy/15 bg-navy p-5 text-white shadow-[0_22px_50px_rgba(14,22,40,0.16)] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-surface px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-gold-light">
                  {currentMeta.badge}
                </span>
                <span className="text-3xl font-extrabold leading-none tracking-tight text-gold-light/90">
                  {currentStep.number}
                </span>
              </div>

              <div className="mt-5">
                <StepStageIllustration
                  stepIndex={activeStep}
                  reducedMotion={reducedMotion}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.number}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6"
                >
                  <h3 className="text-2xl font-bold text-white sm:text-[1.65rem]">
                    {currentStep.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D6DCE5] sm:text-base">
                    {currentStep.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-white/10 bg-navy-surface/90 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                      Fokus Tahap Ini
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-cream sm:text-sm">
                      {currentMeta.output}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6">
                <a
                  href={buildWhatsAppUrl(
                    `Halo Esa Mandiri Cipta, saya ingin memulai tahap ${currentStep.title} untuk kebutuhan pengadaan kami.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mv-btn mv-btn-gold-on-dark inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-gold bg-gold px-6 py-2.5 text-sm font-semibold text-navy"
                >
                  Mulai dari Tahap Konsultasi
                </a>
              </div>
            </div>
          </div>

          {/* Kanan: Daftar 5 Tahapan Interaktif dengan Rail Emas Beranimasi */}
          <div className="relative lg:col-span-7">
            {/* Garis rel vertikal tepat di pusat node bulat */}
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-[31px] top-8 w-0.5 bg-navy/15 sm:left-[35px]"
            />
            <motion.div
              aria-hidden="true"
              className="absolute left-[31px] top-8 w-0.5 origin-top bg-gold sm:left-[35px]"
              animate={{
                height: `calc((100% - 4rem) * ${activeStep / (totalSteps - 1)})`,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              }
            />

            <ol className="relative space-y-3.5">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;

                return (
                  <li key={step.number} className="relative">
                    <button
                      type="button"
                      onClick={() => handleSelectStep(index)}
                      aria-current={isActive ? "step" : undefined}
                      className="group relative flex min-h-[44px] w-full items-start gap-4 rounded-2xl p-3.5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:gap-5 sm:p-4"
                    >
                      {/* Latar kartu aktif bergeser mulus dengan layoutId */}
                      {isActive && (
                        <motion.span
                          layoutId="process-active-card"
                          aria-hidden="true"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 360, damping: 30 }
                          }
                          className="absolute inset-0 rounded-2xl border border-gold/60 bg-white shadow-[0_14px_32px_rgba(14,22,40,0.08)]"
                        />
                      )}

                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-2xl border border-transparent transition-colors duration-200 group-hover:border-navy/15 group-hover:bg-white/65"
                        />
                      )}

                      {/* Node bulat langkah */}
                      <span className="relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center sm:h-10 sm:w-10">
                        {isActive && !reducedMotion && (
                          <motion.span
                            aria-hidden="true"
                            initial={{ scale: 0.9, opacity: 0.55 }}
                            animate={{ scale: 1.45, opacity: 0 }}
                            transition={{
                              duration: 1.8,
                              repeat: Infinity,
                              ease: "easeOut",
                            }}
                            className="absolute inset-0 rounded-full border-2 border-gold"
                          />
                        )}
                        <span
                          className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors duration-300 sm:h-10 sm:w-10 ${
                            isActive
                              ? "border-gold bg-navy text-gold-light"
                              : isCompleted
                                ? "border-gold bg-gold text-navy"
                                : "border-navy/20 bg-cream text-navy group-hover:border-navy/45"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            step.number
                          )}
                        </span>
                      </span>

                      {/* Isi teks langkah */}
                      <span className="relative z-10 flex-1 pr-2">
                        <span className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`text-base font-bold sm:text-lg ${
                                isActive ? "text-navy" : "text-navy/85"
                              }`}
                            >
                              {step.title}
                            </span>
                            {isActive && (
                              <span className="hidden rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-bold text-navy sm:inline-block">
                                Aktif
                              </span>
                            )}
                          </span>
                          <StepIcon
                            index={index}
                            className={`h-4 w-4 shrink-0 transition-colors duration-200 sm:h-5 sm:w-5 ${
                              isActive
                                ? "text-navy"
                                : "text-[#3A455B]/75 group-hover:text-navy"
                            }`}
                          />
                        </span>

                        <span className="mt-1 block text-sm leading-relaxed text-[#3A455B]">
                          {step.description}
                        </span>

                        {/* Garis durasi otomatis tipis di bawah kartu aktif */}
                        {isActive && !reducedMotion && !isPaused && isInView && (
                          <span
                            aria-hidden="true"
                            className="mt-3 block h-0.5 w-full overflow-hidden rounded-full bg-navy/10"
                          >
                            <motion.span
                              key={`bar-${activeStep}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: AUTO_CYCLE_MS / 1000,
                                ease: "linear",
                              }}
                              style={{ transformOrigin: "left center" }}
                              className="block h-full w-full bg-gold"
                            />
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
