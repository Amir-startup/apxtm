"use client";

import React, { useEffect, useState } from "react";
import { RosterMember } from "@/lib/types";
import { CountryFlag } from "./CountryFlag";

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || rosterSeven.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % rosterSeven.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, rosterSeven.length]);

  const activePlayer = rosterSeven[activeIndex] || rosterSeven[0];

  return (
    <section
      className="relative w-full overflow-hidden border-b border-red-600/35 bg-[#06070a]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Dynamic Red & Dark Atmospheric Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(circle at 22% 38%, rgba(255, 26, 36, 0.24), transparent 52%), radial-gradient(circle at 80% 25%, rgba(56, 189, 248, 0.12), transparent 45%)",
          }}
        />
        <div className="absolute inset-0 apex-grid-bg opacity-55" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 pt-6 pb-8 space-y-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-[#ff1a24] font-display text-lg font-black text-white shadow-[0_0_20px_rgba(255,26,36,0.5)]">
              A
            </span>
            <div>
              <div className="font-mono text-[10px] tracking-widest text-red-400 uppercase">
                {seasonLabel}
              </div>
              <div className="font-display text-lg sm:text-xl font-bold tracking-wider text-white uppercase">
                {teamName} — ИСТОРИЯ ИГРОКОВ
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + rosterSeven.length) % rosterSeven.length)
              }
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-zinc-300 hover:border-red-500 hover:text-white transition"
            >
              ← Пред.
            </button>
            <span className="rounded-lg border border-red-500/30 bg-red-950/30 px-3 py-1.5 text-red-300">
              {activeIndex + 1} / {rosterSeven.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % rosterSeven.length)}
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-zinc-300 hover:border-red-500 hover:text-white transition"
            >
              След. →
            </button>
          </div>
        </div>

        {/* Main Animated Spotlight Card */}
        {activePlayer && (
          <div
            key={activePlayer.id}
            className="apex-hero-pop relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#101219]/95 via-[#0a0b0f]/95 to-[#16070b]/95 p-5 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left: Player Portrait */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-full max-w-[300px] aspect-[3/4] overflow-hidden rounded-2xl border border-red-500/40 bg-gradient-to-b from-zinc-900 to-black shadow-[0_0_40px_rgba(255,26,36,0.22)]">
                  {activePlayer.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activePlayer.photoUrl}
                      alt={activePlayer.nickname}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-6xl font-black text-red-500">
                      {activePlayer.nickname[0]}
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-red-400">
                        ИГРОК #{activeIndex + 1}
                      </span>
                      <CountryFlag code={activePlayer.countryCode} className="w-6 h-4" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Who They Are & How They Started */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold uppercase ${
                      activePlayer.slotType === "sub"
                        ? "bg-amber-400/20 text-amber-300 border border-amber-400/40"
                        : "bg-[#ff1a24] text-white"
                    }`}
                  >
                    {activePlayer.slotType === "sub" ? "ЗАПАСНОЙ СОСТАВ" : "ОСНОВНОЙ СОСТАВ"}
                  </span>
                  <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs font-semibold text-zinc-200 uppercase">
                    {activePlayer.role}
                  </span>
                  {activePlayer.tagline && (
                    <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider">
                      {"//"} {activePlayer.tagline}
                    </span>
                  )}
                </div>

                <div>
                  <h1 className="font-display text-4xl sm:text-6xl font-black tracking-wide text-white uppercase leading-none">
                    {activePlayer.nickname}
                  </h1>
                  <div className="mt-1.5 text-lg sm:text-xl font-medium text-zinc-300">
                    {activePlayer.realName}
                  </div>
                </div>

                {/* Story Blocks: Who They Are + How They Started */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/10 bg-black/50 p-4 space-y-1.5">
                    <div className="font-mono text-[11px] font-bold tracking-wider text-red-400 uppercase">
                      Кто он в команде
                    </div>
                    <p className="text-sm text-zinc-200 leading-relaxed">
                      {activePlayer.bio ||
                        "Ключевой игрок состава APEX TEAM, отвечающий за стабильность и результат команды."}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/50 p-4 space-y-1.5">
                    <div className="font-mono text-[11px] font-bold tracking-wider text-amber-400 uppercase">
                      С чего начинал
                    </div>
                    <p className="text-sm text-zinc-200 leading-relaxed">
                      {activePlayer.originStory ||
                        "Начинал с первых онлайн-турниров и тренировок каждый день, чтобы пробиться на про-сцену."}
                    </p>
                  </div>
                </div>

                {canEdit && (
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectPlayer(activePlayer)}
                      className="rounded-lg border border-red-500/50 bg-red-600/20 px-4 py-2 font-mono text-xs font-bold text-red-200 hover:bg-[#ff1a24] hover:text-white transition"
                    >
                      ✎ Редактировать историю и данные {activePlayer.nickname}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* All 7 Players Selector Strip (Click any player to view their story) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {rosterSeven.map((player, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={player.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex items-center gap-2.5 rounded-xl border p-2 text-left transition-all ${
                  isActive
                    ? "border-[#ff1a24] bg-red-600/20 shadow-[0_0_20px_rgba(255,26,36,0.28)] scale-[1.02]"
                    : "border-white/10 bg-[#0b0c10]/90 hover:border-white/30"
                }`}
              >
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-zinc-900">
                  {player.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={player.photoUrl}
                      alt={player.nickname}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display font-bold text-red-400">
                      {player.nickname[0]}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-white uppercase truncate">
                    {player.nickname}
                  </div>
                  <div className="font-mono text-[9px] text-zinc-400 truncate">
                    {player.slotType === "sub" ? "ЗАПАС" : player.role}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation & Action Bar */}
        <div className="rounded-xl border border-red-500/40 bg-[#0b0c10]/95 backdrop-blur px-4 sm:px-6 py-3.5 shadow-[0_0_30px_rgba(255,26,36,0.18)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClickApexTeam}
                className="flex items-center gap-2.5 rounded-lg bg-[#ff1a24] px-3.5 py-2 text-white shadow hover:bg-red-500 transition"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-black font-display text-sm font-black text-[#ff1a24]">
                  A
                </span>
                <div className="text-left">
                  <div className="font-display text-base font-bold leading-none">{teamName}</div>
                  <div className="font-mono text-[9px] text-red-100/90 mt-0.5">
                    {canEdit ? "РЕЖИМ ТРЕНЕРА: ПРАВКА" : "OFFICIAL ESPORTS ROSTER"}
                  </div>
                </div>
              </button>

              <div className="hidden lg:block border-l border-white/10 pl-3">
                <div className="font-mono text-[11px] tracking-widest text-red-400">
                  {seasonLabel}
                </div>
                <div className="font-display text-xs tracking-wider text-zinc-300">{tagline}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#rosters"
                className="rounded border border-red-500/40 bg-red-950/30 px-3 py-1.5 font-mono text-xs font-semibold text-red-200 hover:bg-red-600 hover:text-white transition"
              >
                СОСТАВ (5+2)
              </a>
              <a
                href="#players-table"
                className="rounded border border-white/15 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-200 hover:border-red-500/60 hover:text-white transition"
              >
                ТАБЛИЦА ИГРОКОВ
              </a>
              <a
                href="#matches"
                className="rounded border border-white/15 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-200 hover:border-red-500/60 hover:text-white transition"
              >
                МАТЧИ
              </a>
              <a
                href="#trophies"
                className="rounded border border-amber-400/35 bg-amber-400/10 px-3 py-1.5 font-mono text-xs font-semibold text-amber-300 hover:bg-amber-400 hover:text-black transition"
              >
                🏆 ТРОФЕИ
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
