"use client";

import React, { useState } from "react";
import { MatchPlayerStat, MatchStatus, RosterMember, TeamMatch } from "@/lib/types";

interface MatchesSectionProps {
  matches: TeamMatch[];
  rosterPlayers: RosterMember[];
  canEdit: boolean;
  onAddMatch: (match: Omit<TeamMatch, "id">) => void;
  onUpdateMatch: (match: TeamMatch) => void;
  onDeleteMatch: (id: string) => void;
  onClickApexTeam: () => void;
}

const EMPTY_MATCH: Omit<TeamMatch, "id"> = {
  title: "Apex Team VS Furia",
  date: "2026-12-20",
  time: "19:00",
  tournament: "CIS CUP",
  format: "BO3",
  status: "upcoming",
  score: "",
  lineup: [],
  playerStats: [],
};

function formatDateRu(dateStr: string) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export function MatchesSection({
  matches,
  rosterPlayers,
  canEdit,
  onAddMatch,
  onUpdateMatch,
  onDeleteMatch,
  onClickApexTeam,
}: MatchesSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMatch, setEditingMatch] = useState<TeamMatch | null>(null);
  const [form, setForm] = useState<Omit<TeamMatch, "id">>(EMPTY_MATCH);

  // Selected match for viewing details (Upcoming lineup OR Previous CS TAB)
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const selectedMatch = matches.find((m) => m.id === selectedMatchId) || null;

  const upcomingMatches = matches.filter((m) => m.status === "upcoming" || m.status === "live");
  const finishedMatches = matches.filter((m) => m.status === "finished");

  const defaultStarters = rosterPlayers.filter((p) => p.slotType === "main").map((p) => p.nickname);

  const buildInitialStats = (existing?: MatchPlayerStat[]): MatchPlayerStat[] => {
    if (existing && existing.length > 0) return existing;
    return defaultStarters.map((nick) => ({
      nickname: nick,
      kills: 0,
      deaths: 0,
      assists: 0,
      adr: 0,
      isMvp: false,
    }));
  };

  const openAdd = (defaultStatus: MatchStatus = "upcoming") => {
    setEditingMatch(null);
    setForm({
      ...EMPTY_MATCH,
      status: defaultStatus,
      lineup: [...defaultStarters],
      playerStats: buildInitialStats(),
    });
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
      lineup: m.lineup && m.lineup.length > 0 ? m.lineup : [...defaultStarters],
      playerStats: buildInitialStats(m.playerStats),
    });
    setModalOpen(true);
  };

  const toggleLineupPlayer = (nickname: string) => {
    const current = form.lineup || [];
    if (current.includes(nickname)) {
      setForm({ ...form, lineup: current.filter((n) => n !== nickname) });
    } else {
      setForm({ ...form, lineup: [...current, nickname] });
    }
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

  const updateSelectedStat = (
    index: number,
    field: keyof MatchPlayerStat,
    value: number | boolean | string
  ) => {
    if (!selectedMatch) return;
    const stats = buildInitialStats(selectedMatch.playerStats).map((row, idx) =>
      idx === index ? { ...row, [field]: value } : row
    );
    onUpdateMatch({ ...selectedMatch, playerStats: stats });
  };

  const renderMatchTitle = (title: string) => {
    const vsSplit = title.split(/\s+vs\s+/i);
    if (vsSplit.length === 2) {
      const [left, right] = vsSplit;
      const renderSide = (side: string) => {
        const isApex = /apex/i.test(side);
        if (isApex) {
          return (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-red-500/40 bg-red-600/15 px-2.5 py-1 text-white">
              <span className="h-2 w-2 rounded-full bg-[#ff1a24]" />
              <span className="font-display font-bold tracking-wider uppercase">{side}</span>
            </span>
          );
        }
        return (
          <span className="font-display font-bold tracking-wider text-zinc-200 uppercase">
            {side}
          </span>
        );
      };

      return (
        <div className="flex flex-wrap items-center gap-2 text-lg sm:text-xl">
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

  const renderMatchCard = (match: TeamMatch) => (
    <div
      key={match.id}
      onClick={() => setSelectedMatchId(match.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && setSelectedMatchId(match.id)}
      className="group cursor-pointer flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0c10] p-5 hover:border-red-500/60 hover:shadow-[0_0_24px_rgba(255,26,36,0.14)] transition"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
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

        {renderMatchTitle(match.title)}

        <div className="mt-4 flex items-center justify-between rounded-xl border border-white/5 bg-black/50 px-3.5 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
            <span className="text-red-500">📅</span>
            <span>{formatDateRu(match.date)}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-white font-bold">{match.time}</span>
          </div>
          {match.score && (
            <span className="font-mono text-sm font-black text-amber-400">{match.score}</span>
          )}
        </div>

        <div className="mt-3 font-mono text-[11px] text-zinc-400 group-hover:text-red-400 transition">
          {match.status === "finished"
            ? "📊 Нажмите, чтобы открыть TAB (K / D / A / K/D)"
            : "👥 Нажмите, чтобы посмотреть кто играет"}
        </div>
      </div>

      {canEdit && (
        <div
          className="mt-4 flex items-center justify-end gap-2 border-t border-white/5 pt-3"
          onClick={(e) => e.stopPropagation()}
        >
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
      )}
    </div>
  );

  return (
    <section id="matches" className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-red-500 uppercase">
            <span className="h-2 w-2 bg-red-500" />
            SCHEDULE & CS SCOREBOARD
          </div>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-wide text-white uppercase">
            МАТЧИ <span className="text-[#ff1a24]">APEX TEAM</span>
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Нажмите на любой матч, чтобы увидеть состав игроков (в предстоящих) или таблицу TAB с
            K/D (в предыдущих).
          </p>
        </div>

        {canEdit && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openAdd("upcoming")}
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff1a24] px-4 py-2.5 font-mono text-xs font-bold text-white shadow-[0_0_20px_rgba(255,26,36,0.35)] hover:bg-red-500 transition"
            >
              + Предстоящий матч
            </button>
            <button
              type="button"
              onClick={() => openAdd("finished")}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-zinc-900 px-4 py-2.5 font-mono text-xs font-bold text-zinc-200 hover:border-amber-400 transition"
            >
              + Прошедший матч
            </button>
          </div>
        )}
      </div>

      {/* 2 Separate Panels: Upcoming vs Previous */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Panel 1: Upcoming Matches */}
        <div className="rounded-2xl border border-emerald-500/25 bg-[#090a0e] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="font-display text-2xl font-bold text-white uppercase">
                Предстоящие матчи
              </h3>
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs text-emerald-300">
              {upcomingMatches.length}
            </span>
          </div>

          {upcomingMatches.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-zinc-500">
              Предстоящих матчей пока нет.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">{upcomingMatches.map(renderMatchCard)}</div>
          )}
        </div>

        {/* Panel 2: Previous (Finished) Matches */}
        <div className="rounded-2xl border border-white/10 bg-[#090a0e] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <h3 className="font-display text-2xl font-bold text-white uppercase">
                Предыдущие матчи
              </h3>
            </div>
            <span className="rounded-full border border-white/15 bg-zinc-900 px-3 py-0.5 font-mono text-xs text-zinc-300">
              {finishedMatches.length}
            </span>
          </div>

          {finishedMatches.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-zinc-500">
              Предыдущих матчей пока нет.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">{finishedMatches.map(renderMatchCard)}</div>
          )}
        </div>
      </div>

      {/* Match Detail Modal (Upcoming Lineup OR Previous CS-style TAB) */}
      {selectedMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-red-500/40 bg-[#0c0d12] p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="font-mono text-xs text-red-400 uppercase">
                  {selectedMatch.tournament || "APEX MATCH"} •{" "}
                  {formatDateRu(selectedMatch.date)} {selectedMatch.time}{" "}
                  {selectedMatch.format ? `• ${selectedMatch.format}` : ""}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {renderMatchTitle(selectedMatch.title)}
                  {selectedMatch.score && (
                    <span className="rounded bg-amber-400 px-2.5 py-0.5 font-mono text-sm font-black text-black">
                      {selectedMatch.score}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMatchId(null)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            {selectedMatch.status !== "finished" ? (
              /* UPCOMING: Show Who Is Playing */
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-lg font-bold text-white uppercase">
                    Кто играет от APEX TEAM
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMatchId(null);
                      onClickApexTeam();
                    }}
                    className="font-mono text-xs text-red-400 hover:underline"
                  >
                    Открыть весь состав →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {(selectedMatch.lineup && selectedMatch.lineup.length > 0
                    ? selectedMatch.lineup
                    : defaultStarters
                  ).map((nick, idx) => {
                    const member = rosterPlayers.find(
                      (p) => p.nickname.toLowerCase() === nick.toLowerCase()
                    );
                    return (
                      <div
                        key={nick + idx}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/50 p-3"
                      >
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-red-500/40 bg-zinc-900">
                          {member?.photoUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={member.photoUrl}
                              alt={nick}
                              className="h-full w-full object-cover object-top"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center font-display font-bold text-red-400">
                              {nick[0]}
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-display text-base font-bold text-white uppercase">
                            {nick}
                          </div>
                          <div className="font-mono text-[10px] text-zinc-400">
                            {member?.role || "PLAYER"}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* FINISHED: CS-style TAB Scoreboard (K / D / A / K/D / ADR / MVP) */
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-lg font-bold text-amber-400 uppercase">
                    TAB МАТЧА (CS SCOREBOARD)
                  </h4>
                  {canEdit && (
                    <span className="font-mono text-[11px] text-emerald-400">
                      Режим тренера: можно менять K / D / A / ADR и MVP
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#08090d]">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.03] font-mono text-[11px] text-zinc-400 uppercase">
                        <th className="py-2.5 px-3">Игрок</th>
                        <th className="py-2.5 px-3 text-center">K</th>
                        <th className="py-2.5 px-3 text-center">D</th>
                        <th className="py-2.5 px-3 text-center">A</th>
                        <th className="py-2.5 px-3 text-center">K/D</th>
                        <th className="py-2.5 px-3 text-center">ADR</th>
                        <th className="py-2.5 px-3 text-center">MVP</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {buildInitialStats(selectedMatch.playerStats).map((row, idx) => {
                        const kd =
                          row.deaths > 0
                            ? (row.kills / row.deaths).toFixed(2)
                            : row.kills.toFixed(2);
                        return (
                          <tr
                            key={row.nickname + idx}
                            className={row.isMvp ? "bg-amber-400/10" : "hover:bg-white/[0.02]"}
                          >
                            <td className="py-2.5 px-3 font-display font-bold text-white uppercase">
                              {row.nickname}
                              {row.isMvp && (
                                <span className="ml-2 rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[9px] font-black text-black">
                                  ★ MVP
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono text-emerald-400 font-bold">
                              {canEdit ? (
                                <input
                                  type="number"
                                  min={0}
                                  value={row.kills}
                                  onChange={(e) =>
                                    updateSelectedStat(idx, "kills", Number(e.target.value) || 0)
                                  }
                                  className="w-14 rounded border border-white/15 bg-black px-1.5 py-1 text-center text-xs text-emerald-400"
                                />
                              ) : (
                                row.kills
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono text-red-400">
                              {canEdit ? (
                                <input
                                  type="number"
                                  min={0}
                                  value={row.deaths}
                                  onChange={(e) =>
                                    updateSelectedStat(idx, "deaths", Number(e.target.value) || 0)
                                  }
                                  className="w-14 rounded border border-white/15 bg-black px-1.5 py-1 text-center text-xs text-red-400"
                                />
                              ) : (
                                row.deaths
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono text-zinc-300">
                              {canEdit ? (
                                <input
                                  type="number"
                                  min={0}
                                  value={row.assists}
                                  onChange={(e) =>
                                    updateSelectedStat(idx, "assists", Number(e.target.value) || 0)
                                  }
                                  className="w-14 rounded border border-white/15 bg-black px-1.5 py-1 text-center text-xs text-zinc-200"
                                />
                              ) : (
                                row.assists
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold text-white">
                              {kd}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono text-zinc-300">
                              {canEdit ? (
                                <input
                                  type="number"
                                  min={0}
                                  value={row.adr}
                                  onChange={(e) =>
                                    updateSelectedStat(idx, "adr", Number(e.target.value) || 0)
                                  }
                                  className="w-16 rounded border border-white/15 bg-black px-1.5 py-1 text-center text-xs text-zinc-200"
                                />
                              ) : (
                                row.adr
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-center">
                              {canEdit ? (
                                <button
                                  type="button"
                                  onClick={() => updateSelectedStat(idx, "isMvp", !row.isMvp)}
                                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                                    row.isMvp
                                      ? "bg-amber-400 text-black"
                                      : "border border-amber-400/30 text-amber-300"
                                  }`}
                                >
                                  {row.isMvp ? "★ MVP" : "MVP"}
                                </button>
                              ) : row.isMvp ? (
                                <span className="text-amber-400 font-bold">★</span>
                              ) : (
                                <span className="text-zinc-600">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add / Edit Match Modal (Coach Only) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-red-500/40 bg-[#0d0e13] p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="font-display text-xl font-bold text-white uppercase">
                {editingMatch ? "Редактировать матч" : "Добавить матч"}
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
                    placeholder="CIS CUP"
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
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Раздел (Статус)</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as MatchStatus })}
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  >
                    <option value="upcoming">Предстоящий</option>
                    <option value="live">LIVE (Текущий)</option>
                    <option value="finished">Предыдущий (Завершён)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">
                    Счёт (если завершён)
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

              {/* Lineup Picker for Who Plays */}
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-2">
                <div className="font-mono text-xs text-zinc-300">
                  Кто играет в этом матче (отметьте игроков):
                </div>
                <div className="flex flex-wrap gap-2">
                  {rosterPlayers.map((p) => {
                    const active = (form.lineup || []).includes(p.nickname);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => toggleLineupPlayer(p.nickname)}
                        className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold transition ${
                          active
                            ? "bg-[#ff1a24] text-white"
                            : "border border-white/15 bg-zinc-900 text-zinc-400 hover:text-white"
                        }`}
                      >
                        {p.nickname}
                      </button>
                    );
                  })}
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
