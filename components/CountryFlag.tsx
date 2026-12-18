import React from "react";

export const COUNTRY_OPTIONS = [
  { code: "RU", label: "Россия (RU)" },
  { code: "KZ", label: "Казахстан (KZ)" },
  { code: "UA", label: "Украина (UA)" },
  { code: "BY", label: "Беларусь (BY)" },
  { code: "US", label: "США (US)" },
  { code: "BR", label: "Бразилия (BR)" },
  { code: "GB", label: "Великобритания (GB)" },
  { code: "CA", label: "Канада (CA)" },
  { code: "DE", label: "Германия (DE)" },
  { code: "SE", label: "Швеция (SE)" },
  { code: "PL", label: "Польша (PL)" },
  { code: "EU", label: "Европа (EU)" },
];

export function CountryFlag({ code, className = "w-6 h-4" }: { code: string; className?: string }) {
  const c = (code || "RU").toUpperCase();

  if (c === "RU") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="5.33" y="0" fill="#ffffff" />
        <rect width="24" height="5.34" y="5.33" fill="#0039a6" />
        <rect width="24" height="5.33" y="10.67" fill="#d52b1e" />
      </svg>
    );
  }
  if (c === "KZ") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="16" fill="#00afca" />
        <circle cx="12" cy="8" r="3.2" fill="#fec50c" />
        <rect x="1.5" y="2" width="1.5" height="12" fill="#fec50c" rx="0.5" />
      </svg>
    );
  }
  if (c === "UA") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="8" y="0" fill="#0057b7" />
        <rect width="24" height="8" y="8" fill="#ffd700" />
      </svg>
    );
  }
  if (c === "BY") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="10.5" y="0" fill="#c8313e" />
        <rect width="24" height="5.5" y="10.5" fill="#4aa657" />
        <rect width="3.5" height="16" x="0" fill="#ffffff" />
      </svg>
    );
  }
  if (c === "BR") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="16" fill="#009c3b" />
        <polygon points="12,2 21,8 12,14 3,8" fill="#ffdf00" />
        <circle cx="12" cy="8" r="3" fill="#002776" />
      </svg>
    );
  }
  if (c === "US") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="16" fill="#b22234" />
        <rect width="24" height="2" y="2" fill="#ffffff" />
        <rect width="24" height="2" y="6" fill="#ffffff" />
        <rect width="24" height="2" y="10" fill="#ffffff" />
        <rect width="24" height="2" y="14" fill="#ffffff" />
        <rect width="10" height="8" fill="#3c3b6e" />
      </svg>
    );
  }
  if (c === "GB") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="16" fill="#012169" />
        <path d="M0,0 L24,16 M24,0 L0,16" stroke="#ffffff" strokeWidth="2.6" />
        <path d="M12,0 V16 M0,8 H24" stroke="#ffffff" strokeWidth="4.2" />
        <path d="M12,0 V16 M0,8 H24" stroke="#c8102e" strokeWidth="2.4" />
      </svg>
    );
  }
  if (c === "CA") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="6" height="16" x="0" fill="#ff0000" />
        <rect width="12" height="16" x="6" fill="#ffffff" />
        <rect width="6" height="16" x="18" fill="#ff0000" />
        <circle cx="12" cy="8" r="2.6" fill="#ff0000" />
      </svg>
    );
  }
  if (c === "DE") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="5.33" y="0" fill="#000000" />
        <rect width="24" height="5.34" y="5.33" fill="#dd0000" />
        <rect width="24" height="5.33" y="10.67" fill="#ffce00" />
      </svg>
    );
  }
  if (c === "SE") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="16" fill="#006aa7" />
        <rect width="3" height="16" x="7" fill="#fecc00" />
        <rect width="24" height="3" y="6.5" fill="#fecc00" />
      </svg>
    );
  }
  if (c === "PL") {
    return (
      <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shadow-sm ring-1 ring-white/20`}>
        <rect width="24" height="8" y="0" fill="#ffffff" />
        <rect width="24" height="8" y="8" fill="#dc143c" />
      </svg>
    );
  }

  return (
    <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono font-bold bg-zinc-800 text-zinc-200 rounded border border-white/15">
      {c}
    </span>
  );
}
