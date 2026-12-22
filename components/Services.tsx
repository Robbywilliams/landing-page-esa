"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageSquare, Truck, Wrench } from "lucide-react";
import { SERVICES_CONTENT, type ServiceItem } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function ServiceIcon({
  name,
  active,
}: {
  name: ServiceItem["iconName"];
  active: boolean;
}) {
  const cls = `h-6 w-6 transition-colors duration-200 ${
    active ? "text-navy" : "text-gold"
  }`;
  if (name === "message") {
    return (
      <MessageSquare className={cls} strokeWidth={1.8} aria-hidden="true" />
    );
  }
  if (name === "truck") {
    return <Truck className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
  return <Wrench className={cls} strokeWidth={1.8} aria-hidden="true" />;
}

const SERVICE_HIGHLIGHTS: Record<ServiceItem["iconName"], string> = {
  message: "Penentuan produk, jumlah, spesifikasi, dan penyesuaian anggaran.",
  truck: "Pengadaan sesuai kesepakatan hingga pengiriman ke lokasi Anda.",
  wrench: "Pemasangan perangkat, material, CCTV, dan sistem keamanan siap pakai.",
};

function ServiceVisualStage({ iconName }: { iconName: ServiceItem["iconName"] }) {
  if (iconName === "message") {
    // Visual blueprint spesifikasi & penyesuaian anggaran
    return (
      <svg
        viewBox="0 0 360 170"
        width={360}
        height={170}
        aria-hidden="true"
        className="h-36 w-full sm:h-40"
      >
        <rect
          x="16"
          y="16"
          width="328"
          height="138"
          rx="12"
          fill="#0E1628"
          stroke="#C8A14A"
          strokeOpacity="0.3"
        />
        {/* Garis dokumen spesifikasi tergambar mulus */}
        {[46, 82, 118].map((y, idx) => (
          <g key={y}>
            <motion.circle
              cx="46"
              cy={y}
              r="8"
              fill="#16213A"
              stroke="#C8A14A"
              strokeWidth="1.6"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
            />
            <motion.path
              d={`M42 ${y} L45 ${y + 3} L51 ${y - 3}`}
              fill="none"
              stroke="#E8D399"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.12 + idx * 0.1 }}
            />
            <motion.line
              x1="68"
              y1={y - 3}
              x2={idx === 1 ? 250 : 284}
              y2={y - 3}
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.08 + idx * 0.1 }}
            />
            <motion.line
              x1="68"
              y1={y + 8}
              x2={idx === 0 ? 195 : idx === 1 ? 215 : 175}
              y2={y + 8}
              stroke="#C8A14A"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.18 + idx * 0.1 }}
            />
          </g>
        ))}
        {/* Penanda stempel persetujuan kanan bawah */}
        <motion.circle
          cx="306"
          cy="118"
          r="16"
          fill="#C8A14A"
          fillOpacity="0.16"
          stroke="#E8D399"
          strokeWidth="1.5"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.32 }}
        />
        <motion.path
          d="M299 118 L304 123 L314 112"
          fill="none"
          stroke="#E8D399"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35, delay: 0.42 }}
        />
      </svg>
    );
  }

  if (iconName === "truck") {
    // Visual jalur pengadaan & pengiriman terarah dari pusat ke lokasi
    return (
      <svg
        viewBox="0 0 360 170"
        width={360}
        height={170}
        aria-hidden="true"
        className="h-36 w-full sm:h-40"
      >
        <rect
          x="16"
          y="16"
          width="328"
          height="138"
          rx="12"
          fill="#0E1628"
          stroke="#C8A14A"
          strokeOpacity="0.3"
        />
        {/* Jalur pengiriman lengkung */}
        <path
          d="M52 118 C115 118, 128 58, 185 58 C242 58, 248 112, 304 112"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
          strokeWidth="2.5"
          strokeDasharray="5 5"
        />
        <motion.path
          d="M52 118 C115 118, 128 58, 185 58 C242 58, 248 112, 304 112"
          fill="none"
          stroke="#C8A14A"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Titik asal */}
        <circle cx="52" cy="118" r="7" fill="#C8A14A" />
        <circle cx="52" cy="118" r="13" fill="none" stroke="#C8A14A" strokeOpacity="0.35" />
        {/* Paket bergerak di puncak jalur */}
        <motion.g
          initial={{ x: -34, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <polygon points="185,38 205,49 185,60 165,49" fill="#E8D399" />
          <polygon points="165,49 185,60 185,80 165,69" fill="#C8A14A" />
          <polygon points="185,60 205,49 205,69 185,80" fill="#9E7929" />
        </motion.g>
        {/* Pin lokasi tujuan */}
        <motion.g
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.45 }}
          style={{ transformOrigin: "304px 104px" }}
        >
          <path
            d="M304 82 C294 82 287 89 287 98 C287 109 304 122 304 122 C304 122 321 109 321 98 C321 89 314 82 304 82 Z"
            fill="#16213A"
            stroke="#E8D399"
            strokeWidth="2"
          />
          <circle cx="304" cy="97" r="5" fill="#E8D399" />
        </motion.g>
      </svg>
    );
  }

  // Visual instalasi & pemasangan (perangkat, CCTV, & kalibrasi siap pakai)
  return (
    <svg
      viewBox="0 0 360 170"
      width={360}
      height={170}
      aria-hidden="true"
      className="h-36 w-full sm:h-40"
    >
      <rect
        x="16"
        y="16"
        width="328"
        height="138"
        rx="12"
        fill="#0E1628"
        stroke="#C8A14A"
        strokeOpacity="0.3"
      />
      {/* Garis konstruksi & kalibrasi */}
      <motion.circle
        cx="180"
        cy="85"
        r="52"
        fill="none"
        stroke="#C8A14A"
        strokeOpacity="0.25"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45 }}
      />
      <motion.circle
        cx="180"
        cy="85"
        r="34"
        fill="#16213A"
        stroke="#C8A14A"
        strokeWidth="2"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.08 }}
      />
      {/* Lensa/titik perangkat terkalibrasi */}
      <motion.circle
        cx="180"
        cy="85"
        r="14"
        fill="#0E1628"
        stroke="#E8D399"
        strokeWidth="2.2"
        initial={{ scale: 0.7 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.35, delay: 0.16 }}
      />
      <circle cx="180" cy="85" r="5" fill="#E8D399" />
      {/* 4 garis sudut pemasangan */}
      {[
        "M74 52 H112 V64",
        "M286 52 H248 V64",
        "M74 118 H112 V106",
        "M286 118 H248 V106",
      ].map((d, idx) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#C8A14A"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 0.4, delay: 0.12 + idx * 0.06 }}
        />
      ))}
    </svg>
  );
}

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES_CONTENT.items[activeIndex];

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const total = SERVICES_CONTENT.items.length;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      const next = (idx + 1) % total;
      setActiveIndex(next);
      document.getElementById(`service-item-${next}`)?.focus();
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = (idx - 1 + total) % total;
      setActiveIndex(prev);
      document.getElementById(`service-item-${prev}`)?.focus();
    }
  };

  return (
    <section
      id="layanan"
      className="relative overflow-hidden bg-navy py-12 text-white sm:py-20 lg:py-24"
    >
      {/* Aksen arsitektural tipis navy-emas sesuai motif sampul */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold/15 bg-gold/[0.03]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.7 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "right center" }}
        className="pointer-events-none absolute right-0 top-12 h-px w-[48vw] max-w-xl -rotate-12 bg-gradient-to-l from-gold/70 via-gold/30 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-12 lg:gap-y-8">
          {/* Tajuk section: selalu teratas di mobile & kiri atas di desktop */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-gold" />
              <p className="text-sm font-semibold text-gold-light">
                {SERVICES_CONTENT.sectionTitle}
              </p>
            </div>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-[2.15rem]">
              {SERVICES_CONTENT.heading}
            </h2>
          </div>

          {/* 3 panel layanan interaktif: langsung di bawah tajuk pada mobile agar mudah dipilih, kanan di desktop */}
          <div
            role="tablist"
            aria-label="Daftar layanan jasa pendukung"
            className="space-y-3 sm:space-y-4 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2"
          >
            {SERVICES_CONTENT.items.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {isActive && (
                    <motion.div
                      layoutId="service-active-card"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-gold/55 bg-navy-surface"
                    />
                  )}

                  <button
                    id={`service-item-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="service-visual-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActiveIndex(index);
                    }}
                    onFocus={() => setActiveIndex(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`relative z-10 flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors duration-200 sm:gap-5 sm:p-7 ${
                      isActive
                        ? "border-transparent"
                        : "border-white/10 bg-navy-surface/40 hover:border-gold/30"
                    }`}
                  >
                    <motion.div
                      animate={{ scale: isActive ? 1.05 : 1 }}
                      transition={{ duration: 0.22 }}
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 sm:h-12 sm:w-12 ${
                        isActive
                          ? "border-gold bg-gold"
                          : "border-gold/30 bg-navy"
                      }`}
                    >
                      <ServiceIcon name={service.iconName} active={isActive} />
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-base font-bold text-white sm:text-xl">
                          {service.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-200 ${
                            isActive ? "bg-gold" : "bg-white/20"
                          }`}
                        />
                      </div>

                      <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-[#D6DCE5] sm:mt-2 sm:text-base">
                        {service.description}
                      </p>

                      {/* Garis sorotan emas halus di bawah item aktif */}
                      <motion.div
                        aria-hidden="true"
                        initial={false}
                        animate={{
                          scaleX: isActive ? 1 : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: "left center" }}
                        className="mt-3 h-0.5 w-20 bg-gold sm:mt-4"
                      />
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Panggung visual & CTA kontekstual: di bawah daftar tab pada mobile, kiri bawah pada desktop */}
          <div
            id="service-visual-panel"
            role="tabpanel"
            aria-labelledby={`service-item-${activeIndex}`}
            className="overflow-hidden rounded-2xl border border-gold/25 bg-navy-surface p-5 sm:p-6 lg:col-span-5 lg:col-start-1 lg:row-start-2"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <ServiceVisualStage iconName={activeService.iconName} />

                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-xs font-semibold text-gold-light">
                    {activeService.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#D6DCE5]">
                    {SERVICE_HIGHLIGHTS[activeService.iconName]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5">
              <a
                href={buildWhatsAppUrl(
                  `Halo Esa Mandiri Cipta, saya ingin berkonsultasi mengenai layanan ${activeService.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mv-btn mv-btn-gold-on-dark inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-gold bg-gold px-5 py-2.5 text-sm font-semibold text-navy sm:w-auto"
              >
                Diskusikan Layanan Ini
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
