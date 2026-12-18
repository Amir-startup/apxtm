"use client";

import React, { useState } from "react";
import { MatchStatus, TeamMatch } from "@/lib/types";

interface MatchesSectionProps {
  matches: TeamMatch[];
  onAddMatch: (match: Omit<TeamMatch, "id">) => void;
  onUpdateMatch: (match: TeamMatch) => void;
  onDeleteMatch: (id: string) => void;
  onClickApexTeam: () => void;
}

const EMPTY_MATCH: Omit<TeamMatch, "id"> = {
  title: "Apex Team VS Furia",
  date: "2026-12-20",
  time: "19:00",
  tournament: "APEX PRO LEAGUE",
  format: "BO3",
  status: "upcoming",
  score: "",
};

function formatDateRu(dateStr: string) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export function MatchesSection({
  matches,
  onAddMatch,
  onUpdateMatch,
  onDeleteMatch,
  onClickApexTeam,
}: MatchesSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMatch, setEditingMatch] = useState<TeamMatch | null>(null);
  const [form, setForm] = useState<Omit<TeamMatch, "id">>(EMPTY_MATCH);

  const openAdd = () => {
    setEditingMatch(null);
    setForm(EMPTY_MATCH);
    setModalOpen(true);
  };

  const openEdit = (m: TeamMatch) => {
    setEditingMatch(m);
    setForm({
      title: m.title,
      date: m.date,
      time: m.time,
      tournament: m.tournament || "",
      format: m.format || "BO3",
      status: m.status,
      score: m.score || "",
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingMatch) {
      onUpdateMatch({ ...form, id: editingMatch.id });
    } else {
      onAddMatch(form);
    }
    setModalOpen(false);
  };

  // Highlight "Apex Team" or "Apex Academy" inside match title so clicking it edits the roster
  const renderMatchTitle = (title: string) => {
    const vsSplit = title.split(/\s+vs\s+/i);
    if (vsSplit.length === 2) {
      const [left, right] = vsSplit;
      const renderSide = (side: string) => {
        const isApex = /apex/i.test(side);
        if (isApex) {
          return (
            <button
              type="button"
              onClick={onClickApexTeam}
              title="Нажмите чтобы редактировать состав Apex Team"
              className="group/team inline-flex items-center gap-1.5 rounded-md border border-red-500/40 bg-red-600/15 px-2.5 py-1 text-white hover:bg-[#ff1a24] transition"
            >
              <span className="h-2 w-2 rounded-full bg-[#ff1a24] group-hover/team:bg-white" />
              <span className="font-display font-bold tracking-wider uppercase">{side}</span>
            </button>
          );
        }
        return (
          <span className="font-display font-bold tracking-wider text-zinc-200 uppercase">
            {side}
          </span>
        );
      };

      return (
        <div className="flex flex-wrap items-center gap-2.5 text-lg sm:text-xl">
          {renderSide(left)}
          <span className="font-mono text-xs font-black text-red-500 px-1.5 py-0.5 rounded bg-red-950/50 border border-red-500/30">
            VS
          </span>
          {renderSide(right)}
        </div>
      );
    }

    return <div className="font-display text-xl font-bold text-white uppercase">{title}</div>;
  };

  return (
    <section id="matches" className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 py-10 space-y-6">
      {/* Header with "+" button */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-red-500 uppercase">
            <span className="h-2 w-2 bg-red-500" />
            SCHEDULE & RESULTS
          </div>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-wide text-white uppercase">
            МАТЧИ <span className="text-[#ff1a24]">APEX TEAM</span>
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Нажмите <span className="text-white font-bold">+</span> чтобы добавить матч (например,{" "}
            <code className="text-red-400">Apex Team VS Furia</code>) и указать дату со временем.
            Нажмите на <span className="text-red-400 font-semibold">Apex Team</span> в карточке,
            чтобы перейти к редактированию состава.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          title="Добавить матч"
          className="inline-flex items-center gap-2 rounded-lg bg-[#ff1a24] px-4 py-2.5 font-mono text-sm font-bold text-white shadow-[0_0_20px_rgba(255,26,36,0.4)] hover:bg-red-500 transition self-start sm:self-auto"
        >
          <span className="text-lg leading-none">+</span>
          <span>Добавить матч</span>
        </button>
      </div>

      {/* Matches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.map((match) => (
          <div
            key={match.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0c10] p-5 hover:border-red-500/50 transition"
          >
            <div>
              {/* Top meta row */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase truncate">
                  {match.tournament || "OFFICIAL MATCH"} {match.format ? `• ${match.format}` : ""}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    match.status === "live"
                      ? "bg-red-600 text-white animate-pulse"
                      : match.status === "finished"
                        ? "bg-zinc-800 text-zinc-300 border border-white/10"
                        : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                  }`}
                >
                  {match.status === "live"
                    ? "● LIVE"
                    : match.status === "finished"
                      ? "ЗАВЕРШЁН"
                      : "ПРЕДСТОИТ"}
                </span>
              </div>

              {/* Matchup e.g. Apex Team VS Furia */}
              {renderMatchTitle(match.title)}

              {/* Date & Time underneath */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/5 bg-black/50 px-3.5 py-2.5">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
                  <span className="text-red-500">📅</span>
                  <span>{formatDateRu(match.date)}</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-white font-bold">{match.time}</span>
                </div>
                {match.score && (
                  <span className="font-mono text-sm font-black text-amber-400">
                    {match.score}
                  </span>
                )}
              </div>
            </div>

            {/* Edit / Delete */}
            <div className="mt-4 flex items-center justify-end gap-2 border-t border-white/5 pt-3">
              <button
                type="button"
                onClick={() => openEdit(match)}
                className="rounded border border-white/15 bg-zinc-900 px-3 py-1 font-mono text-[11px] text-zinc-300 hover:border-red-500 hover:text-white transition"
              >
                Редактировать
              </button>
              <button
                type="button"
                onClick={() => onDeleteMatch(match.id)}
                className="rounded border border-red-500/30 bg-red-950/30 px-3 py-1 font-mono text-[11px] text-red-300 hover:bg-red-600 hover:text-white transition"
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Match Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-red-500/40 bg-[#0d0e13] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="font-display text-xl font-bold text-white uppercase">
                {editingMatch ? "Редактировать матч" : "Добавить матч (+)"}
              </h4>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block font-mono text-xs text-zinc-400 mb-1">
                  Матч (например: Apex Team VS Furia) *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Apex Team VS Furia"
                  className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Дата</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Время</label>
                  <input
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Турнир</label>
                  <input
                    type="text"
                    value={form.tournament || ""}
                    onChange={(e) => setForm({ ...form, tournament: e.target.value })}
                    placeholder="VCT / CUP"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Формат</label>
                  <input
                    type="text"
                    value={form.format || ""}
                    onChange={(e) => setForm({ ...form, format: e.target.value })}
                    placeholder="BO3"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Статус</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value as MatchStatus })
                    }
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  >
                    <option value="upcoming">Предстоит</option>
                    <option value="live">LIVE</option>
                    <option value="finished">Завершён</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">
                    Счёт (если есть)
                  </label>
                  <input
                    type="text"
                    value={form.score || ""}
                    onChange={(e) => setForm({ ...form, score: e.target.value })}
                    placeholder="2 : 1"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/5"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#ff1a24] px-5 py-2 text-xs font-bold text-white hover:bg-red-500 transition"
                >
                  {editingMatch ? "Сохранить" : "Добавить"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
