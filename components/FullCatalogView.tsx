"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Cpu,
  Search,
  ShieldCheck,
  X,
  ZoomIn,
} from "lucide-react";
import {
  CATALOG_CATEGORIES,
  MARKET_PRICE_DISCLAIMER,
  getTotalProductCount,
  type CatalogCategory,
  type ProductDetail,
} from "@/lib/content";
import { buildProductWhatsAppUrl, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ProductDetailModal } from "@/components/ProductDetailModal";

function CategoryIcon({ name }: { name: CatalogCategory["iconName"] }) {
  const cls = "h-4 w-4 shrink-0";
  if (name === "cpu") return <Cpu className={cls} aria-hidden="true" />;
  if (name === "shield") return <ShieldCheck className={cls} aria-hidden="true" />;
  if (name === "building") return <Building2 className={cls} aria-hidden="true" />;
  return <Briefcase className={cls} aria-hidden="true" />;
}

export function FullCatalogView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductDetail | null>(
    null
  );

  const totalProducts = getTotalProductCount();

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return CATALOG_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || cat.id === selectedCategory
    )
      .map((cat) => {
        if (!normalizedQuery) return cat;
        const matchedItems = cat.items.filter((item) => {
          const haystack = [
            item.name,
            item.summary,
            cat.label,
            ...item.details,
            ...item.specs.map((s) => `${s.label} ${s.value}`),
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return { ...cat, items: matchedItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, query]);

  const visibleCount = filteredCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  const resetFilters = () => {
    setSelectedCategory("all");
    setQuery("");
  };

  return (
    <>
      {/* Header halaman katalog bernuansa navy */}
      <section
        id="top"
        className="relative -mt-[78px] overflow-hidden bg-navy pb-12 pt-28 text-white sm:-mt-[84px] sm:pb-14 sm:pt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold/20 bg-gold/[0.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-16 h-px w-[58vw] max-w-xl -rotate-12 bg-gradient-to-l from-gold via-gold/50 to-transparent"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#D6DCE5]">
            <ol className="flex items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-light"
                >
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-gold-light">
                Katalog Produk
              </li>
            </ol>
          </nav>

          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.5rem]">
                Katalog Lengkap Produk Pengadaan
              </h1>
              <p className="mt-3 max-w-[62ch] text-base font-light leading-relaxed text-[#D6DCE5]">
                Seluruh {totalProducts} lini barang dan kebutuhan operasional
                dari {CATALOG_CATEGORIES.length} kategori utama Esa Mandiri
                Cipta. Klik foto produk mana saja untuk melihat spesifikasi
                lengkap dan estimasi harga pasar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={buildWhatsAppUrl(
                  "Halo Esa Mandiri Cipta, saya ingin meminta penawaran dari katalog produk."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mv-btn mv-btn-gold-on-dark inline-flex min-h-[46px] items-center justify-center rounded-full border border-gold bg-gold px-6 py-2.5 text-sm font-semibold text-navy"
              >
                Minta Penawaran
              </a>
              <Link
                href="/"
                className="mv-btn mv-btn-outline-dark inline-flex min-h-[46px] items-center justify-center rounded-full border border-gold/50 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Kontrol filter kategori + pencarian + daftar seluruh produk */}
      <section className="bg-cream py-12 text-navy sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-navy/15 bg-white p-4 shadow-sm sm:p-5">
            <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
              {/* Filter kategori */}
              <div
                role="group"
                aria-label="Filter kategori produk"
                className="flex flex-wrap gap-2 lg:col-span-8"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  aria-pressed={selectedCategory === "all"}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedCategory === "all"
                      ? "border-navy bg-navy text-white"
                      : "border-navy/15 bg-cream text-navy hover:border-navy/40"
                  }`}
                >
                  <span>Semua Kategori</span>
                  <span
                    className={
                      selectedCategory === "all"
                        ? "text-gold-light"
                        : "text-[#3A455B]"
                    }
                  >
                    ({totalProducts})
                  </span>
                </button>

                {CATALOG_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedCategory(category.id)}
                      aria-pressed={isActive}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "border-navy bg-navy text-white"
                          : "border-navy/15 bg-cream text-navy hover:border-navy/40"
                      }`}
                    >
                      <span className={isActive ? "text-gold" : "text-navy"}>
                        <CategoryIcon name={category.iconName} />
                      </span>
                      <span>{category.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Kotak pencarian produk */}
              <div className="relative lg:col-span-4">
                <label htmlFor="catalog-search" className="sr-only">
                  Cari produk berdasarkan nama atau spesifikasi
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A455B]"
                  aria-hidden="true"
                />
                <input
                  id="catalog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari produk (CCTV, uPVC, Laptop, ATK)..."
                  className="min-h-[44px] w-full rounded-xl border border-navy/20 bg-cream/60 py-2 pl-10 pr-10 text-base text-navy placeholder:text-[#3A455B]/75 focus:border-navy focus:bg-white sm:text-sm"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Hapus kata kunci pencarian"
                    className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-navy hover:bg-navy/10"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 pt-3 text-xs text-[#3A455B]">
              <p>
                Menampilkan{" "}
                <span className="font-semibold text-navy">{visibleCount}</span>{" "}
                dari {totalProducts} produk
              </p>
              {(selectedCategory !== "all" || query.trim() !== "") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold text-navy underline underline-offset-4 hover:text-[#3A455B]"
                >
                  Tampilkan semua kategori
                </button>
              )}
            </div>
          </div>

          {/* Empty state saat pencarian tidak menemukan hasil (R-27) */}
          {filteredCategories.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-navy/15 bg-white p-8 text-center sm:p-12">
              <p className="text-lg font-bold text-navy">
                Produk tidak ditemukan untuk &ldquo;{query.trim()}&rdquo;
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#3A455B]">
                Coba gunakan kata kunci lain, tampilkan seluruh kategori, atau
                hubungi kami langsung jika kebutuhan pengadaan Anda bersifat
                khusus.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-surface"
                >
                  Reset Pencarian
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Halo Esa Mandiri Cipta, saya sedang mencari kebutuhan pengadaan: ${query.trim()}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gold px-5 text-sm font-semibold text-navy transition-colors hover:bg-gold-light"
                >
                  Tanyakan via WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-10 space-y-14">
              {filteredCategories.map((category) => (
                <section
                  key={category.id}
                  id={category.id}
                  aria-labelledby={`heading-${category.id}`}
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-navy/15 pb-5 sm:flex-row sm:items-end">
                    <div>
                      <div className="flex items-center gap-2.5 text-sm font-semibold text-[#3A455B]">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-gold">
                          <CategoryIcon name={category.iconName} />
                        </span>
                        <span>{category.items.length} lini produk</span>
                      </div>
                      <h2
                        id={`heading-${category.id}`}
                        className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
                      >
                        {category.label}
                      </h2>
                      <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-[#3A455B] sm:text-base">
                        {category.summary}
                      </p>
                    </div>

                    <a
                      href={buildProductWhatsAppUrl(category.label)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-navy/25 bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white sm:text-sm"
                    >
                      Konsultasi {category.shortLabel}
                    </a>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {category.items.map((item) => (
                      <article
                        key={item.id}
                        className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-navy/15 bg-white transition-colors hover:border-navy/40"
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
                              className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-navy/95 px-2.5 py-1 text-xs font-semibold text-white">
                              <ZoomIn
                                className="h-3.5 w-3.5 text-gold-light"
                                aria-hidden="true"
                              />
                              <span>Detail</span>
                            </span>
                          </button>

                          <div className="p-5">
                            <h3 className="text-lg font-bold text-navy sm:text-xl">
                              {item.name}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#3A455B]">
                              {item.summary}
                            </p>

                            <div className="mt-4 border-t border-navy/10 pt-3">
                              <p className="text-xs text-[#3A455B]">
                                Estimasi harga pasar
                              </p>
                              <p className="mt-0.5 text-base font-bold text-navy">
                                {item.priceRange}
                              </p>
                              <p className="text-xs text-[#3A455B]">
                                {item.priceUnitNote}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 border-t border-navy/10 bg-cream/50 px-4 py-3.5 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:px-5">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(item)}
                            className="mv-btn mv-btn-outline inline-flex min-h-[44px] items-center justify-center rounded-lg border border-navy/25 bg-white px-2.5 py-2 text-xs font-semibold text-navy sm:px-3.5"
                          >
                            Lihat Spesifikasi
                          </button>
                          <a
                            href={buildProductWhatsAppUrl(item.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mv-btn mv-btn-navy inline-flex min-h-[44px] items-center justify-center rounded-lg border border-navy bg-navy px-2.5 py-2 text-xs font-semibold text-white sm:px-4"
                          >
                            Tanya Produk
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          <p className="mt-10 border-t border-navy/15 pt-5 text-xs leading-relaxed text-[#3A455B]">
            Catatan: {MARKET_PRICE_DISCLAIMER}
          </p>

          {/* Ajakan konsultasi kebutuhan khusus */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-gold/30 bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Butuh spesifikasi khusus atau daftar RAB pengadaan?
              </h2>
              <p className="mt-1.5 max-w-[58ch] text-sm font-light text-[#D6DCE5]">
                Kirimkan daftar kebutuhan barang dan perkiraan jumlah Anda. Tim
                kami siap membantu menyusun penawaran yang sesuai anggaran.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Halo Esa Mandiri Cipta, saya ingin berkonsultasi mengenai daftar kebutuhan pengadaan."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mv-btn mv-btn-gold-on-dark inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full border border-gold bg-gold px-7 py-3 text-sm font-semibold text-navy"
            >
              Chat WhatsApp Sekarang
            </a>
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
