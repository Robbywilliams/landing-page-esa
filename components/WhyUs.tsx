"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  FileCheck2,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { ABOUT_CONTENT, HERO_CONTENT, WHY_US_CONTENT } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const CARD_THEMES = [
  {
    number: "01",
    tag: "SATU MITRA TERPADU",
    surface: "dark" as const,
    tilt: -1.4,
    stickyTop: "top-[4.5rem] md:top-24",
  },
  {
    number: "02",
    tag: "SPESIFIKASI FLEKSIBEL",
    surface: "cream" as const,
    tilt: 1.3,
    stickyTop: "top-[5.25rem] md:top-28",
  },
  {
    number: "03",
    tag: "ADMINISTRASI TERTIB",
    surface: "dark" as const,
    tilt: -1.1,
    stickyTop: "top-[6rem] md:top-32",
  },
  {
    number: "04",
    tag: "LAYANAN RESPONSIF",
    surface: "cream" as const,
    tilt: 0.7,
    stickyTop: "top-[6.75rem] md:top-36",
  },
];

function PillarIcon({ index, isCream }: { index: number; isCream: boolean }) {
  const cls = isCream ? "h-5 w-5 text-navy" : "h-5 w-5 text-gold-light";
  if (index === 0) {
    return <Layers className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (index === 1) {
    return (
      <SlidersHorizontal className={cls} strokeWidth={1.8} aria-hidden="true" />
    );
  }
  if (index === 2) {
    return <FileCheck2 className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
  return <ShieldCheck className={cls} strokeWidth={1.8} aria-hidden="true" />;
}

function FloatingBrandSeal({
  reducedMotion,
}: {
  reducedMotion: boolean | null;
}) {
  return (
    <motion.div
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : {
              y: [0, -7, 0],
              rotate: [-4, 4, -4],
            }
      }
      transition={{
        duration: 5.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="pointer-events-none relative flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28"
    >
      <svg
        viewBox="0 0 120 120"
        width={112}
        height={112}
        className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <path
            id="esa-seal-circle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="#16213A"
          stroke="#C8A14A"
          strokeWidth="2"
        />
        <circle
          cx="60"
          cy="60"
          r="33"
          fill="#0E1628"
          stroke="#E8D399"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        <motion.g
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "60px 60px" }}
        >
          <text
            fill="#E8D399"
            fontSize="8.3"
            fontWeight="700"
            letterSpacing="2.8"
          >
            <textPath href="#esa-seal-circle" startOffset="0%">
              ESA MANDIRI CIPTA • SURABAYA •
            </textPath>
          </text>
        </motion.g>

        {/* Simbol pilar arsitektural ESA */}
        <polygon points="60,40 76,49 44,49" fill="#C8A14A" />
        <rect x="48" y="52" width="4.5" height="18" fill="#FAF7F0" />
        <rect x="52.5" y="52" width="19.5" height="3.5" fill="#FAF7F0" />
        <rect x="52.5" y="59" width="15" height="3.5" fill="#E8D399" />
        <rect x="52.5" y="66.5" width="19.5" height="3.5" fill="#FAF7F0" />
        <polygon points="43,73 77,73 74.5,77 45.5,77" fill="#C8A14A" />
      </svg>
    </motion.div>
  );
}

function OutlinedGiantNumber({
  number,
  isCream,
}: {
  number: string;
  isCream: boolean;
}) {
  const strokeColor = isCream ? "#0E1628" : "#FAF7F0";
  const accentColor = isCream ? "#C8A14A" : "#E8D399";

  return (
    <svg
      viewBox="0 0 190 126"
      width={190}
      height={126}
      aria-hidden="true"
      className="h-24 w-auto shrink-0 select-none sm:h-32 md:h-36"
    >
      {/* Lapisan bayangan garis emas tipis */}
      <text
        x="6"
        y="112"
        fill="none"
        stroke={accentColor}
        strokeOpacity="0.45"
        strokeWidth="1.5"
        fontSize="126"
        fontWeight="800"
        letterSpacing="-4"
      >
        {number}
      </text>
      {/* Garis hollow utama khas Bucks Sauce */}
      <text
        x="2"
        y="108"
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.4"
        fontSize="126"
        fontWeight="800"
        letterSpacing="-4"
      >
        {number}
      </text>
    </svg>
  );
}

function StackedReasonCard({
  index,
  title,
  description,
  reducedMotion,
  isDesktop,
}: {
  index: number;
  title: string;
  description: string;
  reducedMotion: boolean | null;
  isDesktop: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const theme = CARD_THEMES[index] ?? CARD_THEMES[0];
  const isCream = theme.surface === "cream";

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const activeTilt = isDesktop ? theme.tilt : theme.tilt * 0.7;

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [activeTilt * 1.4, activeTilt]
  );

  return (
    <div
      ref={cardRef}
      className={`sticky ${theme.stickyTop} mb-7 last:mb-0 sm:mb-9`}
      style={{ zIndex: 10 + index }}
    >
      <motion.article
        style={
          reducedMotion
            ? undefined
            : {
                scale,
                rotate,
              }
        }
        className={`relative overflow-hidden rounded-2xl border p-5 shadow-[0_22px_50px_rgba(4,8,18,0.48)] transition-colors duration-300 sm:rounded-3xl sm:p-9 lg:p-11 ${
          isCream
            ? "border-gold/55 bg-cream text-navy"
            : "border-white/20 bg-navy-surface text-white"
        }`}
      >
        {/* Garis aksen emas atas */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 ${
            isCream ? "bg-gold" : "bg-gradient-to-r from-gold via-gold-light to-gold/30"
          }`}
        />

        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          {/* Kiri: Angka Hollow Raksasa (01 - 04) */}
          <div className="flex items-center justify-between gap-4 md:col-span-4 md:flex-col md:items-start md:justify-center">
            <OutlinedGiantNumber number={theme.number} isCream={isCream} />
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] ${
                isCream
                  ? "border-navy/20 bg-white text-navy"
                  : "border-gold/35 bg-navy text-gold-light"
              }`}
            >
              <PillarIcon index={index} isCream={isCream} />
              <span>{theme.tag}</span>
            </div>
          </div>

          {/* Kanan: Judul, Deskripsi, dan Konten Pendukung */}
          <div
            className={`md:col-span-8 md:border-l md:pl-8 ${
              isCream ? "md:border-navy/15" : "md:border-white/15"
            }`}
          >
            <h3
              className={`text-2xl font-extrabold uppercase tracking-tight sm:text-3xl lg:text-[2.1rem] ${
                isCream ? "text-navy" : "text-cream"
              }`}
            >
              {title}
            </h3>
            <p
              className={`mt-3 max-w-[52ch] text-base leading-relaxed sm:text-lg ${
                isCream ? "text-[#3A455B]" : "text-[#D6DCE5]"
              }`}
            >
              {description}
            </p>

            {/* Kartu 01: tampilkan 4 kategori layanan satu pintu */}
            {index === 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {HERO_CONTENT.categories.map((cat) => (
                  <li
                    key={cat}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy px-3.5 py-1.5 text-xs font-semibold text-cream"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gold"
                    />
                    <span>{cat}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Kartu 04: tombol aksi langsung ke konsultasi WhatsApp */}
            {index === WHY_US_CONTENT.items.length - 1 && (
              <div className="mt-6">
                <a
                  href={buildWhatsAppUrl(
                    "Halo Esa Mandiri Cipta, saya ingin berdiskusi mengenai pengadaan barang dan jasa."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mv-btn mv-btn-navy inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-navy bg-navy px-6 py-2.5 text-sm font-semibold text-white sm:w-auto"
                >
                  Konsultasi Pengadaan
                </a>
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const archY = useTransform(scrollYProgress, [0, 0.35], [26, 0]);
  const archScale = useTransform(scrollYProgress, [0, 0.35], [0.94, 1]);

  return (
    <section
      id="mengapa"
      ref={sectionRef}
      className="relative overflow-x-clip bg-navy py-14 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading melengkung besar khas Bucks Sauce */}
        <div className="relative flex flex-col items-center">
          <h2 className="sr-only">{WHY_US_CONTENT.sectionTitle}</h2>

          {/* Versi mobile: lengkung lebih kompak agar teks tetap besar & beranimasi saat scroll di layar HP */}
          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    y: archY,
                    scale: archScale,
                  }
            }
            className="w-full sm:hidden"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 640 165"
              width={640}
              height={165}
              className="h-auto w-full"
            >
              <defs>
                <path
                  id="why-esa-arch-mobile"
                  d="M 24,142 Q 320,26 616,142"
                  fill="none"
                />
              </defs>
              <text
                fill="#FAF7F0"
                fontSize="37"
                fontWeight="800"
                letterSpacing="1"
                textAnchor="middle"
              >
                <textPath href="#why-esa-arch-mobile" startOffset="50%">
                  MENGAPA ESA MANDIRI CIPTA
                </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Versi tablet & desktop */}
          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    y: archY,
                    scale: archScale,
                  }
            }
            className="hidden w-full max-w-5xl sm:block"
          >
            <svg
              viewBox="0 0 1280 265"
              width={1280}
              height={265}
              aria-hidden="true"
              className="h-auto w-full overflow-visible"
            >
              <defs>
                <path
                  id="why-esa-arch"
                  d="M 36,240 Q 640,22 1244,240"
                  fill="none"
                />
              </defs>
              <text
                fill="#FAF7F0"
                fontSize="64"
                fontWeight="800"
                letterSpacing="2"
                textAnchor="middle"
              >
                <textPath href="#why-esa-arch" startOffset="50%">
                  MENGAPA ESA MANDIRI CIPTA
                </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Manifesto tengah (emas + putih tebal) + emblem melayang di sisi kanan */}
          <div className="relative -mt-2 flex flex-col items-center gap-4 sm:-mt-10 md:flex-row md:justify-center md:gap-8">
            <div className="max-w-md text-center">
              <p className="text-xs font-semibold uppercase leading-relaxed tracking-[0.06em] text-gold-light sm:text-base sm:leading-snug">
                Kami hadir sebagai mitra pengadaan satu pintu untuk kantor,
                sekolah, instansi, dan perusahaan.
              </p>
              <p className="mt-1.5 text-xs font-extrabold uppercase tracking-[0.06em] text-white sm:text-base">
                {ABOUT_CONTENT.closingLine}
              </p>
            </div>

            <div className="md:absolute md:-right-32 md:top-1/2 md:-translate-y-1/2 lg:-right-36">
              <FloatingBrandSeal reducedMotion={reducedMotion} />
            </div>
          </div>
        </div>

        {/* Tumpukan kartu interaktif (rapi vertikal di mobile, sticky tilted stack di tablet/desktop) */}
        <div className="mx-auto mt-8 max-w-4xl pb-2 sm:mt-14 sm:pb-6">
          {WHY_US_CONTENT.items.map((reason, idx) => (
            <StackedReasonCard
              key={reason.title}
              index={idx}
              title={reason.title}
              description={reason.description}
              reducedMotion={reducedMotion}
              isDesktop={isDesktop}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
