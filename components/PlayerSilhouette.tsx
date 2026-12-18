import React from "react";

interface PlayerSilhouetteProps {
  photoUrl?: string;
  nickname: string;
  variant?: "hero-slice" | "card";
  index?: number;
}

export function PlayerSilhouette({
  photoUrl,
  nickname,
  variant = "card",
  index = 0,
}: PlayerSilhouetteProps) {
  if (photoUrl) {
    return (
      <div className="relative w-full h-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoUrl}
          alt={nickname}
          className={`w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 ${
            variant === "hero-slice" ? "brightness-90 contrast-110" : ""
          }`}
        />
        {variant === "card" && (
          <div className="pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 border border-red-500/40 backdrop-blur-sm">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[2px] bg-[#ff1a24] font-display text-[9px] font-black text-white">
              A
            </span>
            <span className="font-mono text-[9px] font-bold tracking-wider text-white">
              APEX TEAM
            </span>
          </div>
        )}
      </div>
    );
  }

  if (variant === "hero-slice") {
    // Dramatic dark silhouette with glowing red eyes inspired by Image 1
    return (
      <div className="relative w-full h-full flex items-end justify-center overflow-hidden bg-gradient-to-b from-[#09090b] via-[#120406] to-[#3b0409]">
        {/* Red atmospheric rim glow */}
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              index % 2 === 0
                ? "radial-gradient(circle at 60% 45%, rgba(255,26,36,0.45), transparent 68%)"
                : "radial-gradient(circle at 40% 50%, rgba(255,26,36,0.42), transparent 68%)",
          }}
        />
        <svg
          viewBox="0 0 200 320"
          className="relative z-10 w-full h-[92%] object-contain drop-shadow-[0_0_24px_rgba(255,26,36,0.35)]"
          fill="none"
        >
          {/* Shoulders & Jersey */}
          <path
            d="M12 320 C16 250, 48 228, 100 228 C152 228, 184 250, 188 320 Z"
            fill="#09090b"
          />
          <path
            d="M68 232 L100 264 L132 232"
            stroke="#ff1a24"
            strokeWidth="3"
            strokeOpacity="0.8"
          />
          {/* Neck */}
          <rect x="82" y="182" width="36" height="52" rx="12" fill="#0d0a0b" />
          {/* Head silhouette */}
          <path
            d="M58 120 C58 76, 142 76, 142 120 C142 162, 126 196, 100 198 C74 196, 58 162, 58 120 Z"
            fill="#0c090a"
            stroke="rgba(255,26,36,0.35)"
            strokeWidth="1.5"
          />
          {/* Glowing crimson eyes like Image 1 */}
          <ellipse cx="83" cy="126" rx="6" ry="2.6" fill="#ff1a24" />
          <ellipse cx="117" cy="126" rx="6" ry="2.6" fill="#ff1a24" />
          <ellipse cx="83" cy="126" rx="2.2" ry="1.2" fill="#ffd4d6" />
          <ellipse cx="117" cy="126" rx="2.2" ry="1.2" fill="#ffd4d6" />
        </svg>
      </div>
    );
  }

  // Card variant inspired by Image 2 (studio jersey silhouette)
  return (
    <div className="relative w-full h-full flex items-end justify-center overflow-hidden bg-gradient-to-b from-[#9aaec0]/25 via-[#2a333d]/35 to-[#0d0e12]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,255,255,0.12),transparent_65%)]" />
      <svg viewBox="0 0 220 280" className="relative z-10 w-full h-[92%]" fill="none">
        {/* Red Esports Jersey */}
        <path
          d="M22 280 C28 210, 56 188, 110 188 C164 188, 192 210, 198 280 Z"
          fill="#dc1420"
        />
        {/* Black shoulder accents */}
        <path d="M26 260 C34 212, 58 192, 82 190 L68 232 L32 232 Z" fill="#111216" />
        <path d="M194 260 C186 212, 162 192, 138 190 L152 232 L188 232 Z" fill="#111216" />
        {/* APEX chest mark */}
        <text
          x="110"
          y="246"
          textAnchor="middle"
          fill="#0a0a0c"
          fontSize="24"
          fontWeight="900"
          fontFamily="sans-serif"
          letterSpacing="3"
        >
          APEX
        </text>
        {/* Neck */}
        <rect x="93" y="148" width="34" height="44" rx="12" fill="#27272a" />
        {/* Head */}
        <path
          d="M68 96 C68 54, 152 54, 152 96 C152 136, 134 164, 110 166 C86 164, 68 136, 68 96 Z"
          fill="#18181b"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        {/* Minimal tactical visor/hairline */}
        <path
          d="M70 86 C74 56, 146 56, 150 86 C138 72, 82 72, 70 86 Z"
          fill="#09090b"
        />
      </svg>
    </div>
  );
}
