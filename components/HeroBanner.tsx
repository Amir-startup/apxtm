"use client";

import React from "react";
import { RosterMember } from "@/lib/types";
import { PlayerSilhouette } from "./PlayerSilhouette";

interface HeroBannerProps {
  teamName: string;
  tagline: string;
  seasonLabel: string;
  players: RosterMember[];
  canEdit: boolean;
  onClickApexTeam: () => void;
  onSelectPlayer: (player: RosterMember) => void;
}

export function HeroBanner({
  teamName,
  tagline,
  seasonLabel,
  players,
  canEdit,
  onClickApexTeam,
  onSelectPlayer,
}: HeroBannerProps) {
  const rosterSeven = players.slice(0, 7);

  return (
    <section className="relative w-full overflow-hidden border-b border-red-600/30 bg-[#050507]">
      {/* 7 Vertical Slices inspired by Image 1 */}
      <div className="relative mx-auto max-w-[1440px]">
        {/* Top-left & Top-right tactical HUD emblems */}
        <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 text-[10px] font-mono tracking-widest text-red-500/90">
          <span className="inline-flex h-5 w-5 items-center justify-center border border-red-500/60 bg-black/75 text-red-500 font-bold">
            A
          </span>
          <span className="hidden sm:inline bg-black/75 px-2 py-0.5 border border-red-500/30">
            APEX // ROSTER_07
          </span>
        </div>

        <div className="pointer-events-none absolute top-4 right-4 z-20 flex items-center gap-1.5 text-[10px] font-mono text-red-500/90">
          <span className="px-2 py-0.5 bg-black/75 border border-red-500/30">5 MAIN + 2 SUB</span>
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-[2px] bg-black min-h-[360px] sm:min-h-[430px]">
          {rosterSeven.map((player, idx) => (
            <button
              key={player.id}
              type="button"
              onClick={() => (canEdit ? onSelectPlayer(player) : onClickApexTeam())}
              title={
                canEdit
                  ? `Игрок #${idx + 1}: ${player.nickname} — нажмите чтобы редактировать`
                  : `Игрок #${idx + 1}: ${player.nickname}`
              }
              className={`group relative overflow-hidden text-left focus:outline-none min-h-[240px] sm:min-h-[360px] ${
                idx === 6 ? "col-span-2 sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#1a0507] via-[#120406] to-[#2b0408]">
                <PlayerSilhouette
                  photoUrl={player.photoUrl}
                  nickname={player.nickname}
                  variant="hero-slice"
                  index={idx}
                />
              </div>

              {/* Dramatic crimson/dark vignette like Image 1 */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/70" />
              <div className="pointer-events-none absolute inset-0 bg-red-600/15 mix-blend-multiply group-hover:bg-red-600/5 transition-colors" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#ff1a24]/45 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

              {/* Top label [APEX] • NICKNAME */}
              <div className="relative z-10 p-2.5 sm:p-3 pt-11 sm:pt-13">
                <div className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] tracking-wider text-red-400 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] bg-black/55 px-1.5 py-0.5 rounded-sm border border-red-500/20">
                  <span className="text-red-500/90">[#{idx + 1}]</span>
                  <span className="inline-block h-1.5 w-1.5 bg-red-500" />
                  <span className="font-bold text-white group-hover:text-red-300 transition-colors truncate max-w-[90px]">
                    {player.nickname}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-[9px] text-zinc-300 drop-shadow">
                  <span className="bg-black/60 px-1.5 py-0.5 rounded-sm">
                    {player.slotType === "sub" ? "ЗАПАС" : player.role}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bold Crimson Geometric Footer Bar inspired by Image 1 */}
        <div className="relative z-20 mx-2 sm:mx-4 -mt-10 mb-6 rounded-sm border border-red-500/60 bg-gradient-to-r from-[#ff1a24] via-[#d90f1a] to-[#0b0b0e] p-[1px] shadow-[0_0_40px_rgba(255,26,36,0.3)]">
          <div className="bg-[#09090c]/95 backdrop-blur">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-4 sm:px-6 py-4">
              <div className="flex items-center gap-4">
                {/* Clickable APEX TEAM badge */}
                <button
                  type="button"
                  onClick={onClickApexTeam}
                  className="group flex items-center gap-3 rounded bg-[#ff1a24] px-4 py-2 text-white shadow-lg transition hover:bg-red-500 active:scale-[0.98]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-black font-display text-lg font-bold text-[#ff1a24]">
                    A
                  </span>
                  <div className="text-left">
                    <div className="font-display text-xl sm:text-2xl font-bold tracking-wider leading-none">
                      {teamName}
                    </div>
                    <div className="font-mono text-[9px] tracking-widest text-red-100/90 mt-0.5">
                      {canEdit ? "РЕЖИМ ТРЕНЕРА: ПРАВКА СОСТАВА" : "OFFICIAL ESPORTS ROSTER"}
                    </div>
                  </div>
                </button>

                <div className="hidden lg:block border-l border-red-500/30 pl-4">
                  <div className="font-mono text-xs tracking-widest text-red-400">
                    {seasonLabel}
                  </div>
                  <div className="font-display text-sm tracking-wider text-zinc-200 mt-0.5">
                    {tagline}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <a
                  href="#rosters"
                  className="rounded border border-red-500/40 bg-red-950/30 px-3.5 py-2 font-mono text-xs font-semibold tracking-wider text-red-200 hover:bg-red-600 hover:text-white transition"
                >
                  СОСТАВ (5+2)
                </a>
                <a
                  href="#players-table"
                  className="rounded border border-white/15 bg-zinc-900/80 px-3.5 py-2 font-mono text-xs font-semibold tracking-wider text-zinc-200 hover:border-red-500/60 hover:text-white transition"
                >
                  ТАБЛИЦА ИГРОКОВ
                </a>
                <a
                  href="#matches"
                  className="rounded border border-white/15 bg-zinc-900/80 px-3.5 py-2 font-mono text-xs font-semibold tracking-wider text-zinc-200 hover:border-red-500/60 hover:text-white transition"
                >
                  МАТЧИ
                </a>
                <a
                  href="#trophies"
                  className="rounded border border-amber-400/35 bg-amber-400/10 px-3.5 py-2 font-mono text-xs font-semibold tracking-wider text-amber-300 hover:bg-amber-400 hover:text-black transition"
                >
                  🏆 ТРОФЕИ
                </a>
              </div>
            </div>
            {/* Bottom solid red accent bar */}
            <div className="h-2 w-full bg-[#ff1a24]" />
          </div>
        </div>
      </div>
    </section>
  );
}
