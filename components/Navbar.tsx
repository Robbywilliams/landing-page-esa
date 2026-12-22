"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { NavSplashOverlay } from "@/components/NavSplashOverlay";

const TOTAL_NAV_SLOTS = NAV_LINKS.length + 2;

const barVariants = {
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.38,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  hidden: {
    y: "-115%",
    opacity: 0,
    transition: {
      duration: 0.32,
      delay: 0.08,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

const getSlotVariants = (index: number) => ({
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      delay: 0.1 + index * 0.045,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  hidden: {
    opacity: 0,
    y: -6,
    transition: {
      duration: 0.2,
      delay: Math.max(0, (TOTAL_NAV_SLOTS - 1 - index) * 0.02),
      ease: [0.4, 0, 1, 1] as const,
    },
  },
});

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [splashVisible, setSplashVisible] = useState(false);
  const [splashLabel, setSplashLabel] = useState("");
  const lastScrollY = useRef(0);
  const scrollAccum = useRef(0);
  const splashTimers = useRef<number[]>([]);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return () => {
      splashTimers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      if (menuOpen || currentY <= 80) {
        scrollAccum.current = 0;
        setHidden(false);
        return;
      }

      if (
        (delta > 0 && scrollAccum.current < 0) ||
        (delta < 0 && scrollAccum.current > 0)
      ) {
        scrollAccum.current = 0;
      }
      scrollAccum.current += delta;

      if (scrollAccum.current > 14) {
        setHidden(true);
        scrollAccum.current = 0;
      } else if (scrollAccum.current < -14) {
        setHidden(false);
        scrollAccum.current = 0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const clearSplashTimers = () => {
    splashTimers.current.forEach((id) => window.clearTimeout(id));
    splashTimers.current = [];
  };

  const performNavigation = (href: string) => {
    const isHome = pathname === "/";

    if (href === "/" || href === "#top") {
      if (isHome) {
        window.scrollTo({ top: 0, behavior: "auto" });
        lastScrollY.current = 0;
      } else {
        router.push("/");
      }
      return;
    }

    if (href.startsWith("/#")) {
      const hash = href.slice(1);
      if (isHome) {
        const target = document.querySelector(hash);
        if (target) {
          const top = Math.max(
            0,
            target.getBoundingClientRect().top + window.scrollY - 80
          );
          window.scrollTo({ top, behavior: "auto" });
          lastScrollY.current = top;
        }
      } else {
        router.push(href);
      }
      return;
    }

    if (href === pathname) {
      window.scrollTo({ top: 0, behavior: "auto" });
      lastScrollY.current = 0;
      return;
    }

    router.push(href);
  };

  const triggerSplash = (label: string, href?: string) => {
    setMenuOpen(false);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      if (href) performNavigation(href);
      return;
    }

    clearSplashTimers();
    setSplashLabel(label);
    setSplashVisible(true);

    if (href) {
      const jumpId = window.setTimeout(() => {
        performNavigation(href);
      }, 230);
      splashTimers.current.push(jumpId);
    }

    const hideId = window.setTimeout(() => {
      setSplashVisible(false);
    }, 560);
    splashTimers.current.push(hideId);
  };

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    // Biarkan klik dengan modifier (Ctrl/Cmd/Shift) membuka tab baru secara normal
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    const displayLabel =
      href === "/produk" ? "Menuju Katalog Produk" : `Menuju ${label}`;
    triggerSplash(displayLabel, href);
  };

  const handleWhatsAppClick = () => {
    triggerSplash("Menghubungkan ke WhatsApp");
  };

  const animState = hidden ? "hidden" : "visible";

  return (
    <>
      <NavSplashOverlay visible={splashVisible} label={splashLabel} />

      {/* Backdrop sentuh di luar header agar tap di area luar menutup menu tanpa menggeser halaman */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-navy/45 backdrop-blur-[2px] md:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial="visible"
        animate={animState}
        variants={barVariants}
        onFocus={() => setHidden(false)}
        className="pointer-events-none sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8"
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-navy/15 bg-cream px-4 py-2.5 shadow-md sm:px-6 ${
            hidden ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <motion.div variants={getSlotVariants(0)}>
            <Link
              href="/"
              data-splash-nav="true"
              onClick={(e) => handleNavClick(e, "/", "Beranda")}
              aria-label={`${SITE_INFO.name} - Kembali ke beranda`}
              className="inline-flex min-h-[44px] items-center rounded-lg"
            >
              <img
                src="/logo-light.webp"
                alt="Logo Esa Mandiri Cipta"
                width={88}
                height={32}
                fetchPriority="high"
                className="h-7 w-auto sm:h-8"
              />
            </Link>
          </motion.div>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((item, idx) => {
              const isCurrentPage =
                item.href === "/produk" && pathname === "/produk";
              return (
                <motion.div key={item.href} variants={getSlotVariants(idx + 1)}>
                  <Link
                    href={item.href}
                    data-splash-nav="true"
                    aria-current={isCurrentPage ? "page" : undefined}
                    onClick={(e) => handleNavClick(e, item.href, item.label)}
                    className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm transition-colors ${
                      isCurrentPage
                        ? "bg-navy/10 font-semibold text-navy"
                        : "font-medium text-navy hover:bg-navy/5 hover:text-[#7D5D18]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <motion.div
            variants={getSlotVariants(NAV_LINKS.length + 1)}
            className="hidden items-center md:flex"
          >
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="mv-btn mv-btn-navy inline-flex min-h-[44px] items-center justify-center rounded-full border border-navy bg-navy px-5 text-sm font-semibold text-white"
            >
              Hubungi Kami
            </a>
          </motion.div>

          <motion.div variants={getSlotVariants(1)} className="md:hidden">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="mv-btn mv-btn-outline inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-xl border border-navy/20 bg-white px-3 text-sm font-semibold text-navy"
            >
              {menuOpen ? (
                <X className="h-5 w-5 text-navy" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 text-navy" aria-hidden="true" />
              )}
              <span>{menuOpen ? "Tutup" : "Menu"}</span>
            </button>
          </motion.div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav-panel"
              aria-label="Navigasi mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="pointer-events-auto absolute inset-x-3 top-full z-50 mt-2 mx-auto max-w-6xl rounded-2xl border border-navy/15 bg-cream px-4 pb-5 pt-3 shadow-2xl sm:inset-x-6 md:hidden"
            >
              <ul className="space-y-1">
                {NAV_LINKS.map((item, idx) => {
                  const isCurrentPage =
                    item.href === "/produk" && pathname === "/produk";
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.18, delay: idx * 0.04 }}
                    >
                      <Link
                        href={item.href}
                        data-splash-nav="true"
                        aria-current={isCurrentPage ? "page" : undefined}
                        onClick={(e) => handleNavClick(e, item.href, item.label)}
                        className={`flex min-h-[44px] items-center rounded-lg px-3 text-base transition-colors ${
                          isCurrentPage
                            ? "bg-navy/10 font-semibold text-navy"
                            : "font-medium text-navy hover:bg-navy/5"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t border-navy/15 pt-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="mv-btn mv-btn-navy flex min-h-[48px] w-full items-center justify-center rounded-full border border-navy bg-navy px-5 text-base font-semibold text-white"
                >
                  Hubungi Kami
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
