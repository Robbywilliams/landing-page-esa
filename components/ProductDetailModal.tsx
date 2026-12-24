"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { MARKET_PRICE_DISCLAIMER, type ProductDetail } from "@/lib/content";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

interface ProductDetailModalProps {
  product: ProductDetail | null;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!product) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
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
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/80 p-3 sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-gold/30 bg-white text-navy shadow-2xl"
          >
            {/* Header sticky di dalam modal */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-navy/10 bg-white px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-semibold text-[#3A455B]">
                  {product.category}
                </p>
                <h2
                  id="product-modal-title"
                  className="text-xl font-bold text-navy sm:text-2xl"
                >
                  {product.name}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup detail produk"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-navy/20 bg-cream text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-6 p-4 pb-6 sm:gap-8 sm:p-7 lg:grid-cols-12">
              {/* Foto produk besar + blok estimasi harga */}
              <div className="space-y-4 lg:col-span-5">
                <div className="overflow-hidden rounded-xl border border-navy/10 bg-[#F5F2EB]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={800}
                    height={600}
                    className="aspect-[4/3] h-auto w-full object-cover"
                  />
                </div>

                <div className="rounded-xl border border-navy/15 bg-cream p-4">
                  <p className="text-xs font-semibold text-[#3A455B]">
                    Estimasi Harga Pasar
                  </p>
                  <p className="mt-1 text-lg font-bold text-navy sm:text-xl">
                    {product.priceRange}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#3A455B]">
                    {product.priceUnitNote}
                  </p>
                  <p className="mt-2.5 border-t border-navy/10 pt-2.5 text-[11px] leading-relaxed text-[#3A455B]">
                    {MARKET_PRICE_DISCLAIMER}
                  </p>
                </div>
              </div>

              {/* Ringkasan & tabel spesifikasi */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-sm leading-relaxed text-[#3A455B] sm:text-base">
                    {product.summary}
                  </p>

                  <h3 className="mt-6 text-sm font-bold text-navy">
                    Spesifikasi & Cakupan Pengadaan
                  </h3>
                  <dl className="mt-3 divide-y divide-navy/10 border-y border-navy/10">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="text-xs font-semibold text-navy sm:col-span-4 sm:text-sm">
                          {spec.label}
                        </dt>
                        <dd className="text-xs leading-relaxed text-[#3A455B] sm:col-span-8 sm:text-sm">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <a
                    href={buildProductWhatsAppUrl(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mv-btn mv-btn-gold-on-light inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-gold bg-gold px-5 py-3 text-center text-sm font-semibold text-navy sm:w-auto sm:px-6"
                  >
                    Tanya &amp; Minta Penawaran via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mv-btn mv-btn-outline inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-navy/25 bg-white px-5 py-3 text-sm font-semibold text-navy sm:w-auto"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
