"use client";

import { motion } from "motion/react";
import { SEGMENTS_CONTENT } from "@/lib/content";

const MATRIX_ITEMS = [
  ...SEGMENTS_CONTENT.items.map((item) => ({
    name: item.name,
    description: item.description,
  })),
  {
    name: "Kebutuhan Pengadaan Lainnya",
    description:
      "Memiliki daftar kebutuhan khusus untuk proyek, yayasan, atau fasilitas lainnya? Konsultasikan spesifikasi dan anggaran bersama kami.",
  },
];

// 3 tangga gradasi besar satu rumpun Navy (#0E1628 -> #26468A), serasi dengan skala pita Memverr
const STEPPED_TRANSITION_BANDS = ["#14213E", "#1A2D57", "#203A70"] as const;

export function Segments() {
  return (
    <section id="segmen" className="text-white">
      {/* Tangga gradasi masuk dari section Layanan (#0E1628) ke Royal Navy (#26468A) */}
      <div aria-hidden="true" className="w-full">
        {STEPPED_TRANSITION_BANDS.map((color) => (
          <div
            key={`top-${color}`}
            style={{ backgroundColor: color }}
            className="h-8 w-full sm:h-14 lg:h-20"
          />
        ))}
      </div>

      <div className="bg-[#26468A] py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header editorial 2 kolom ala Memverr: judul besar kiri, ringkasan kanan */}
          <div className="grid gap-5 pb-8 lg:grid-cols-12 lg:items-end lg:pb-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-0.5 w-8 bg-gold" />
                <p className="text-sm font-semibold text-gold-light">
                  Mitra Operasional
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {SEGMENTS_CONTENT.sectionTitle}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#E2E8F0] sm:text-base lg:ml-auto">
                Dari kantor usaha hingga instansi, sekolah, dan lembaga, kami
                siap mendukung pengadaan barang dan jasa sesuai kebutuhan Anda.
              </p>
            </div>
          </div>

          {/* Matriks 2 kolom statis bergaris rambut tipis (3 baris x 2 kolom seimbang) */}
          <ul className="grid grid-cols-1 border-y border-white/20 lg:grid-cols-2">
            {MATRIX_ITEMS.map((segment, idx) => {
              const isRightCol = idx % 2 === 1;
              const isSecondRowOrBelow = idx >= 2;
              return (
                <motion.li
                  key={segment.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: (idx % 2) * 0.06 + Math.floor(idx / 2) * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`border-t border-white/20 first:border-t-0 ${
                    isSecondRowOrBelow ? "lg:border-t" : "lg:border-t-0"
                  } ${isRightCol ? "lg:border-l lg:border-white/20" : ""}`}
                >
                  <div className="grid h-full grid-cols-1 gap-2 px-1 py-5 sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-5 sm:py-9 lg:px-7 lg:py-10">
                    <div className="sm:col-span-5">
                      <h3 className="text-lg font-bold text-white sm:text-xl">
                        {segment.name}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-[#E2E8F0] sm:col-span-7 sm:text-[15px]">
                      {segment.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Tangga gradasi keluar dari Royal Navy (#26468A) ke Mengapa Esa Mandiri Cipta (#0E1628) */}
      <div aria-hidden="true" className="w-full">
        {[...STEPPED_TRANSITION_BANDS].reverse().map((color) => (
          <div
            key={`bottom-${color}`}
            style={{ backgroundColor: color }}
            className="h-8 w-full sm:h-14 lg:h-20"
          />
        ))}
      </div>
    </section>
  );
}
