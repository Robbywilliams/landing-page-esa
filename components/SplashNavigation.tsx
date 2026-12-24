"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NavSplashOverlay } from "@/components/NavSplashOverlay";

interface SplashContextValue {
  triggerSplash: (label: string, href?: string) => void;
}

const SplashContext = createContext<SplashContextValue | null>(null);

export function SplashProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [splashVisible, setSplashVisible] = useState(false);
  const [splashLabel, setSplashLabel] = useState("");
  const splashTimers = useRef<number[]>([]);

  const clearSplashTimers = useCallback(() => {
    splashTimers.current.forEach((id) => window.clearTimeout(id));
    splashTimers.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearSplashTimers();
    };
  }, [clearSplashTimers]);

  // Saat rute berubah tanpa hash, pastikan posisi scroll mulai dari atas di balik splash
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  const performNavigation = useCallback(
    (href: string) => {
      const isHome = pathname === "/";

      if (href === "/" || href === "#top") {
        if (isHome) {
          window.scrollTo({ top: 0, behavior: "auto" });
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
          }
        } else {
          router.push(href);
        }
        return;
      }

      if (href === pathname) {
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      router.push(href);
    },
    [pathname, router]
  );

  const triggerSplash = useCallback(
    (label: string, href?: string) => {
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
    },
    [clearSplashTimers, performNavigation]
  );

  return (
    <SplashContext.Provider value={{ triggerSplash }}>
      <NavSplashOverlay visible={splashVisible} label={splashLabel} />
      {children}
    </SplashContext.Provider>
  );
}

export function useSplashNavigation(): SplashContextValue {
  const ctx = useContext(SplashContext);
  if (!ctx) {
    return {
      triggerSplash: () => {},
    };
  }
  return ctx;
}

type SplashLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  splashLabel: string;
};

export function SplashLink({
  href,
  splashLabel,
  onClick,
  ...rest
}: SplashLinkProps) {
  const { triggerSplash } = useSplashNavigation();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    triggerSplash(splashLabel, href);
  };

  return (
    <Link
      href={href}
      data-splash-nav="true"
      onClick={handleClick}
      {...rest}
    />
  );
}
