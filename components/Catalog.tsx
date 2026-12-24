"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { SplashLink } from "@/components/SplashNavigation";
import {
  MARKET_PRICE_DISCLAIMER,
  getCuratedHomeProducts,
  type ProductDetail,
} from "@/lib/content";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { ProductDetailModal } from "@/components/ProductDetailModal";

export function Catalog() {
  const [selectedProduct, setSelectedProduct] = useState<ProductDetail | null>(
    null
  );

  const curatedProducts = getCuratedHomeProducts();

  return (
    <section
      id="produk"
      className="border-t border-navy/15 bg-cream py-12 text-navy sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-navy/15 pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-gold" />
              <p className="text-sm font-semibold text-[#3A455B]">
                Pilihan Produk per Kategori
              </p>
            </div>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-navy sm:text-3xl lg:text-[2.25rem]">
              Produk dari empat kategori utama.
            </h2>
          </div>

          <SplashLink
            href="/produk"
            splashLabel="Menuju Katalog Produk"
            className="mv-btn mv-btn-navy inline-flex min-h-[46px] w-full shrink-0 items-center justify-center rounded-full border border-navy bg-navy px-6 py-2.5 text-sm font-semibold text-white sm:w-auto"
          >
            Lihat Semua Produk
          </SplashLink>
        </div>

        {/* Grid 2x2 simetris untuk 4 produk perwakilan dari 4 kategori utama */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {curatedProducts.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-navy/15 bg-white shadow-sm transition-colors hover:border-navy/40"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  aria-label={`Lihat gambar besar, spesifikasi, dan estimasi harga ${item.name}`}
                  className="relative block w-full overflow-hidden border-b border-navy/10 bg-[#F5F2EB] text-left"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy/90 text-gold-light shadow-sm transition-transform duration-200 group-hover:scale-105"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </button>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-semibold text-[#3A455B]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-navy sm:text-2xl">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3A455B]">
                    {item.summary}
                  </p>

                  <div className="mt-4 border-t border-navy/10 pt-3.5">
                    <p className="text-xs text-[#3A455B]">
                      Estimasi harga pasar
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-navy">
                      {item.priceRange}
                    </p>
                    <p className="text-xs text-[#3A455B]">
                      {item.priceUnitNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 border-t border-navy/10 bg-cream/60 px-4 py-3.5 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-4">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  className="mv-btn mv-btn-outline inline-flex min-h-[44px] items-center justify-center rounded-xl border border-navy/25 bg-white px-3 py-2 text-xs font-semibold text-navy sm:px-4 sm:text-sm"
                >
                  Lihat Spesifikasi
                </button>
                <a
                  href={buildProductWhatsAppUrl(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mv-btn mv-btn-navy inline-flex min-h-[44px] items-center justify-center rounded-xl border border-navy bg-navy px-3 py-2 text-xs font-semibold text-white sm:px-5 sm:text-sm"
                >
                  Tanya Produk
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-[#3A455B]">
          Catatan: {MARKET_PRICE_DISCLAIMER}
        </p>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
