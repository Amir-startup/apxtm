"use client";

import React, { useState } from "react";
import { CoachInfo, TablePlayer } from "@/lib/types";

interface CoachPanelProps {
  coach: CoachInfo;
  players: TablePlayer[];
  onUpdateCoach: (coach: CoachInfo) => void;
  onAddPlayer: (player: Omit<TablePlayer, "id">) => void;
  onUpdatePlayer: (player: TablePlayer) => void;
  onDeletePlayer: (id: string) => void;
  onToggleMvp: (id: string) => void;
  onToggleTopPerformer: (id: string) => void;
  onOpenRosterEdit: () => void;
}

export function CoachPanel({
  coach,
  players,
  onUpdateCoach,
  onAddPlayer,
  onUpdatePlayer,
  onDeletePlayer,
  onToggleMvp,
  onToggleTopPerformer,
  onOpenRosterEdit,
}: CoachPanelProps) {
  const [passwordInput, setPasswordInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState("");

  const [newNickname, setNewNickname] = useState("");
  const [newRealName, setNewRealName] = useState("");
  const [newRole, setNewRole] = useState("DUELIST");
  const [newDivision, setNewDivision] = useState("Основной состав");
  const [newRating, setNewRating] = useState("1.25");

  const [coachForm, setCoachForm] = useState<CoachInfo>(coach);
  const [editingCoach, setEditingCoach] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === (coach.password || "apex2026")) {
      setUnlocked(true);
      setAuthError("");
      setPasswordInput("");
    } else {
      setAuthError("Неверный пароль тренера / капитана");
    }
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNickname.trim()) return;
    onAddPlayer({
      nickname: newNickname.trim(),
      realName: newRealName.trim(),
      role: newRole.trim() || "FLEX",
      division: newDivision,
      rating: newRating.trim() || "1.00",
      matchesPlayed: 1,
      isMvp: false,
      isTopPerformer: false,
      notes: "Добавлено тренером",
    });
    setNewNickname("");
    setNewRealName("");
    setNewRating("1.25");
  };

  return (
    <section
      id="coach-panel"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 pt-6 pb-14 space-y-6"
    >
      {/* Coach & Captain Showcase Card */}
      <div className="relative overflow-hidden rounded-2xl border border-red-500/40 bg-gradient-to-br from-[#12070a] via-[#0b0c10] to-[#08080b] p-5 sm:p-7 shadow-[0_0_40px_rgba(255,26,36,0.14)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left: Coach Photo + Identity */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative h-36 w-32 sm:h-40 sm:w-36 shrink-0 overflow-hidden rounded-xl border border-red-500/50 bg-gradient-to-b from-zinc-900 to-black shadow-lg">
              {coach.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coach.photoUrl}
                  alt={coach.nickname}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-3xl font-bold text-red-500">
                  {coach.nickname[0]}
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-2 py-1.5 text-center">
                <span className="font-mono text-[9px] font-bold tracking-widest text-red-400 uppercase">
                  APEX TEAM
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-950/50 px-3 py-0.5 font-mono text-[11px] font-bold tracking-widest text-red-300 uppercase">
                <span className="h-2 w-2 rounded-full bg-[#ff1a24] animate-pulse" />
                {coach.role || "COACH / CAPTAIN"}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-white uppercase">
                {coach.nickname}
              </h2>
              <p className="text-base sm:text-lg font-medium text-zinc-300">{coach.realName}</p>
              <p className="font-mono text-xs text-zinc-500">
                ПАНЕЛЬ КАПИТАНА И ТРЕНЕРА // УПРАВЛЕНИЕ СОСТАВОМ, MVP И ОЦЕНКАМИ ИГРОКОВ
              </p>
            </div>
          </div>

          {/* Right: Password Gate or Unlocked Controls */}
          <div className="w-full lg:w-auto lg:min-w-[360px]">
            {!unlocked ? (
              <form
                onSubmit={handleUnlock}
                className="rounded-xl border border-white/10 bg-black/60 p-4 space-y-3"
              >
                <div className="font-mono text-xs font-bold tracking-wider text-zinc-300 uppercase">
                  🔒 Вход для тренера / капитана
                </div>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Введите пароль тренера..."
                    className="flex-1 rounded-lg border border-white/15 bg-[#0b0c10] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-red-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#ff1a24] px-4 py-2 font-mono text-xs font-bold uppercase text-white hover:bg-red-500 transition"
                  >
                    Войти
                  </button>
                </div>
                {authError && <div className="font-mono text-xs text-red-400">{authError}</div>}
                <div className="font-mono text-[10px] text-zinc-500">
                  Пароль по умолчанию: <code className="text-zinc-300">apex2026</code>
                </div>
              </form>
            ) : (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-300 uppercase">
                    ✓ Доступ тренера открыт
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCoachForm(coach);
                        setEditingCoach((v) => !v);
                      }}
                      className="rounded border border-white/15 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-200 hover:border-red-500"
                    >
                      Настройки тренера
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnlocked(false)}
                      className="rounded border border-red-500/30 bg-red-950/40 px-2.5 py-1 font-mono text-[11px] text-red-300 hover:bg-red-600 hover:text-white"
                    >
                      Выйти
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onOpenRosterEdit}
                    className="rounded-lg bg-[#ff1a24] px-3.5 py-2 font-mono text-xs font-bold text-white uppercase hover:bg-red-500 transition"
                  >
                    ✎ Редактировать основной состав
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Unlocked Full Coach Workspace */}
        {unlocked && (
          <div className="mt-6 border-t border-white/10 pt-6 space-y-6">
            {/* Optional Coach Profile & Password Editor */}
            {editingCoach && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onUpdateCoach(coachForm);
                  setEditingCoach(false);
                }}
                className="rounded-xl border border-white/10 bg-black/50 p-4 grid grid-cols-1 sm:grid-cols-4 gap-3"
              >
                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 mb-1">
                    Ник капитана/тренера
                  </label>
                  <input
                    type="text"
                    value={coachForm.nickname}
                    onChange={(e) => setCoachForm({ ...coachForm, nickname: e.target.value })}
                    className="w-full rounded border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 mb-1">
                    Имя Фамилия
                  </label>
                  <input
                    type="text"
                    value={coachForm.realName}
                    onChange={(e) => setCoachForm({ ...coachForm, realName: e.target.value })}
                    className="w-full rounded border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 mb-1">
                    Новый пароль
                  </label>
                  <input
                    type="text"
                    value={coachForm.password}
                    onChange={(e) => setCoachForm({ ...coachForm, password: e.target.value })}
                    className="w-full rounded border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full rounded bg-emerald-500 px-3 py-1.5 font-mono text-xs font-bold text-black hover:bg-emerald-400"
                  >
                    Сохранить профиль
                  </button>
                </div>
              </form>
            )}

            {/* Quick Add Player Form */}
            <form
              onSubmit={handleQuickAdd}
              className="rounded-xl border border-white/10 bg-black/50 p-4 space-y-3"
            >
              <div className="font-mono text-xs font-bold text-red-400 uppercase">
                + Быстро добавить игрока в таблицу
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
                <input
                  type="text"
                  required
                  value={newNickname}
                  onChange={(e) => setNewNickname(e.target.value)}
                  placeholder="Никнейм *"
                  className="rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={newRealName}
                  onChange={(e) => setNewRealName(e.target.value)}
                  placeholder="Имя"
                  className="rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  placeholder="Роль"
                  className="rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
                <select
                  value={newDivision}
                  onChange={(e) => setNewDivision(e.target.value)}
                  className="rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                >
                  <option value="Основной состав">Основной состав</option>
                  <option value="Запас основы">Запас основы</option>
                  <option value="Академия">Академия</option>
                  <option value="Запас академии">Запас академии</option>
                  <option value="Кандидат">Кандидат</option>
                </select>
                <input
                  type="text"
                  value={newRating}
                  onChange={(e) => setNewRating(e.target.value)}
                  placeholder="Счёт / Рейтинг"
                  className="rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#ff1a24] px-4 py-2 font-mono text-xs font-bold uppercase text-white hover:bg-red-500 transition"
                >
                  Добавить
                </button>
              </div>
            </form>

            {/* Quick Table Management: Score, MVP, Top Today, Delete */}
            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-zinc-300 uppercase">
                Быстрое управление таблицей (счёт, MVP, топ сегодня)
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/50">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 font-mono text-[10px] text-zinc-400 uppercase">
                      <th className="py-2.5 px-3">Игрок</th>
                      <th className="py-2.5 px-3">Счёт / Рейтинг</th>
                      <th className="py-2.5 px-3">Матчи</th>
                      <th className="py-2.5 px-3 text-center">MVP</th>
                      <th className="py-2.5 px-3 text-center">Сильно отыграл сегодня</th>
                      <th className="py-2.5 px-3 text-right">Удалить</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {players.map((player) => (
                      <tr key={player.id} className="hover:bg-white/[0.03]">
                        <td className="py-2.5 px-3 font-display font-bold text-white uppercase">
                          {player.nickname}
                          <span className="ml-2 font-mono text-[10px] font-normal text-zinc-400">
                            {player.division}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <input
                            type="text"
                            value={player.rating}
                            onChange={(e) =>
                              onUpdatePlayer({ ...player, rating: e.target.value })
                            }
                            className="w-24 rounded border border-white/15 bg-zinc-950 px-2 py-1 font-mono text-xs text-red-400 focus:border-red-500 focus:outline-none"
                          />
                        </td>
                        <td className="py-2.5 px-3">
                          <input
                            type="number"
                            min={0}
                            value={player.matchesPlayed}
                            onChange={(e) =>
                              onUpdatePlayer({
                                ...player,
                                matchesPlayed: Number(e.target.value) || 0,
                              })
                            }
                            className="w-20 rounded border border-white/15 bg-zinc-950 px-2 py-1 font-mono text-xs text-zinc-200 focus:border-red-500 focus:outline-none"
                          />
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => onToggleMvp(player.id)}
                            className={`rounded px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                              player.isMvp
                                ? "bg-amber-400 text-black"
                                : "border border-amber-400/30 text-amber-300 hover:bg-amber-400 hover:text-black"
                            }`}
                          >
                            {player.isMvp ? "★ MVP" : "MVP"}
                          </button>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => onToggleTopPerformer(player.id)}
                            className={`rounded px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                              player.isTopPerformer
                                ? "bg-emerald-400 text-black"
                                : "border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400 hover:text-black"
                            }`}
                          >
                            {player.isTopPerformer ? "🔥 Топ сегодня" : "Отметить"}
                          </button>
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => onDeletePlayer(player.id)}
                            className="rounded border border-red-500/30 px-2.5 py-1 font-mono text-[11px] text-red-300 hover:bg-red-600 hover:text-white"
                          >
                            Убрать
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
