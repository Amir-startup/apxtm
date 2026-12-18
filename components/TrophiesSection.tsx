"use client";

import React, { useState } from "react";
import { TablePlayer, TrophyItem } from "@/lib/types";

interface TrophiesSectionProps {
  trophies: TrophyItem[];
  players: TablePlayer[];
  canEdit: boolean;
  onAddTrophy: (trophy: Omit<TrophyItem, "id">) => void;
  onUpdateTrophy: (trophy: TrophyItem) => void;
  onDeleteTrophy: (id: string) => void;
}

const EMPTY_TROPHY: Omit<TrophyItem, "id"> = {
  title: "",
  tournament: "",
  placement: "🏆 1 МЕСТО",
  date: "2026-12-18",
  imageUrl: "",
  description: "",
};

export function TrophiesSection({
  trophies,
  players,
  canEdit,
  onAddTrophy,
  onUpdateTrophy,
  onDeleteTrophy,
}: TrophiesSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTrophy, setEditingTrophy] = useState<TrophyItem | null>(null);
  const [form, setForm] = useState<Omit<TrophyItem, "id">>(EMPTY_TROPHY);

  const nominatedPlayers = players.filter((p) => (p.nominations?.length || 0) > 0);

  const openAdd = () => {
    setEditingTrophy(null);
    setForm(EMPTY_TROPHY);
    setModalOpen(true);
  };

  const openEdit = (t: TrophyItem) => {
    setEditingTrophy(t);
    setForm({
      title: t.title,
      tournament: t.tournament,
      placement: t.placement,
      date: t.date,
      imageUrl: t.imageUrl || "",
      description: t.description || "",
    });
    setModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, imageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingTrophy) {
      onUpdateTrophy({ ...form, id: editingTrophy.id });
    } else {
      onAddTrophy(form);
    }
    setModalOpen(false);
  };

  return (
    <section
      id="trophies"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 py-10 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-amber-400 uppercase">
            <span className="h-2 w-2 bg-amber-400" />
            TROPHY CABINET & ACHIEVEMENTS
          </div>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-wide text-white uppercase">
            ТРОФЕИ И <span className="text-amber-400">ДОСТИЖЕНИЯ</span>
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Кубки, финалы и индивидуальные номинации игроков команды{" "}
            <span className="text-red-400 font-semibold">APEX TEAM</span>.
          </p>
        </div>

        {canEdit && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-black uppercase shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:bg-amber-300 transition self-start sm:self-auto"
          >
            + Добавить трофей
          </button>
        )}
      </div>

      {/* Trophies Grid */}
      {trophies.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0b0c10] py-10 text-center font-mono text-xs text-zinc-500">
          Трофеев пока нет.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {trophies.map((trophy) => (
            <div
              key={trophy.id}
              className="group relative overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-br from-[#141008] via-[#0b0c10] to-[#08090d] shadow-[0_0_30px_rgba(250,204,21,0.08)]"
            >
              {trophy.imageUrl && (
                <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-amber-400/20 bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={trophy.imageUrl}
                    alt={trophy.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-black/40" />
                  <span className="absolute top-3 left-3 rounded-md bg-amber-400 px-3 py-1 font-mono text-xs font-black text-black uppercase shadow-lg">
                    {trophy.placement}
                  </span>
                </div>
              )}

              <div className="p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-wider text-amber-300 uppercase">
                    {trophy.tournament}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{trophy.date}</span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                  {trophy.title}
                </h3>

                {trophy.description && (
                  <p className="text-sm text-zinc-300 leading-relaxed">{trophy.description}</p>
                )}

                {canEdit && (
                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => openEdit(trophy)}
                      className="rounded border border-white/15 bg-zinc-900 px-3 py-1 font-mono text-[11px] text-zinc-200 hover:border-amber-400"
                    >
                      Редактировать
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteTrophy(trophy.id)}
                      className="rounded border border-red-500/30 bg-red-950/30 px-3 py-1 font-mono text-[11px] text-red-300 hover:bg-red-600 hover:text-white"
                    >
                      Удалить
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Player Nominations Showcase */}
      <div className="rounded-2xl border border-white/10 bg-[#0b0c10] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[11px] tracking-widest text-purple-400 uppercase">
              PLAYER AWARDS & NOMINATIONS
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white uppercase">
              Номинации игроков
            </h3>
          </div>
          <span className="font-mono text-xs text-zinc-500">
            Всего с номинациями: {nominatedPlayers.length}
          </span>
        </div>

        {nominatedPlayers.length === 0 ? (
          <div className="font-mono text-xs text-zinc-500">
            Пока ни у кого нет номинаций.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {nominatedPlayers.map((player) => (
              <div
                key={player.id}
                className="flex flex-col justify-between rounded-xl border border-purple-500/25 bg-purple-950/10 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-white uppercase">
                    {player.nickname}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">
                    {player.role}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {player.nominations?.map((nom, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-300"
                    >
                      🏅 {nom}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Trophy Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-amber-400/40 bg-[#0d0e13] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="font-display text-xl font-bold text-white uppercase">
                {editingTrophy ? "Редактировать трофей" : "Добавить трофей / достижение"}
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
                  Название трофея / события *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="CIS CUP SEASON 3 — ФИНАЛ"
                  className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Турнир</label>
                  <input
                    type="text"
                    value={form.tournament}
                    onChange={(e) => setForm({ ...form, tournament: e.target.value })}
                    placeholder="BloxStrike // CIS CUP S3"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">
                    Место / Награда
                  </label>
                  <input
                    type="text"
                    value={form.placement}
                    onChange={(e) => setForm({ ...form, placement: e.target.value })}
                    placeholder="🏆 1 МЕСТО"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Дата</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">
                    Картинка (файл или URL)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="block w-full text-xs text-zinc-400 file:mr-2 file:rounded file:border-0 file:bg-amber-400/20 file:px-2.5 file:py-1.5 file:text-xs file:font-semibold file:text-amber-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-zinc-400 mb-1">Описание</label>
                <textarea
                  rows={2}
                  value={form.description || ""}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Краткое описание достижения..."
                  className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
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
                  className="rounded-lg bg-amber-400 px-5 py-2 text-xs font-bold text-black hover:bg-amber-300 transition"
                >
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
