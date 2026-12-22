"use client";

import { AnimatePresence, motion } from "motion/react";

interface NavSplashOverlayProps {
  visible: boolean;
  label: string;
}

export function NavSplashOverlay({ visible, label }: NavSplashOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-navy"
        >
          {/* Garis aksen emas tipis di tepi atas dan bawah layar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center" }}
            className="absolute inset-x-0 top-0 h-1 bg-gold"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "right center" }}
            className="absolute inset-x-0 bottom-0 h-1 bg-gold"
          />

          {/* Garis diagonal tipis latar mengikuti identitas sampul */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36, ease: "easeOut" }}
            className="absolute h-px w-[120vw] -rotate-12 bg-gradient-to-r from-transparent via-gold to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative flex flex-col items-center px-6 text-center"
          >
            {/* Unsur logo Esa Mandiri Cipta yang dirakit bertahap: atap segitiga, pilar E, alas trapesium */}
            <div className="flex items-center gap-4 sm:gap-5">
              <svg
                viewBox="0 0 96 100"
                width={68}
                height={70}
                className="h-14 w-auto sm:h-16"
              >
                {/* Atap segitiga emas */}
                <motion.polygon
                  points="48,6 92,29 4,29"
                  fill="#C8A14A"
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                />

                {/* Badan bangunan huruf E berpilar */}
                <motion.g
                  initial={{ scaleY: 0.7, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.22, delay: 0.05, ease: "easeOut" }}
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                >
                  <polygon
                    points="11,33 27,33 27,78 18,78 18,42"
                    fill="#FFFFFF"
                  />
                  <polygon points="31,33 84,33 78,43 31,43" fill="#FFFFFF" />
                  <polygon points="27,50 75,50 75,60 27,60" fill="#FFFFFF" />
                  <polygon points="31,68 78,68 78,78 31,78" fill="#FFFFFF" />
                </motion.g>

                {/* Alas trapesium emas */}
                <motion.polygon
                  points="10,84 86,84 93,94 3,94"
                  fill="#C8A14A"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.22, delay: 0.08, ease: "easeOut" }}
                />
              </svg>

              <motion.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22, delay: 0.06, ease: "easeOut" }}
                className="text-left"
              >
                <p className="text-3xl font-bold leading-none tracking-[0.08em] text-white sm:text-4xl">
                  ESA
                </p>
                <p className="mt-1.5 text-xs font-semibold tracking-[0.22em] text-gold sm:text-sm">
                  MANDIRI CIPTA
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.26, delay: 0.1 }}
              className="mt-5 h-px w-40 bg-gold/60"
            />

            {label && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.12 }}
                className="mt-3 text-sm font-medium tracking-wide text-gold-light"
              >
                {label}
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
