"use client";

import { motion, useReducedMotion } from "motion/react";

const CRATE_OFFSETS = [0, 0.33, 0.66];
const COIN_OFFSETS = [0, 0.5];

export function HeroIsometricDiorama() {
  const prefersReduced = useReducedMotion();
  const animateScene = !prefersReduced;

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none sm:max-w-[660px] lg:max-w-none">
      <div className="relative aspect-[16/13] w-full overflow-hidden lg:overflow-visible">
        <svg
          viewBox="38 30 602 460"
          width={640}
          height={490}
          role="img"
          aria-label="Ilustrasi isometrik 3D layanan pengadaan Esa Mandiri Cipta: bangunan klasik ESA dengan jalur pengadaan barang elektronik, keamanan, dan material"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="floorTileTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1D2B4A" />
              <stop offset="100%" stopColor="#131D35" />
            </linearGradient>
            <linearGradient id="goldWarm" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8D399" />
              <stop offset="100%" stopColor="#C8A14A" />
            </linearGradient>
            <linearGradient id="windowGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F4E3B2" />
              <stop offset="100%" stopColor="#C8A14A" />
            </linearGradient>
            <linearGradient id="conveyorSurface" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26375C" />
              <stop offset="100%" stopColor="#152039" />
            </linearGradient>
            {/* Masking agar koin muncul keluar dari dalam pintu depan, tidak menembus dinding kiri atau atap */}
            <clipPath id="doorEmergenceClip">
              <polygon points="448,295 700,150 700,540 448,540" />
            </clipPath>
          </defs>

          {/* Latar lantai ubin isometrik bernuansa navy dengan tepi memudar menyatu ke hero */}
          <g>
            {[
              { cx: 320, cy: 40, op: 0.45 },
              { cx: 425, cy: 100, op: 0.65 },
              { cx: 530, cy: 160, op: 0.5 },
              { cx: 635, cy: 220, op: 0.22 },
              { cx: 215, cy: 100, op: 0.72 },
              { cx: 320, cy: 160, op: 0.95 },
              { cx: 425, cy: 220, op: 0.95 },
              { cx: 530, cy: 280, op: 0.85 },
              { cx: 635, cy: 340, op: 0.32 },
              { cx: 110, cy: 160, op: 0.55 },
              { cx: 215, cy: 220, op: 0.95 },
              { cx: 320, cy: 280, op: 1 },
              { cx: 425, cy: 340, op: 1 },
              { cx: 530, cy: 400, op: 0.72 },
              { cx: 110, cy: 280, op: 0.48 },
              { cx: 215, cy: 340, op: 0.88 },
              { cx: 320, cy: 400, op: 0.78 },
              { cx: 425, cy: 460, op: 0.38 },
            ].map(({ cx, cy, op }, idx) => (
              <g key={idx} opacity={op}>
                <polygon
                  points={`${cx},${cy} ${cx + 96},${cy + 55} ${cx},${cy + 110} ${cx - 96},${cy + 55}`}
                  fill="url(#floorTileTop)"
                  stroke="#2B3D66"
                  strokeWidth="1.2"
                />
                <polygon
                  points={`${cx - 96},${cy + 55} ${cx},${cy + 110} ${cx},${cy + 122} ${cx - 96},${cy + 67}`}
                  fill="#0D1426"
                />
                <polygon
                  points={`${cx + 96},${cy + 55} ${cx},${cy + 110} ${cx},${cy + 122} ${cx + 96},${cy + 67}`}
                  fill="#080D1A"
                />
              </g>
            ))}
          </g>

          {/* Garis aksen emas diagonal tipis menyambung motif sampul */}
          <line
            x1="40"
            y1="140"
            x2="580"
            y2="452"
            stroke="#C8A14A"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <line
            x1="120"
            y1="60"
            x2="610"
            y2="343"
            stroke="#E8D399"
            strokeOpacity="0.16"
            strokeWidth="1"
          />

          {/* Jalur konveyor pengadaan di belakang bangunan */}
          <g>
            {/* Sisi bawah rel konveyor */}
            <polygon
              points="46,164 388,361 388,376 46,179"
              fill="#0B1120"
            />
            {/* Permukaan rel konveyor */}
            <polygon
              points="46,164 112,126 454,323 388,361"
              fill="url(#conveyorSurface)"
              stroke="#C8A14A"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            {/* Garis tepi emas konveyor */}
            <line
              x1="50"
              y1="162"
              x2="388"
              y2="357"
              stroke="#C8A14A"
              strokeOpacity="0.7"
              strokeWidth="2"
            />
            <line
              x1="112"
              y1="129"
              x2="450"
              y2="324"
              stroke="#E8D399"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            {/* Garis rol konveyor */}
            {[0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84].map((t, i) => {
              const x1 = 46 + (388 - 46) * t;
              const y1 = 164 + (361 - 164) * t;
              const x2 = 112 + (454 - 112) * t;
              const y2 = 126 + (323 - 126) * t;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#374C7A"
                  strokeWidth="1.2"
                />
              );
            })}
          </g>

          {/* Paket/kardus pengadaan bergerak di sepanjang konveyor */}
          {CRATE_OFFSETS.map((phase, idx) => (
            <motion.g
              key={idx}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={
                animateScene
                  ? {
                      x: [0, 198],
                      y: [0, 114],
                      opacity: [0, 1, 1, 0],
                    }
                  : {
                      x: idx * 72,
                      y: idx * 41.5,
                      opacity: 1,
                    }
              }
              transition={
                animateScene
                  ? {
                      duration: 6.6,
                      repeat: Infinity,
                      ease: "linear",
                      delay: -phase * 6.6,
                      times: [0, 0.14, 0.78, 1],
                    }
                  : { duration: 0.2 }
              }
            >
              {/* Bayangan kotak di atas sabuk konveyor */}
              <polygon
                points="118,176 156,154 192,175 154,197"
                fill="#070B14"
                opacity="0.45"
              />
              {/* Sisi kiri kotak */}
              <polygon
                points="118,136 154,157 154,193 118,172"
                fill="#C8A14A"
                stroke="#8F6E25"
                strokeWidth="1"
              />
              {/* Sisi kanan kotak */}
              <polygon
                points="154,157 190,136 190,172 154,193"
                fill="#9E7929"
                stroke="#7A5D1D"
                strokeWidth="1"
              />
              {/* Tutup atas kotak */}
              <polygon
                points="154,115 190,136 154,157 118,136"
                fill="#E8D399"
                stroke="#C8A14A"
                strokeWidth="1"
              />
              {/* Pita segel krem */}
              <polygon
                points="149,118 159,124 123,145 113,139"
                fill="#FAF7F0"
                opacity="0.85"
              />
              <polygon
                points="133,145 141,149 141,163 133,159"
                fill="#FAF7F0"
                opacity="0.8"
              />
            </motion.g>
          ))}

          {/* Bayangan bangunan utama di lantai */}
          <polygon
            points="270,350 412,268 552,350 408,434"
            fill="#050912"
            opacity="0.62"
          />

          {/* Alas trapesium/undakan emas bangunan (merujuk logo Esa) */}
          <g>
            <polygon
              points="266,348 398,424 398,438 266,362"
              fill="#9E7929"
            />
            <polygon
              points="398,424 532,346 532,360 398,438"
              fill="#7A5D1D"
            />
            <polygon
              points="398,270 532,346 398,424 266,348"
              fill="url(#goldWarm)"
            />
          </g>

          {/* Badan bangunan klasik (krem & navy) */}
          <g>
            {/* Dinding kiri (krem terang) */}
            <polygon
              points="286,214 398,278 398,408 286,344"
              fill="#FAF7F0"
            />
            {/* Dinding kanan (krem teduh) */}
            <polygon
              points="398,278 512,212 512,342 398,408"
              fill="#E7E0CF"
            />
            {/* Atap pelana / cornice bangunan */}
            <polygon
              points="398,148 516,214 398,282 282,216"
              fill="#FFFFFF"
            />
            {/* Atap segitiga emas khas logo Esa */}
            <polygon
              points="398,116 496,198 398,254"
              fill="#C8A14A"
            />
            <polygon
              points="398,116 300,198 398,254"
              fill="#E8D399"
            />
            <polygon
              points="300,198 398,254 398,266 300,210"
              fill="#9E7929"
            />
            <polygon
              points="398,254 496,198 496,210 398,266"
              fill="#7A5D1D"
            />

            {/* Jendela lengkung bercahaya emas di dinding kiri */}
            <path
              d="M322,272 C322,253 356,272 356,291 L356,346 L322,326 Z"
              fill="url(#windowGlow)"
              stroke="#0E1628"
              strokeWidth="2.5"
            />
            <line
              x1="339"
              y1="268"
              x2="339"
              y2="336"
              stroke="#0E1628"
              strokeWidth="1.8"
            />
            <line
              x1="322"
              y1="302"
              x2="356"
              y2="322"
              stroke="#0E1628"
              strokeWidth="1.8"
            />

            {/* Pilar klasik depan & pintu masuk di dinding kanan */}
            <polygon
              points="434,306 476,282 476,363 434,387"
              fill="#0E1628"
            />
            {/* Pilar kiri & kanan pintu */}
            <polygon
              points="420,272 431,266 431,389 420,395"
              fill="#FAF7F0"
              stroke="#C8A14A"
              strokeWidth="1"
            />
            <polygon
              points="479,238 490,232 490,355 479,361"
              fill="#FAF7F0"
              stroke="#C8A14A"
              strokeWidth="1"
            />

            {/* Kanopi bergaris navy-emas dengan plakat ESA */}
            <polygon
              points="414,274 504,222 528,242 438,294"
              fill="#0E1628"
              stroke="#C8A14A"
              strokeWidth="1.2"
            />
            {[0, 1, 2, 3].map((i) => {
              const dx = i * 21;
              const dy = -i * 12.1;
              return (
                <polygon
                  key={i}
                  points={`${423 + dx},${269 + dy} ${433 + dx},${263 + dy} ${457 + dx},${283 + dy} ${447 + dx},${289 + dy}`}
                  fill="#C8A14A"
                />
              );
            })}
            {/* Papan nama ESA di atas kanopi */}
            <polygon
              points="428,248 490,212 490,233 428,269"
              fill="#0E1628"
              stroke="#C8A14A"
              strokeWidth="1.5"
            />
            <g transform="translate(459, 240.5) skewY(-30.14)">
              <text
                x="0"
                y="0"
                dy="0.35em"
                textAnchor="middle"
                fontFamily="Poppins, Arial, sans-serif"
                fontSize="12.5"
                fontWeight="700"
                letterSpacing="2"
                fill="#E8D399"
              >
                ESA
              </text>
            </g>
          </g>

          {/* Koin ESA tegak berperspektif 3D: keluar pintu, jatuh dari anak tangga, memantul, lalu menggelinding */}
          <g clipPath="url(#doorEmergenceClip)">
            {(animateScene ? COIN_OFFSETS : [0]).map((phase, idx) => (
              <g key={idx}>
                {/* Bayangan koin tetap di bidang lantai sehingga jarak jatuh & pantulan terasa nyata */}
                <motion.ellipse
                  cx={460}
                  cy={386}
                  rx={21}
                  ry={10}
                  fill="#050912"
                  initial={{ x: 96, y: 55, opacity: 0.58, scale: 1 }}
                  animate={
                    animateScene
                      ? {
                          x: [0, 26, 52, 68, 84, 96, 175, 196, 204],
                          y: [0, 15, 30, 39, 48, 55, 101, 113, 118],
                          opacity: [0, 0.3, 0.68, 0.38, 0.65, 0.6, 0.5, 0, 0],
                          scale: [0.75, 0.85, 1.08, 0.86, 1.04, 1, 1, 0.85, 0.85],
                        }
                      : { x: 96, y: 55, opacity: 0.58, scale: 1 }
                  }
                  transition={
                    animateScene
                      ? {
                          duration: 4.4,
                          repeat: Infinity,
                          ease: "linear",
                          delay: -phase * 4.4,
                          times: [0, 0.14, 0.25, 0.31, 0.37, 0.42, 0.78, 0.9, 1],
                        }
                      : { duration: 0.2 }
                  }
                />

                {/* Riak tipis emas di lantai tepat saat koin pertama kali menyentuh ubin */}
                {animateScene && (
                  <motion.ellipse
                    cx={512}
                    cy={416}
                    rx={22}
                    ry={11}
                    fill="none"
                    stroke="#C8A14A"
                    strokeWidth="1.5"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center",
                    }}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{
                      scale: [0.4, 0.4, 0.5, 1.45, 1.6, 1.6],
                      opacity: [0, 0, 0.55, 0.15, 0, 0],
                    }}
                    transition={{
                      duration: 4.4,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: -phase * 4.4,
                      times: [0, 0.24, 0.26, 0.34, 0.38, 1],
                    }}
                  />
                )}

                {/* Translasi koin: meluncur dari pintu -> jatuh gravitasi -> pantul 2x -> gelinding */}
                <motion.g
                  initial={{ x: 96, y: 56, opacity: 1 }}
                  animate={
                    animateScene
                      ? {
                          x: [0, 26, 52, 68, 84, 96, 175, 196, 204],
                          y: [0, 10, 44, 32, 53, 56, 102, 114, 118],
                          opacity: [0, 1, 1, 1, 1, 1, 1, 0, 0],
                        }
                      : { x: 96, y: 56, opacity: 1 }
                  }
                  transition={
                    animateScene
                      ? {
                          duration: 4.4,
                          repeat: Infinity,
                          ease: [
                            "easeOut",
                            "easeIn",
                            "easeOut",
                            "easeIn",
                            "easeOut",
                            "linear",
                            "linear",
                            "linear",
                          ],
                          delay: -phase * 4.4,
                          times: [0, 0.14, 0.25, 0.31, 0.37, 0.42, 0.78, 0.9, 1],
                        }
                      : { duration: 0.2 }
                  }
                >
                  {/* Koin tegak miring 3/4 (-14deg) + squash-and-stretch di titik tumpu bawah saat jatuh */}
                  <g transform="translate(460, 340) rotate(-14) scale(0.76, 1)">
                    <motion.g
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: "center bottom",
                      }}
                      initial={{ scaleX: 1, scaleY: 1 }}
                      animate={
                        animateScene
                          ? {
                              scaleX: [1, 0.96, 1.1, 0.97, 1.05, 1, 1, 1, 1],
                              scaleY: [1, 1.04, 0.88, 1.03, 0.94, 1, 1, 1, 1],
                            }
                          : { scaleX: 1, scaleY: 1 }
                      }
                      transition={
                        animateScene
                          ? {
                              duration: 4.4,
                              repeat: Infinity,
                              ease: "easeOut",
                              delay: -phase * 4.4,
                              times: [0, 0.14, 0.25, 0.31, 0.37, 0.42, 0.78, 0.9, 1],
                            }
                          : { duration: 0.2 }
                      }
                    >
                      {/* Ketebalan sisi 3D koin di kanan atas */}
                      <circle cx="6.5" cy="-1" r="28" fill="#7A5D1D" />
                      <circle cx="4" cy="-0.5" r="28" fill="#9E7929" />
                      <circle cx="2" cy="0" r="28" fill="#B58E35" />

                      {/* Wajah koin berputar searah jarum jam (gelinding) */}
                      <motion.g
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "center",
                        }}
                        initial={{ rotate: 0 }}
                        animate={
                          animateScene
                            ? {
                                rotate: [0, 70, 210, 290, 370, 420, 740, 810, 810],
                              }
                            : { rotate: 0 }
                        }
                        transition={
                          animateScene
                            ? {
                                duration: 4.4,
                                repeat: Infinity,
                                ease: "linear",
                                delay: -phase * 4.4,
                                times: [0, 0.14, 0.25, 0.31, 0.37, 0.42, 0.78, 0.9, 1],
                              }
                            : { duration: 0.2 }
                        }
                      >
                        <circle
                          cx="0"
                          cy="0"
                          r="28"
                          fill="#C8A14A"
                          stroke="#E8D399"
                          strokeWidth="2.5"
                        />
                        {/* Gerigi tepi koin agar putaran gelinding terlihat jelas */}
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                          <line
                            key={deg}
                            x1="0"
                            y1="-26.5"
                            x2="0"
                            y2="-22"
                            stroke="#7A5D1D"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            transform={`rotate(${deg})`}
                          />
                        ))}
                        <circle
                          cx="0"
                          cy="0"
                          r="20"
                          fill="#0E1628"
                          stroke="#E8D399"
                          strokeWidth="1.2"
                        />
                        {/* Huruf E bergaya pilar di dalam koin */}
                        <rect x="-9" y="-11" width="4" height="22" fill="#FFFFFF" />
                        <rect x="-5" y="-11" width="15" height="4" fill="#FFFFFF" />
                        <rect x="-5" y="-2" width="11" height="4" fill="#C8A14A" />
                        <rect x="-5" y="7" width="15" height="4" fill="#FFFFFF" />
                      </motion.g>
                    </motion.g>
                  </g>
                </motion.g>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
