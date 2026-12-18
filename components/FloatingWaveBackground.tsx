"use client";

import React from "react";

export function FloatingWaveBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060709]"
    >
      {/* Subtle ambient radial depth */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 12% 35%, rgba(226, 232, 240, 0.08), transparent 45%), radial-gradient(circle at 85% 70%, rgba(255, 26, 36, 0.09), transparent 50%)",
        }}
      />

      {/* Layered Topographic Paper-Cut Waves (inspired by user reference) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-85"
      >
        <defs>
          <filter id="waveShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="12" dy="4" stdDeviation="16" floodColor="#000000" floodOpacity="0.75" />
          </filter>
          <linearGradient id="waveDark1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14181f" />
            <stop offset="100%" stopColor="#090b0f" />
          </linearGradient>
          <linearGradient id="waveDark2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e242d" />
            <stop offset="100%" stopColor="#0f1217" />
          </linearGradient>
          <linearGradient id="waveMid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#333c48" />
            <stop offset="100%" stopColor="#181c23" />
          </linearGradient>
          <linearGradient id="waveSilver" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#334155" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="waveWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#64748b" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="waveCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff1a24" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#450a0a" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Deepest right-side dark ridge */}
        <g className="apex-wave-float-1" filter="url(#waveShadow)">
          <path
            d="M1440,0 L1440,900 L980,900 C920,760 1080,660 1010,510 C940,360 1120,240 1040,90 C1000,25 1030,0 1030,0 Z"
            fill="url(#waveDark1)"
          />
        </g>

        {/* Layer 2 */}
        <g className="apex-wave-float-2" filter="url(#waveShadow)">
          <path
            d="M0,0 L920,0 C860,120 1020,230 930,370 C840,510 990,620 890,760 C835,835 880,900 880,900 L0,900 Z"
            fill="url(#waveDark1)"
          />
        </g>

        {/* Layer 3 */}
        <g className="apex-wave-float-3" filter="url(#waveShadow)">
          <path
            d="M0,0 L760,0 C700,130 840,250 750,390 C660,530 810,650 710,790 C660,860 690,900 690,900 L0,900 Z"
            fill="url(#waveDark2)"
          />
        </g>

        {/* Layer 4 */}
        <g className="apex-wave-float-1" filter="url(#waveShadow)">
          <path
            d="M0,0 L610,0 C550,140 690,260 600,410 C510,560 650,670 540,810 C495,865 520,900 520,900 L0,900 Z"
            fill="url(#waveMid)"
          />
        </g>

        {/* Layer 5 - Silver / Slate Highlight */}
        <g className="apex-wave-float-2" filter="url(#waveShadow)">
          <path
            d="M0,0 L460,0 C400,150 530,280 430,430 C330,580 470,700 360,830 C320,875 340,900 340,900 L0,900 Z"
            fill="url(#waveSilver)"
          />
        </g>

        {/* Layer 6 - Bright White/Silver Edge Wave (Left) */}
        <g className="apex-wave-float-3" filter="url(#waveShadow)">
          <path
            d="M0,0 L310,0 C250,160 360,290 260,440 C160,590 300,720 190,850 C160,885 180,900 180,900 L0,900 Z"
            fill="url(#waveWhite)"
          />
        </g>

        {/* Subtle Crimson Accent Wave (Right) */}
        <g className="apex-wave-float-2" filter="url(#waveShadow)">
          <path
            d="M1440,0 L1440,900 L1180,900 C1120,740 1290,620 1210,460 C1130,300 1280,180 1200,0 Z"
            fill="url(#waveCrimson)"
          />
        </g>
      </svg>

      {/* Soft dark vignette so foreground text & cards remain crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/60" />
    </div>
  );
}
