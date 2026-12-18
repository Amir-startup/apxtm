"use client";

import React, { useEffect, useState } from "react";
import { DEFAULT_APEX_DATA } from "@/lib/default-data";
import {
  ApexTeamData,
  CoachInfo,
  DivisionType,
  RosterMember,
  TablePlayer,
  TeamMatch,
  TrophyItem,
} from "@/lib/types";
import { HeroBanner } from "./HeroBanner";
import { RosterSection } from "./RosterSection";
import { PlayersTable } from "./PlayersTable";
import { MatchesSection } from "./MatchesSection";
import { TrophiesSection } from "./TrophiesSection";
import { CoachPanel } from "./CoachPanel";
import { FloatingWaveBackground } from "./FloatingWaveBackground";

const STORAGE_KEY = "apex_team_hub_v4";

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function ApexHub() {
  const [data, setData] = useState<ApexTeamData>(DEFAULT_APEX_DATA);
  const [isCoachUnlocked, setIsCoachUnlocked] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [editingMember, setEditingMember] = useState<{
    division: DivisionType;
    member: RosterMember;
  } | null>(null);

  // Load initial data from server API, falling back to localStorage
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/team", { cache: "no-store" });
        if (res.ok) {
          const json = (await res.json()) as ApexTeamData;
          if (active && json && Array.isArray(json.mainRoster)) {
            setData(json);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(json));
            return;
          }
        }
      } catch {
        // Fallback to localStorage below
      }

      try {
        const cached = localStorage.getItem(STORAGE_KEY);
        if (cached && active) {
          setData(JSON.parse(cached) as ApexTeamData);
        }
      } catch {
        // Keep default data
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const persistData = async (next: ApexTeamData) => {
    setData(next);
    setSaveState("saving");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
    try {
      await fetch("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
    } catch {
      // LocalStorage still holds the state
    }
    setSaveState("saved");
    setTimeout(() => setSaveState("idle"), 1800);
  };

  const handleClickApexTeam = () => {
    const el = document.getElementById("rosters");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleUpdateMember = (division: DivisionType, updated: RosterMember) => {
    const key = division === "main" ? "mainRoster" : "academyRoster";
    const nextList = data[key].map((m) => (m.id === updated.id ? updated : m));
    persistData({ ...data, [key]: nextList });
  };

  const handleAddTablePlayer = (player: Omit<TablePlayer, "id">) => {
    const nextPlayer: TablePlayer = { ...player, id: createId("tp") };
    persistData({ ...data, playersTable: [...data.playersTable, nextPlayer] });
  };

  const handleUpdateTablePlayer = (updated: TablePlayer) => {
    const nextList = data.playersTable.map((p) => (p.id === updated.id ? updated : p));
    persistData({ ...data, playersTable: nextList });
  };

  const handleDeleteTablePlayer = (id: string) => {
    const nextList = data.playersTable.filter((p) => p.id !== id);
    persistData({ ...data, playersTable: nextList });
  };

  const handleToggleMvp = (id: string) => {
    const nextList = data.playersTable.map((p) =>
      p.id === id ? { ...p, isMvp: !p.isMvp } : p
    );
    persistData({ ...data, playersTable: nextList });
  };

  const handleToggleTopPerformer = (id: string) => {
    const nextList = data.playersTable.map((p) =>
      p.id === id ? { ...p, isTopPerformer: !p.isTopPerformer } : p
    );
    persistData({ ...data, playersTable: nextList });
  };

  const handleUpdateCoach = (coach: CoachInfo) => {
    persistData({ ...data, coach });
  };

  const handleAddMatch = (match: Omit<TeamMatch, "id">) => {
    const nextMatch: TeamMatch = { ...match, id: createId("m") };
    persistData({ ...data, matches: [nextMatch, ...data.matches] });
  };

  const handleUpdateMatch = (updated: TeamMatch) => {
    const nextList = data.matches.map((m) => (m.id === updated.id ? updated : m));
    persistData({ ...data, matches: nextList });
  };

  const handleDeleteMatch = (id: string) => {
    const nextList = data.matches.filter((m) => m.id !== id);
    persistData({ ...data, matches: nextList });
  };

  const handleAddTrophy = (trophy: Omit<TrophyItem, "id">) => {
    const nextTrophy: TrophyItem = { ...trophy, id: createId("tr") };
    persistData({ ...data, trophies: [nextTrophy, ...(data.trophies || [])] });
  };

  const handleUpdateTrophy = (updated: TrophyItem) => {
    const nextList = (data.trophies || []).map((t) => (t.id === updated.id ? updated : t));
    persistData({ ...data, trophies: nextList });
  };

  const handleDeleteTrophy = (id: string) => {
    const nextList = (data.trophies || []).filter((t) => t.id !== id);
    persistData({ ...data, trophies: nextList });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingWaveBackground />

      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-red-600/25 bg-[#060608]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 py-3">
          <button
            type="button"
            onClick={handleClickApexTeam}
            title="Нажмите чтобы редактировать состав Apex Team"
            className="flex items-center gap-2.5 group text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded bg-[#ff1a24] font-display text-lg font-black text-white shadow-[0_0_15px_rgba(255,26,36,0.5)] group-hover:scale-105 transition">
              A
            </span>
            <div>
              <span className="font-display text-xl font-bold tracking-wider text-white group-hover:text-red-400 transition">
                APEX TEAM
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-6 font-mono text-xs tracking-wider text-zinc-300 uppercase">
            <a href="#rosters" className="hover:text-red-400 transition">
              Составы
            </a>
            <a href="#players-table" className="hover:text-red-400 transition">
              Таблица игроков
            </a>
            <a href="#matches" className="hover:text-red-400 transition">
              Матчи
            </a>
            <a href="#trophies" className="hover:text-amber-400 transition">
              Трофеи
            </a>
            <a href="#coach-panel" className="hover:text-red-400 transition">
              Капитан / Тренер
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {saveState !== "idle" && (
              <span className="font-mono text-[11px] text-emerald-400">
                {saveState === "saving" ? "Сохранение..." : "✓ Сохранено"}
              </span>
            )}
            {isCoachUnlocked ? (
              <button
                type="button"
                onClick={() => setIsCoachUnlocked(false)}
                className="rounded-md bg-[#ff1a24] px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-white transition hover:bg-red-500"
              >
                Режим тренера: ВКЛ (Выйти)
              </button>
            ) : (
              <a
                href="#coach-panel"
                className="rounded-md border border-white/15 bg-zinc-900 px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-zinc-200 hover:border-red-500 transition"
              >
                Вход тренера
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        <HeroBanner
          teamName={data.teamName}
          tagline={data.tagline}
          seasonLabel={data.seasonLabel}
          players={data.mainRoster}
          canEdit={isCoachUnlocked}
          onClickApexTeam={handleClickApexTeam}
          onSelectPlayer={(player) =>
            isCoachUnlocked && setEditingMember({ division: "main", member: { ...player } })
          }
        />

        <RosterSection
          mainRoster={data.mainRoster}
          canEdit={isCoachUnlocked}
          onUpdateMember={handleUpdateMember}
          editingMember={editingMember}
          setEditingMember={setEditingMember}
        />

        <PlayersTable
          players={data.playersTable}
          canEdit={isCoachUnlocked}
          onAddPlayer={handleAddTablePlayer}
          onUpdatePlayer={handleUpdateTablePlayer}
          onDeletePlayer={handleDeleteTablePlayer}
          onToggleMvp={handleToggleMvp}
          onToggleTopPerformer={handleToggleTopPerformer}
        />

        <MatchesSection
          matches={data.matches}
          rosterPlayers={data.mainRoster}
          canEdit={isCoachUnlocked}
          onAddMatch={handleAddMatch}
          onUpdateMatch={handleUpdateMatch}
          onDeleteMatch={handleDeleteMatch}
          onClickApexTeam={handleClickApexTeam}
        />

        <TrophiesSection
          trophies={data.trophies || []}
          players={data.playersTable}
          canEdit={isCoachUnlocked}
          onAddTrophy={handleAddTrophy}
          onUpdateTrophy={handleUpdateTrophy}
          onDeleteTrophy={handleDeleteTrophy}
        />

        <CoachPanel
          coach={data.coach}
          players={data.playersTable}
          unlocked={isCoachUnlocked}
          onSetUnlocked={setIsCoachUnlocked}
          onUpdateCoach={handleUpdateCoach}
          onAddPlayer={handleAddTablePlayer}
          onUpdatePlayer={handleUpdateTablePlayer}
          onDeletePlayer={handleDeleteTablePlayer}
          onToggleMvp={handleToggleMvp}
          onToggleTopPerformer={handleToggleTopPerformer}
          onOpenRosterEdit={handleClickApexTeam}
        />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#050507]/90 backdrop-blur-sm py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-zinc-500 font-mono">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-[#ff1a24]" />
            <span className="text-zinc-300 font-bold">APEX TEAM</span>
            <span>{"//"} ESPORTS ORGANIZATION</span>
          </div>
          <div>MAIN ROSTER (5+2) • PLAYERS TABLE & MVP • MATCHES • COACH PANEL</div>
        </div>
      </footer>
    </div>
  );
}
