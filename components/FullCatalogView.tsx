"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Cpu,
  Eye,
  Filter,
  LayoutGrid,
  List,
  MessageCircle,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  CATALOG_CATEGORIES,
  getTotalProductCount,
  type CatalogCategory,
  type CatalogSubItem,
  type ProductDetail,
} from "@/lib/content";
import { buildProductWhatsAppUrl, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { SplashLink } from "@/components/SplashNavigation";

interface EnrichedProduct extends CatalogSubItem {
  categoryId: string;
  categoryShortLabel: string;
  categoryIconName: CatalogCategory["iconName"];
  minPrice: number;
}

type SortOption = "default" | "name-asc" | "price-asc" | "price-desc";
type PriceBand = "all" | "under-500k" | "500k-2m" | "above-2m";
type ViewMode = "grid" | "list";

interface DropdownOption<T extends string> {
  value: T;
  label: string;
  compactLabel?: string;
}

const SORT_OPTIONS: DropdownOption<SortOption>[] = [
  { value: "default", label: "Urutan Default", compactLabel: "Urutan" },
  { value: "name-asc", label: "Nama A - Z", compactLabel: "A - Z" },
  { value: "price-asc", label: "Harga Terendah", compactLabel: "Termurah" },
  { value: "price-desc", label: "Harga Tertinggi", compactLabel: "Termahal" },
];

const PRICE_OPTIONS: DropdownOption<PriceBand>[] = [
  { value: "all", label: "Semua Kisaran Harga" },
  { value: "under-500k", label: "Di bawah Rp 500.000" },
  { value: "500k-2m", label: "Rp 500.000 - Rp 2.000.000" },
  { value: "above-2m", label: "Di atas Rp 2.000.000" },
];

const USE_CASE_TOPICS = [
  {
    id: "kantor",
    label: "Kantor & Administrasi",
    keywords: [
      "kantor",
      "administrasi",
      "arsip",
      "kerja",
      "atk",
      "kertas",
      "printer",
      "scanner",
      "meja",
      "kursi",
      "furnitur",
      "lemari",
      "brankas",
    ],
  },
  {
    id: "sekolah",
    label: "Sekolah & Pembelajaran",
    keywords: [
      "sekolah",
      "belajar",
      "lembaga",
      "lab",
      "presentasi",
      "papan",
      "proyektor",
      "layar",
      "kelas",
    ],
  },
  {
    id: "keamanan",
    label: "Keamanan & Akses",
    keywords: [
      "keamanan",
      "cctv",
      "akses",
      "fingerprint",
      "pintu",
      "lock",
      "kamera",
      "intercom",
      "alarm",
      "sensor",
      "brankas",
    ],
  },
  {
    id: "bangunan",
    label: "Interior & Bangunan",
    keywords: [
      "bangunan",
      "upvc",
      "wallpaper",
      "plafon",
      "interior",
      "dinding",
      "kusen",
      "lantai",
      "vinyl",
      "spc",
      "partisi",
      "gypsum",
      "cat",
      "eksterior",
    ],
  },
  {
    id: "perangkat-it",
    label: "Perangkat IT & Elektronik",
    keywords: [
      "laptop",
      "komputer",
      "pc",
      "printer",
      "scanner",
      "proyektor",
      "jaringan",
      "router",
      "switch",
      "ups",
      "wifi",
      "it",
      "elektronik",
    ],
  },
] as const;

function parseMinPrice(priceRange: string): number {
  const match = priceRange.match(/Rp\s*([\d.]+)/i);
  if (!match) return 0;
  return Number(match[1].replace(/\./g, "")) || 0;
}

function CategoryIcon({
  name,
  className = "h-3.5 w-3.5 shrink-0",
}: {
  name: CatalogCategory["iconName"];
  className?: string;
}) {
  if (name === "cpu") return <Cpu className={className} aria-hidden="true" />;
  if (name === "shield") {
    return <ShieldCheck className={className} aria-hidden="true" />;
  }
  if (name === "building") {
    return <Building2 className={className} aria-hidden="true" />;
  }
  return <Briefcase className={className} aria-hidden="true" />;
}

function CatalogDropdown<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  placement = "down",
  align = "left",
  useCompactOnMobile = false,
  buttonClassName = "",
  reducedMotion,
}: {
  id: string;
  label: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (next: T) => void;
  placement?: "down" | "up";
  align?: "left" | "right";
  useCompactOnMobile?: boolean;
  buttonClassName?: string;
  reducedMotion: boolean | null;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption =
    options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (nextValue: T) => {
    onChange(nextValue);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex min-h-[44px] w-full items-center justify-between gap-1 rounded-xl border px-2.5 py-2 text-left text-xs font-medium text-navy shadow-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:gap-3 sm:px-3.5 sm:text-sm ${
          open
            ? "border-gold bg-white ring-2 ring-gold/25"
            : "border-navy/15 bg-white hover:border-gold/80"
        } ${buttonClassName}`}
      >
        {useCompactOnMobile && selectedOption.compactLabel ? (
          <>
            <span className="truncate sm:hidden">
              {selectedOption.compactLabel}
            </span>
            <span className="hidden truncate sm:inline">
              {selectedOption.label}
            </span>
          </>
        ) : (
          <span className="truncate">{selectedOption.label}</span>
        )}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#3A455B] transition-transform duration-200 ${
            open ? "rotate-180 text-navy" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-labelledby={id}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: placement === "up" ? 6 : -6, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: placement === "up" ? 6 : -6, scale: 0.98 }
            }
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute z-40 min-w-[200px] overflow-hidden rounded-2xl border border-navy/15 bg-white p-1.5 shadow-[0_18px_40px_rgba(14,22,40,0.16)] ${
              align === "right" ? "right-0 sm:left-0" : "left-0 right-0"
            } ${placement === "up" ? "bottom-full mb-1.5" : "top-full mt-1.5"}`}
          >
            {options.map((opt) => {
              const selected = opt.value === value;
              return (
                <li key={opt.value} role="none">
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => handleSelect(opt.value)}
                    className={`flex min-h-[38px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                      selected
                        ? "bg-navy font-semibold text-gold-light"
                        : "font-medium text-navy hover:bg-cream"
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {selected && (
                      <Check
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FullCatalogView() {
  const reducedMotion = useReducedMotion();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [priceBand, setPriceBand] = useState<PriceBand>("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductDetail | null>(
    null
  );
  const userPickedView = useRef(false);
  const mobileFilterBtnRef = useRef<HTMLButtonElement>(null);
  const mobileFilterCloseRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const [sidebarMaxHeight, setSidebarMaxHeight] =
    useState<string>("calc(100dvh - 10rem)");

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const syncViewportDefaults = () => {
      setIsMobileViewport(media.matches);
      if (!userPickedView.current) {
        setViewMode(media.matches ? "list" : "grid");
      }
    };

    syncViewportDefaults();
    media.addEventListener("change", syncViewportDefaults);
    return () => media.removeEventListener("change", syncViewportDefaults);
  }, []);

  useEffect(() => {
    if (!mobileFiltersOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      mobileFilterCloseRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileFiltersOpen(false);
        mobileFilterBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileFiltersOpen]);

  useEffect(() => {
    const updateSidebarHeight = () => {
      if (!sidebarRef.current) return;
      const top = Math.max(0, sidebarRef.current.getBoundingClientRect().top);
      setSidebarMaxHeight(`calc(100dvh - ${Math.round(top)}px)`);
    };

    updateSidebarHeight();
    window.addEventListener("scroll", updateSidebarHeight, { passive: true });
    window.addEventListener("resize", updateSidebarHeight, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateSidebarHeight);
      window.removeEventListener("resize", updateSidebarHeight);
    };
  }, []);

  const totalProducts = getTotalProductCount();

  const allProducts = useMemo<EnrichedProduct[]>(() => {
    return CATALOG_CATEGORIES.flatMap((cat) =>
      cat.items.map((item) => ({
        ...item,
        categoryId: cat.id,
        categoryShortLabel: cat.shortLabel,
        categoryIconName: cat.iconName,
        minPrice: parseMinPrice(item.priceRange),
      }))
    );
  }, []);

  const toggleTopic = (topicId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) +
    selectedTopics.length +
    (priceBand !== "all" ? 1 : 0);

  const hasAnyFilter = activeFilterCount > 0 || query.trim() !== "";

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedTopics([]);
    setPriceBand("all");
    setQuery("");
    setSortBy("default");
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = allProducts.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) {
        return false;
      }

      if (priceBand === "under-500k" && item.minPrice >= 500000) return false;
      if (
        priceBand === "500k-2m" &&
        (item.minPrice < 500000 || item.minPrice > 2000000)
      ) {
        return false;
      }
      if (priceBand === "above-2m" && item.minPrice <= 2000000) return false;

      const haystack = [
        item.name,
        item.summary,
        item.category,
        item.categoryShortLabel,
        ...item.details,
        ...item.highlights,
        ...item.specs.map((s) => `${s.label} ${s.value}`),
      ]
        .join(" ")
        .toLowerCase();

      if (selectedTopics.length > 0) {
        const matchesTopic = selectedTopics.some((topicId) => {
          const topic = USE_CASE_TOPICS.find((t) => t.id === topicId);
          if (!topic) return false;
          return topic.keywords.some((kw) => haystack.includes(kw));
        });
        if (!matchesTopic) return false;
      }

      if (normalizedQuery && !haystack.includes(normalizedQuery)) {
        return false;
      }

      return true;
    });

    if (sortBy === "name-asc") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name, "id"));
    }
    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.minPrice - b.minPrice);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.minPrice - a.minPrice);
    }
    return filtered;
  }, [allProducts, selectedCategory, selectedTopics, priceBand, query, sortBy]);

  const renderFilterHeader = () => (
    <div className="flex items-center justify-between border-b border-navy/10 pb-3">
      <div className="flex items-center gap-2 text-navy">
        <Filter className="h-4 w-4 text-gold" aria-hidden="true" />
        <h2 className="text-sm font-bold tracking-wide">Filter</h2>
      </div>
      {hasAnyFilter && (
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-semibold text-[#8A671A] underline underline-offset-4 hover:text-navy"
        >
          Reset
        </button>
      )}
    </div>
  );

  const renderFilterGroups = (idPrefix: "desktop" | "mobile") => (
    <div className="space-y-4">
      {/* Grup 1: Radio Kategori Utama */}
      <fieldset>
        <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3A455B]">
          Kategori Utama
        </legend>
        <div className="mt-2 space-y-0.5">
          <label className="flex min-h-[42px] cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm text-navy transition-colors hover:bg-cream lg:min-h-[36px]">
            <span className="flex items-center gap-2.5">
              <input
                type="radio"
                name={`catalog-category-${idPrefix}`}
                value="all"
                checked={selectedCategory === "all"}
                onChange={() => setSelectedCategory("all")}
                className="h-4 w-4 accent-navy"
              />
              <span
                className={
                  selectedCategory === "all" ? "font-semibold" : "font-normal"
                }
              >
                Semua Kategori
              </span>
            </span>
            <span className="text-xs text-[#3A455B]">{totalProducts}</span>
          </label>

          {CATALOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <label
                key={category.id}
                className="flex min-h-[42px] cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm text-navy transition-colors hover:bg-cream lg:min-h-[36px]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name={`catalog-category-${idPrefix}`}
                    value={category.id}
                    checked={active}
                    onChange={() => setSelectedCategory(category.id)}
                    className="h-4 w-4 accent-navy"
                  />
                  <span className={active ? "font-semibold" : "font-normal"}>
                    {category.shortLabel}
                  </span>
                </span>
                <span className="text-xs text-[#3A455B]">
                  {category.items.length}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Grup 2: Checkbox Kebutuhan / Topik Pengadaan */}
      <div className="border-t border-navy/10 pt-4">
        <fieldset>
          <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3A455B]">
            Kebutuhan Pengadaan
          </legend>
          <div className="mt-2 space-y-0.5">
            {USE_CASE_TOPICS.map((topic) => {
              const checked = selectedTopics.includes(topic.id);
              return (
                <label
                  key={topic.id}
                  className="flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1 text-sm text-navy transition-colors hover:bg-cream lg:min-h-[36px]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleTopic(topic.id)}
                    className="h-4 w-4 rounded accent-navy"
                  />
                  <span className={checked ? "font-semibold" : "font-normal"}>
                    {topic.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Grup 3: Custom Dropdown Kisaran Harga */}
      <div className="border-t border-navy/10 pt-4 pb-2">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#3A455B]">
          Kisaran Harga
        </span>
        <CatalogDropdown
          id={`catalog-price-band-${idPrefix}`}
          label="Pilih kisaran harga"
          value={priceBand}
          options={PRICE_OPTIONS}
          onChange={setPriceBand}
          placement="up"
          buttonClassName="bg-cream/55 lg:min-h-[40px]"
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Header strip Navy ringkas di atas katalog */}
      <section
        id="top"
        className="relative -mt-[78px] overflow-hidden bg-navy pb-4 pt-24 text-white sm:-mt-[84px] sm:pb-7 sm:pt-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-gold/20 bg-gold/[0.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-14 h-px w-[52vw] max-w-xl -rotate-12 bg-gradient-to-l from-gold via-gold/45 to-transparent"
        />

        <div className="relative w-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-2">
            <div>
              <nav aria-label="Breadcrumb" className="text-xs text-[#D6DCE5]">
                <ol className="flex items-center gap-2">
                  <li>
                    <SplashLink
                      href="/"
                      splashLabel="Menuju Beranda"
                      className="underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-light"
                    >
                      Beranda
                    </SplashLink>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li
                    aria-current="page"
                    className="font-semibold text-gold-light"
                  >
                    Katalog Produk
                  </li>
                </ol>
              </nav>
              <h1 className="mt-1.5 text-xl font-bold tracking-tight text-white sm:mt-2 sm:text-3xl">
                Katalog Produk Esa Mandiri Cipta
              </h1>
            </div>

            <p className="hidden max-w-md text-xs leading-relaxed text-[#D6DCE5] sm:block sm:text-right sm:text-sm">
              Klik produk mana saja untuk melihat detail spesifikasi &amp;
              estimasi harga pengadaan.
            </p>
          </div>
        </div>
      </section>

      {/* Area Katalog Split Full-Width: Sidebar Filter Dempet Kiri & Sticky Rapi + Konten Kanan */}
      <section className="min-h-[70vh] w-full bg-cream text-navy">
        <div className="flex w-full flex-col lg:flex-row">
          {/* Sidebar Filter Desktop: header Filter terkunci rapi di atas, isi filter di bawahnya bisa di-scroll tanpa celah */}
          <aside
            ref={sidebarRef}
            aria-label="Filter produk"
            className="hidden border-r border-navy/10 bg-white lg:block lg:w-[272px] lg:shrink-0"
          >
            <div
              style={{ maxHeight: sidebarMaxHeight }}
              className="sticky top-0 flex flex-col overflow-hidden"
            >
              <div className="shrink-0 bg-white px-5 pt-4">
                {renderFilterHeader()}
              </div>
              <div
                data-lenis-prevent
                className="min-h-0 flex-1 overflow-y-auto px-5 pb-10 pt-4 [scrollbar-width:thin]"
              >
                {renderFilterGroups("desktop")}
              </div>
            </div>
          </aside>

          {/* Konten Utama Kanan */}
          <div className="min-w-0 flex-1 px-3.5 pb-12 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pb-14 lg:pt-7">
            {/* Toolbar 1 baris ringkas di mobile ([Filter] [Cari] [Urutan] [Grid|List]) dan lega di desktop */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button
                ref={mobileFilterBtnRef}
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                aria-controls="mobile-catalog-filters"
                aria-label={mobileFiltersOpen ? "Tutup filter produk" : "Buka filter produk"}
                className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-navy/20 bg-white text-sm font-semibold text-navy shadow-sm transition-colors hover:border-navy sm:w-auto sm:px-3.5 lg:hidden"
              >
                <SlidersHorizontal
                  className="h-4 w-4 text-navy sm:text-gold"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Filter</span>
                {activeFilterCount > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-navy sm:static sm:h-5 sm:min-w-[20px] sm:bg-navy sm:px-1.5 sm:text-[11px] sm:text-gold-light">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div className="relative min-w-0 flex-1">
                <label htmlFor="catalog-search" className="sr-only">
                  Cari produk berdasarkan nama, kategori, atau spesifikasi
                </label>
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A455B] sm:left-3.5"
                  aria-hidden="true"
                />
                <input
                  id="catalog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isMobileViewport
                      ? "Cari..."
                      : "Cari nama produk atau spesifikasi..."
                  }
                  className={`h-11 w-full rounded-xl border border-navy/15 bg-white py-2 pl-8 text-base text-navy shadow-sm placeholder:text-[13px] placeholder:text-[#3A455B]/70 transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 sm:min-h-[46px] sm:pl-10 sm:text-sm sm:placeholder:text-sm ${
                    query ? "pr-8 sm:pr-10" : "pr-2.5 sm:pr-3.5"
                  }`}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Hapus kata kunci pencarian"
                    className="absolute right-1 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-navy hover:bg-cream sm:right-1.5 sm:h-9 sm:w-9"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="w-auto shrink-0 sm:w-[195px]">
                <CatalogDropdown
                  id="catalog-sort"
                  label="Urutkan produk"
                  value={sortBy}
                  options={SORT_OPTIONS}
                  onChange={setSortBy}
                  placement="down"
                  align="right"
                  useCompactOnMobile
                  buttonClassName="h-11 sm:min-h-[46px]"
                  reducedMotion={reducedMotion}
                />
              </div>

              <div
                role="group"
                aria-label="Mode tampilan katalog"
                className="inline-flex h-11 shrink-0 items-center rounded-xl border border-navy/15 bg-white p-1 shadow-sm sm:h-[46px]"
              >
                <button
                  type="button"
                  onClick={() => {
                    userPickedView.current = true;
                    setViewMode("grid");
                  }}
                  aria-pressed={viewMode === "grid"}
                  aria-label="Tampilan grid"
                  className={`inline-flex h-9 w-8 items-center justify-center rounded-lg transition-colors sm:w-9 ${
                    viewMode === "grid"
                      ? "bg-navy text-gold-light"
                      : "text-[#3A455B] hover:bg-cream hover:text-navy"
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    userPickedView.current = true;
                    setViewMode("list");
                  }}
                  aria-pressed={viewMode === "list"}
                  aria-label="Tampilan daftar"
                  className={`inline-flex h-9 w-8 items-center justify-center rounded-lg transition-colors sm:w-9 ${
                    viewMode === "list"
                      ? "bg-navy text-gold-light"
                      : "text-[#3A455B] hover:bg-cream hover:text-navy"
                  }`}
                >
                  <List className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Info Jumlah Hasil & Reset */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-3 text-xs text-[#3A455B]">
              <p>
                Menampilkan{" "}
                <span className="font-bold text-navy">
                  {filteredProducts.length > 0
                    ? `1-${filteredProducts.length}`
                    : "0"}
                </span>{" "}
                dari{" "}
                <span className="font-bold text-navy">{totalProducts}</span>{" "}
                produk
              </p>

              {hasAnyFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-[#8A671A]"
                >
                  Tampilkan semua produk
                </button>
              )}
            </div>

            {/* Daftar Produk: Empty State / Grid View / List View */}
            {filteredProducts.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-navy/15 bg-white p-8 text-center shadow-sm sm:p-12">
                <p className="text-lg font-bold text-navy">
                  Produk tidak ditemukan
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#3A455B]">
                  Coba ubah filter kategori, kisaran harga, atau kata kunci
                  pencarian Anda, atau hubungi kami langsung untuk kebutuhan
                  khusus.
                </p>
                <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mv-btn mv-btn-navy inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-navy bg-navy px-5 text-sm font-semibold text-white sm:w-auto"
                  >
                    Reset Filter
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      query.trim()
                        ? `Halo Esa Mandiri Cipta, saya sedang mencari kebutuhan pengadaan: ${query.trim()}.`
                        : "Halo Esa Mandiri Cipta, saya ingin berkonsultasi mengenai kebutuhan pengadaan."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mv-btn mv-btn-gold-on-light inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-gold bg-gold px-5 text-sm font-semibold text-navy sm:w-auto"
                  >
                    Tanyakan via WhatsApp
                  </a>
                </div>
              </div>
            ) : viewMode === "grid" ? (
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {filteredProducts.map((item) => (
                  <article
                    key={item.id}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/15 bg-white shadow-sm transition-all duration-200 focus-within:ring-2 focus-within:ring-gold hover:-translate-y-1 hover:border-gold/80 hover:shadow-[0_14px_32px_rgba(14,22,40,0.09)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-navy/10 bg-[#F5F2EB]">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        width={800}
                        height={600}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-8 top-3.5 w-28 rotate-45 bg-gold py-0.5 text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy shadow-sm"
                      >
                        ESA
                      </span>

                      <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-lg border border-navy/10 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy shadow-sm backdrop-blur-sm">
                        <CategoryIcon name={item.categoryIconName} />
                        <span>{item.categoryShortLabel}</span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h3 className="text-base font-bold leading-snug text-navy transition-colors group-hover:text-[#8A671A]">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(item)}
                            aria-label={`Lihat spesifikasi dan estimasi harga ${item.name}`}
                            className="text-left focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
                          >
                            {item.name}
                          </button>
                        </h3>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          <span className="inline-block rounded-md bg-navy/10 px-2 py-0.5 text-[11px] font-semibold text-navy">
                            {item.categoryShortLabel}
                          </span>
                          {item.highlights.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="inline-block max-w-full truncate rounded-md border border-navy/10 bg-cream px-2 py-0.5 text-[11px] font-medium text-[#3A455B]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#3A455B]">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-navy/10 pt-3">
                        <div className="min-w-0">
                          <span className="block truncate text-xs font-bold text-navy">
                            {item.priceRange}
                          </span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#3A455B] transition-colors group-hover:text-navy">
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Detail</span>
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-3.5">
                {filteredProducts.map((item) => (
                  <article
                    key={item.id}
                    className="group overflow-hidden rounded-2xl border border-navy/15 bg-white shadow-sm transition-all duration-200 hover:border-gold/80 hover:shadow-md"
                  >
                    {/* Layout List Ringkas ala Geoportal Mobile (< sm) */}
                    <div className="p-3.5 sm:hidden">
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          aria-label={`Lihat detail ${item.name}`}
                          className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-navy/10 bg-[#F5F2EB]"
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            width={800}
                            height={600}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={() => setSelectedProduct(item)}
                                className="block w-full truncate text-left text-sm font-bold text-navy"
                              >
                                {item.name}
                              </button>
                            </h3>

                            <div className="flex shrink-0 items-center gap-1">
                              <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold tracking-wider text-navy">
                                ESA
                              </span>
                              <span
                                title={item.category}
                                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-navy/10 text-navy"
                              >
                                <CategoryIcon
                                  name={item.categoryIconName}
                                  className="h-3 w-3"
                                />
                              </span>
                            </div>
                          </div>

                          <p className="mt-0.5 line-clamp-1 text-xs text-[#3A455B]">
                            {item.summary}
                          </p>

                          <div className="mt-2 flex flex-wrap gap-1">
                            <span className="inline-block rounded-md bg-navy/10 px-1.5 py-0.5 text-[10px] font-semibold text-navy">
                              {item.categoryShortLabel}
                            </span>
                            {item.highlights.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="inline-block max-w-[140px] truncate rounded-md border border-navy/10 bg-cream px-1.5 py-0.5 text-[10px] font-medium text-[#3A455B]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-navy/10 pt-2.5">
                        <p className="min-w-0 flex-1 truncate text-[11px] font-bold text-navy">
                          {item.priceRange}
                        </p>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <a
                            href={buildProductWhatsAppUrl(item.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Tanya ${item.name} via WhatsApp`}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-navy/15 bg-cream/70 px-2.5 text-[11px] font-semibold text-navy transition-colors active:bg-cream"
                          >
                            <MessageCircle
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Tanya</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(item)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-navy/15 bg-white px-2.5 text-[11px] font-semibold text-navy transition-colors active:bg-cream"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Detail</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Layout List Horizontal Lebar untuk Tablet & Desktop (>= sm) */}
                    <div className="hidden sm:flex sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        aria-label={`Lihat gambar besar dan spesifikasi ${item.name}`}
                        className="relative w-52 shrink-0 overflow-hidden bg-[#F5F2EB] md:w-60"
                      >
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={800}
                          height={600}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-8 top-3.5 w-28 rotate-45 bg-gold py-0.5 text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy shadow-sm"
                        >
                          ESA
                        </span>
                        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-lg border border-navy/10 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy shadow-sm">
                          <CategoryIcon name={item.categoryIconName} />
                          <span>{item.categoryShortLabel}</span>
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="text-lg font-bold text-navy">
                              <button
                                type="button"
                                onClick={() => setSelectedProduct(item)}
                                className="text-left transition-colors hover:text-[#8A671A]"
                              >
                                {item.name}
                              </button>
                            </h3>
                            <p className="text-sm font-bold text-navy">
                              {item.priceRange}
                            </p>
                          </div>

                          <div className="mt-2 flex flex-wrap gap-1.5">
                            <span className="inline-block rounded-md bg-navy/10 px-2 py-0.5 text-[11px] font-semibold text-navy">
                              {item.category}
                            </span>
                            {item.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="inline-block rounded-md border border-navy/10 bg-cream px-2 py-0.5 text-[11px] font-medium text-[#3A455B]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#3A455B]">
                            {item.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-navy/10 pt-3.5">
                          <span className="text-xs text-[#3A455B]">
                            {item.priceUnitNote}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(item)}
                              className="mv-btn mv-btn-outline inline-flex min-h-[44px] items-center justify-center rounded-xl border border-navy/25 bg-white px-3.5 py-2 text-xs font-semibold text-navy"
                            >
                              Lihat Spesifikasi
                            </button>
                            <a
                              href={buildProductWhatsAppUrl(item.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mv-btn mv-btn-navy inline-flex min-h-[44px] items-center justify-center rounded-xl border border-navy bg-navy px-4 py-2 text-xs font-semibold text-white"
                            >
                              Tanya Produk
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Drawer Slide-Over Filter dari Sisi Kiri untuk Mobile & Tablet (< lg) */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                setMobileFiltersOpen(false);
                mobileFilterBtnRef.current?.focus();
              }}
              className="fixed inset-0 z-[74] bg-navy/50 backdrop-blur-[2px] lg:hidden"
            />

            <motion.aside
              id="mobile-catalog-filters"
              role="dialog"
              aria-modal="true"
              aria-label="Filter produk"
              initial={reducedMotion ? { opacity: 0 } : { x: "-100%" }}
              animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { x: "-100%" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-[75] flex w-[82vw] max-w-[304px] flex-col border-r border-navy/10 bg-white text-navy shadow-2xl lg:hidden"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-navy/10 bg-white px-5 py-3.5">
                <div className="flex items-center gap-2 text-navy">
                  <Filter className="h-4 w-4 text-gold" aria-hidden="true" />
                  <h2 className="text-sm font-bold tracking-wide">Filter</h2>
                </div>

                <div className="flex items-center gap-2">
                  {hasAnyFilter && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="min-h-[36px] px-1.5 text-xs font-semibold text-[#8A671A] underline underline-offset-4 hover:text-navy"
                    >
                      Reset
                    </button>
                  )}
                  <button
                    ref={mobileFilterCloseRef}
                    type="button"
                    onClick={() => {
                      setMobileFiltersOpen(false);
                      mobileFilterBtnRef.current?.focus();
                    }}
                    aria-label="Tutup panel filter"
                    className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#3A455B] transition-colors hover:bg-cream hover:text-navy"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                data-lenis-prevent
                className="min-h-0 flex-1 overflow-y-auto px-5 pb-10 pt-4 [scrollbar-width:thin]"
              >
                {renderFilterGroups("mobile")}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
