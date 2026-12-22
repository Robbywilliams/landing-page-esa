"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { CTA_BANNER_CONTENT } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function CtaBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const fillGradRef = useRef<SVGRadialGradientElement>(null);
  const strokeGradRef = useRef<SVGRadialGradientElement>(null);

  const reducedMotion = useReducedMotion();
  const [isWordmarkHovered, setIsWordmarkHovered] = useState(false);

  // Koordinat target & posisi terinterpolasi dalam ruang viewBox (1280 x 220)
  const targetPos = useRef({ x: 640, y: 110 });
  const currentPos = useRef({ x: 640, y: 110 });
  const rafIdRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], [32, -8]);

  const applyGradientCoords = useCallback((x: number, y: number) => {
    const cx = x.toFixed(1);
    const cy = y.toFixed(1);
    fillGradRef.current?.setAttribute("cx", cx);
    fillGradRef.current?.setAttribute("cy", cy);
    strokeGradRef.current?.setAttribute("cx", cx);
    strokeGradRef.current?.setAttribute("cy", cy);
  }, []);

  const stepSpotlight = useCallback(() => {
    const dx = targetPos.current.x - currentPos.current.x;
    const dy = targetPos.current.y - currentPos.current.y;

    currentPos.current.x += dx * 0.24;
    currentPos.current.y += dy * 0.24;
    applyGradientCoords(currentPos.current.x, currentPos.current.y);

    if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
      rafIdRef.current = window.requestAnimationFrame(stepSpotlight);
    } else {
      currentPos.current.x = targetPos.current.x;
      currentPos.current.y = targetPos.current.y;
      applyGradientCoords(currentPos.current.x, currentPos.current.y);
      rafIdRef.current = null;
    }
  }, [applyGradientCoords]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const updatePointerInSvg = (
    event: React.PointerEvent<SVGSVGElement>,
    snapImmediately: boolean
  ) => {
    if (reducedMotion || event.pointerType !== "mouse" || !svgRef.current) {
      return;
    }

    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const svgX = ((event.clientX - rect.left) / rect.width) * 1280;
    const svgY = ((event.clientY - rect.top) / rect.height) * 220;

    targetPos.current.x = svgX;
    targetPos.current.y = svgY;

    if (snapImmediately) {
      currentPos.current.x = svgX;
      currentPos.current.y = svgY;
      applyGradientCoords(svgX, svgY);
      return;
    }

    if (rafIdRef.current === null) {
      rafIdRef.current = window.requestAnimationFrame(stepSpotlight);
    }
  };

  const handleWordmarkEnter = (event: React.PointerEvent<SVGSVGElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    updatePointerInSvg(event, true);
    setIsWordmarkHovered(true);
  };

  const handleWordmarkMove = (event: React.PointerEvent<SVGSVGElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    if (!isWordmarkHovered) setIsWordmarkHovered(true);
    updatePointerInSvg(event, false);
  };

  const handleWordmarkLeave = () => {
    setIsWordmarkHovered(false);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cta-banner-heading"
      className="relative overflow-hidden border-t border-white/10 bg-navy pt-14 text-white sm:pt-24 lg:pt-32"
    >
      {/* Pencahayaan radial atmosferik halus di latar atas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_18%,rgba(200,161,74,0.09),transparent_70%)]"
      />

      {/* Konten terpusat bergaya minimalis Resend */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            id="cta-banner-heading"
            className="text-[1.85rem] font-bold leading-[1.12] tracking-tight sm:text-5xl sm:leading-[1.08] lg:text-[4rem]"
          >
            <span className="block text-cream">{CTA_BANNER_CONTENT.title}</span>
            <span className="mt-1.5 block text-gold-light">
              Satu mitra pengadaan Anda.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[46ch] text-[15px] font-light leading-relaxed text-[#D6DCE5] sm:mt-5 sm:text-lg">
            {CTA_BANNER_CONTENT.description}
          </p>

          <div className="mt-7 flex justify-center sm:mt-9">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mv-btn mv-btn-outline-dark inline-flex min-h-[48px] w-full max-w-xs items-center justify-center rounded-full border border-white/25 bg-navy-surface px-7 py-3 text-sm font-semibold text-white sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
            >
              {CTA_BANNER_CONTENT.buttonLabel}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Wordmark raksasa di tepi bawah dengan efek sorotan tepi huruf mengikuti kursor khas Resend */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: wordmarkY }}
        className="relative z-10 mx-auto mt-8 w-full max-w-[1440px] select-none overflow-hidden px-2 sm:mt-16 lg:mt-20"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 1280 220"
          width={1280}
          height={220}
          onPointerEnter={handleWordmarkEnter}
          onPointerMove={handleWordmarkMove}
          onPointerLeave={handleWordmarkLeave}
          className="block h-auto w-full cursor-default"
        >
          <defs>
            {/* Siluet dasar gelap matte yang menyatu halus di tepi bawah */}
            <linearGradient
              id="esa-wordmark-base-fill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#1A2744" stopOpacity="0.92" />
              <stop offset="68%" stopColor="#131E36" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0E1628" stopOpacity="0.08" />
            </linearGradient>

            <linearGradient
              id="esa-wordmark-base-stroke"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.01" />
            </linearGradient>

            {/* Kilau isi huruf mengikuti kursor */}
            <radialGradient
              ref={fillGradRef}
              id="esa-wordmark-cursor-fill"
              gradientUnits="userSpaceOnUse"
              cx="640"
              cy="110"
              r="210"
            >
              <stop offset="0%" stopColor="#FAF7F0" stopOpacity="0.24" />
              <stop offset="40%" stopColor="#E8D399" stopOpacity="0.12" />
              <stop offset="78%" stopColor="#C8A14A" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#C8A14A" stopOpacity="0" />
            </radialGradient>

            {/* Garis tepi terang tajam mengikuti kursor (rim-light khas Resend) */}
            <radialGradient
              ref={strokeGradRef}
              id="esa-wordmark-cursor-stroke"
              gradientUnits="userSpaceOnUse"
              cx="640"
              cy="110"
              r="185"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="32%" stopColor="#FAF7F0" stopOpacity="0.95" />
              <stop offset="62%" stopColor="#E8D399" stopOpacity="0.55" />
              <stop offset="85%" stopColor="#C8A14A" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#C8A14A" stopOpacity="0" />
            </radialGradient>

            {/* Pendar halus terbatas pada tepi huruf yang tersorot */}
            <filter
              id="esa-wordmark-bloom"
              x="-10%"
              y="-20%"
              width="120%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
          </defs>

          {/* Lapisan 1: Siluet huruf dasar saat diam */}
          <text
            x="640"
            y="200"
            textAnchor="middle"
            fontSize="202"
            fontWeight="800"
            letterSpacing="-6"
            fill="url(#esa-wordmark-base-fill)"
            stroke="url(#esa-wordmark-base-stroke)"
            strokeWidth="1.2"
          >
            Esa Mandiri
          </text>

          {/* Lapisan 2: Sorotan permukaan dalam huruf mengikuti kursor */}
          <text
            x="640"
            y="200"
            textAnchor="middle"
            fontSize="202"
            fontWeight="800"
            letterSpacing="-6"
            fill="url(#esa-wordmark-cursor-fill)"
            style={{
              opacity: isWordmarkHovered ? 1 : 0,
              transition: "opacity 280ms ease-out",
            }}
          >
            Esa Mandiri
          </text>

          {/* Lapisan 3: Pendar cahaya lembut di garis tepi huruf */}
          <text
            x="640"
            y="200"
            textAnchor="middle"
            fontSize="202"
            fontWeight="800"
            letterSpacing="-6"
            fill="none"
            stroke="url(#esa-wordmark-cursor-stroke)"
            strokeWidth="3.8"
            filter="url(#esa-wordmark-bloom)"
            style={{
              opacity: isWordmarkHovered ? 0.65 : 0,
              transition: "opacity 280ms ease-out",
            }}
          >
            Esa Mandiri
          </text>

          {/* Lapisan 4: Garis tepi tajam terang yang menyala saat dilewati kursor */}
          <text
            x="640"
            y="200"
            textAnchor="middle"
            fontSize="202"
            fontWeight="800"
            letterSpacing="-6"
            fill="none"
            stroke="url(#esa-wordmark-cursor-stroke)"
            strokeWidth="1.9"
            style={{
              opacity: isWordmarkHovered ? 1 : 0,
              transition: "opacity 220ms ease-out",
            }}
          >
            Esa Mandiri
          </text>
        </svg>
      </motion.div>
    </section>
  );
}
