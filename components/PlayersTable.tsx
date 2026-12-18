"use client";

import React, { useState } from "react";
import { TablePlayer } from "@/lib/types";

interface PlayersTableProps {
  players: TablePlayer[];
  canEdit: boolean;
  onAddPlayer: (player: Omit<TablePlayer, "id">) => void;
  onUpdatePlayer: (player: TablePlayer) => void;
  onDeletePlayer: (id: string) => void;
  onToggleMvp: (id: string) => void;
  onToggleTopPerformer: (id: string) => void;
}

const EMPTY_FORM: Omit<TablePlayer, "id"> = {
  nickname: "",
  realName: "",
  role: "DUELIST",
  division: "Основной состав",
  rating: "1.20",
  matchesPlayed: 0,
  isMvp: false,
  isTopPerformer: false,
  nominations: [],
  notes: "",
};

export function PlayersTable({
  players,
  canEdit,
  onAddPlayer,
  onUpdatePlayer,
  onDeletePlayer,
  onToggleMvp,
  onToggleTopPerformer,
}: PlayersTableProps) {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<TablePlayer | null>(null);
  const [form, setForm] = useState<Omit<TablePlayer, "id">>(EMPTY_FORM);
  const [nominationsInput, setNominationsInput] = useState("");

  const mvpPlayers = players.filter((p) => p.isMvp);
  const topTodayPlayers = players.filter((p) => p.isTopPerformer);

  const filtered = players.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.nickname.toLowerCase().includes(q) ||
      (p.realName || "").toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.division.toLowerCase().includes(q)
    );
  });

  const openAddModal = () => {
    setEditingPlayer(null);
    setForm(EMPTY_FORM);
    setNominationsInput("");
    setModalOpen(true);
  };

  const openEditModal = (player: TablePlayer) => {
    setEditingPlayer(player);
    setForm({
      nickname: player.nickname,
      realName: player.realName || "",
      role: player.role,
      division: player.division,
      rating: player.rating,
      matchesPlayed: player.matchesPlayed,
      isMvp: player.isMvp,
      isTopPerformer: Boolean(player.isTopPerformer),
      nominations: player.nominations || [],
      notes: player.notes || "",
    });
    setNominationsInput((player.nominations || []).join(", "));
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nickname.trim()) return;
    const parsedNominations = nominationsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = { ...form, nominations: parsedNominations };
    if (editingPlayer) {
      onUpdatePlayer({ ...payload, id: editingPlayer.id });
    } else {
      onAddPlayer(payload);
    }
    setModalOpen(false);
  };

  return (
    <section
      id="players-table"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 py-10 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-red-500 uppercase">
            <span className="h-2 w-2 bg-red-500" />
            ROSTER DATABASE // 1 TO ∞
          </div>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-wide text-white uppercase">
            ТАБЛИЦА ИГРОКОВ <span className="text-[#ff1a24]">APEX</span>
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Список игроков команды с текущим рейтингом, <span className="text-amber-400 font-semibold">MVP</span> и отметкой{" "}
            <span className="text-emerald-400 font-semibold">Топ игра сегодня</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск по нику, роли..."
            className="rounded-lg border border-white/15 bg-[#0c0d12] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-red-500 focus:outline-none"
          />
          {canEdit && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff1a24] px-4 py-2 font-mono text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(255,26,36,0.35)] hover:bg-red-500 transition"
            >
              + Добавить игрока
            </button>
          )}
        </div>
      </div>

      {/* MVP & Top Today Spotlights */}
      {(mvpPlayers.length > 0 || topTodayPlayers.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {mvpPlayers.length > 0 && (
            <div className="relative overflow-hidden rounded-2xl border border-amber-400/50 bg-gradient-to-r from-amber-500/15 via-red-600/15 to-[#0b0c10] p-4 sm:p-5 shadow-[0_0_30px_rgba(250,204,21,0.12)]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-black font-display text-xl font-black shadow-lg">
                  MVP
                </div>
                <div>
                  <div className="font-mono text-[11px] tracking-widest text-amber-300 uppercase">
                    ★ ТЕКУЩИЙ MVP КОМАНДЫ
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    {mvpPlayers.map((mvp) => (
                      <span
                        key={mvp.id}
                        className="font-display text-xl font-bold text-white uppercase"
                      >
                        {mvp.nickname}
                        <span className="ml-2 font-mono text-xs font-normal text-zinc-300">
                          ({mvp.role} • {mvp.rating})
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {topTodayPlayers.length > 0 && (
            <div className="relative overflow-hidden rounded-2xl border border-emerald-400/50 bg-gradient-to-r from-emerald-500/15 via-cyan-600/10 to-[#0b0c10] p-4 sm:p-5 shadow-[0_0_30px_rgba(16,185,129,0.12)]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400 text-black font-display text-xl font-black shadow-lg">
                  🔥
                </div>
                <div>
                  <div className="font-mono text-[11px] tracking-widest text-emerald-300 uppercase">
                    СИЛЬНО ОТЫГРАЛ СЕГОДНЯ
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    {topTodayPlayers.map((tp) => (
                      <span
                        key={tp.id}
                        className="font-display text-xl font-bold text-white uppercase"
                      >
                        {tp.nickname}
                        <span className="ml-2 font-mono text-xs font-normal text-zinc-300">
                          ({tp.role} • {tp.rating})
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0c10]">
        <table className="w-full min-w-[900px] text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-[#0f1016] font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
              <th className="py-3.5 px-4 w-14">#</th>
              <th className="py-3.5 px-4">Игрок</th>
              <th className="py-3.5 px-4">Роль</th>
              <th className="py-3.5 px-4">Состав</th>
              <th className="py-3.5 px-4">Рейтинг / Счёт</th>
              <th className="py-3.5 px-4">Матчи</th>
              <th className="py-3.5 px-4">Номинации</th>
              {canEdit && (
                <>
                  <th className="py-3.5 px-4 text-center">MVP</th>
                  <th className="py-3.5 px-4 text-center">Топ сегодня</th>
                  <th className="py-3.5 px-4 text-right">Действия</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={canEdit ? 10 : 7} className="py-10 text-center text-zinc-500 font-mono text-xs">
                  Игроков пока нет.
                </td>
              </tr>
            ) : (
              filtered.map((player, index) => (
                <tr
                  key={player.id}
                  className={`transition-colors ${
                    player.isMvp
                      ? "apex-mvp-row"
                      : player.isTopPerformer
                        ? "bg-emerald-500/10"
                        : "hover:bg-white/[0.03]"
                  }`}
                >
                  <td className="py-3.5 px-4 font-mono text-xs font-bold text-zinc-400">
                    {index + 1}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-base font-bold tracking-wide text-white uppercase">
                        {player.nickname}
                      </span>
                      {player.isMvp && (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-400 px-2 py-0.5 font-mono text-[10px] font-black text-black uppercase shadow">
                          ★ MVP
                        </span>
                      )}
                      {player.isTopPerformer && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-400 px-2 py-0.5 font-mono text-[10px] font-black text-black uppercase shadow">
                          🔥 ТОП СЕГОДНЯ
                        </span>
                      )}
                    </div>
                    {(player.realName || player.notes) && (
                      <div className="text-xs text-zinc-400 mt-0.5">
                        {player.realName}
                        {player.realName && player.notes ? " • " : ""}
                        {player.notes}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="rounded border border-white/10 bg-zinc-900 px-2 py-0.5 font-mono text-xs text-zinc-200">
                      {player.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-300">{player.division}</td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-red-400">
                    {player.rating}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-zinc-300">{player.matchesPlayed}</td>
                  <td className="py-3.5 px-4">
                    {(player.nominations?.length || 0) > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {player.nominations?.map((nom, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center rounded border border-purple-400/35 bg-purple-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-purple-200"
                          >
                            🏅 {nom}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="font-mono text-xs text-zinc-600">—</span>
                    )}
                  </td>
                  {canEdit && (
                    <>
                      <td className="py-3.5 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => onToggleMvp(player.id)}
                          className={`rounded-md px-3 py-1 font-mono text-[11px] font-bold uppercase transition ${
                            player.isMvp
                              ? "bg-amber-400 text-black hover:bg-amber-300 shadow"
                              : "border border-amber-400/30 bg-amber-400/10 text-amber-300 hover:bg-amber-400 hover:text-black"
                          }`}
                        >
                          {player.isMvp ? "★ MVP" : "Сделать MVP"}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => onToggleTopPerformer(player.id)}
                          className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition ${
                            player.isTopPerformer
                              ? "bg-emerald-400 text-black hover:bg-emerald-300 shadow"
                              : "border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400 hover:text-black"
                          }`}
                        >
                          {player.isTopPerformer ? "🔥 Топ" : "Отметить"}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(player)}
                            className="rounded border border-white/15 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-200 hover:border-red-500 hover:text-white transition"
                          >
                            Ред.
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeletePlayer(player.id)}
                            className="rounded border border-red-500/30 bg-red-950/30 px-2.5 py-1 font-mono text-[11px] text-red-300 hover:bg-red-600 hover:text-white transition"
                          >
                            Удалить
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Player Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-red-500/40 bg-[#0d0e13] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="font-display text-xl font-bold text-white uppercase">
                {editingPlayer ? "Редактировать игрока" : "Добавить игрока в таблицу"}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Никнейм *</label>
                  <input
                    type="text"
                    required
                    value={form.nickname}
                    onChange={(e) => setForm({ ...form, nickname: e.target.value })}
                    placeholder="Например: Tranki"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Имя</label>
                  <input
                    type="text"
                    value={form.realName || ""}
                    onChange={(e) => setForm({ ...form, realName: e.target.value })}
                    placeholder="Имя Фамилия"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Роль</label>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="DUELIST / IGL / AWP"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Состав</label>
                  <select
                    value={form.division}
                    onChange={(e) => setForm({ ...form, division: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  >
                    <option value="Основной состав">Основной состав</option>
                    <option value="Запас основы">Запас основы</option>
                    <option value="Кандидат">Кандидат / Тест</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Рейтинг / Счёт</label>
                  <input
                    type="text"
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: e.target.value })}
                    placeholder="1.25"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Матчей сыграно</label>
                  <input
                    type="number"
                    min={0}
                    value={form.matchesPlayed}
                    onChange={(e) =>
                      setForm({ ...form, matchesPlayed: Number(e.target.value) || 0 })
                    }
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-zinc-400 mb-1">
                  Номинации (через запятую, если есть)
                </label>
                <input
                  type="text"
                  value={nominationsInput}
                  onChange={(e) => setNominationsInput(e.target.value)}
                  placeholder="Например: MVP турнира, Лучший снайпер"
                  className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-zinc-400 mb-1">Заметка</label>
                <input
                  type="text"
                  value={form.notes || ""}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Комментарий или статистика"
                  className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isMvp}
                    onChange={(e) => setForm({ ...form, isMvp: e.target.checked })}
                    className="h-4 w-4 accent-amber-400"
                  />
                  <span className="font-mono text-xs text-amber-300 font-semibold">
                    ★ Назначить MVP
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(form.isTopPerformer)}
                    onChange={(e) => setForm({ ...form, isTopPerformer: e.target.checked })}
                    className="h-4 w-4 accent-emerald-400"
                  />
                  <span className="font-mono text-xs text-emerald-300 font-semibold">
                    🔥 Сильно отыграл сегодня
                  </span>
                </label>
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
                  {editingPlayer ? "Сохранить" : "Добавить"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
