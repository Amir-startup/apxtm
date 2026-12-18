"use client";

import React, { useState } from "react";
import { DivisionType, RosterMember } from "@/lib/types";
import { CountryFlag, COUNTRY_OPTIONS } from "./CountryFlag";
import { PlayerSilhouette } from "./PlayerSilhouette";

interface RosterSectionProps {
  mainRoster: RosterMember[];
  academyRoster: RosterMember[];
  editMode: boolean;
  onToggleEditMode: () => void;
  onUpdateMember: (division: DivisionType, updated: RosterMember) => void;
  editingMember: { division: DivisionType; member: RosterMember } | null;
  setEditingMember: (val: { division: DivisionType; member: RosterMember } | null) => void;
}

function RosterCard({
  member,
  division,
  editMode,
  onEdit,
}: {
  member: RosterMember;
  division: DivisionType;
  editMode: boolean;
  onEdit: () => void;
}) {
  const isSub = member.slotType === "sub";

  return (
    <div
      onClick={editMode ? onEdit : undefined}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
        isSub
          ? "border-amber-500/30 bg-[#0e0f14] hover:border-amber-400/70"
          : "border-white/15 bg-[#101218] hover:border-red-500/80 hover:shadow-[0_0_28px_rgba(255,26,36,0.22)]"
      } ${editMode ? "cursor-pointer ring-1 ring-red-500/40" : ""}`}
    >
      {/* Top Nickname Header like Image 2 */}
      <div className="flex items-center justify-between px-3.5 pt-3 pb-2 bg-[#0a0b0f] border-b border-white/5">
        <span className="font-display text-base sm:text-lg font-bold tracking-wider text-white uppercase truncate">
          {member.nickname}
        </span>
        <span
          className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
            isSub
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
              : "bg-red-600/20 text-red-400 border border-red-500/30"
          }`}
        >
          {isSub ? "ЗАПАС" : "ОСНОВА"}
        </span>
      </div>

      {/* Player Portrait Area (Image 2 Card Style) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-[#9eb2c4]/20 via-[#1f2630]/40 to-[#0c0d11]">
        <PlayerSilhouette photoUrl={member.photoUrl} nickname={member.nickname} variant="card" />

        {/* Country Flag + Nickname Overlay on left side like Image 2 */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-1.5 rounded-md bg-black/55 backdrop-blur-sm p-2 border border-white/10">
          <CountryFlag code={member.countryCode} className="w-7 h-4" />
          <span className="font-display text-xs font-bold tracking-wider text-white uppercase">
            {member.nickname}
          </span>
          <span className="font-mono text-[9px] text-red-400 uppercase">{member.role}</span>
        </div>

        {/* Bottom gradient + Real Name & Division */}
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent p-3.5 pt-10">
          <div className="font-display text-sm font-bold tracking-wide text-white uppercase">
            {member.nickname}
          </div>
          <div className="text-xs text-zinc-300 truncate">{member.realName || "Игрок Apex"}</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
              {division === "main" ? "APEX MAIN" : "APEX ACADEMY"}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200 hover:bg-red-600 hover:text-white transition"
            >
              Изм.
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RosterSection({
  mainRoster,
  academyRoster,
  editMode,
  onToggleEditMode,
  onUpdateMember,
  editingMember,
  setEditingMember,
}: RosterSectionProps) {
  const mainStarters = mainRoster.filter((p) => p.slotType === "main").slice(0, 5);
  const mainSubs = mainRoster.filter((p) => p.slotType === "sub").slice(0, 2);

  const acadStarters = academyRoster.filter((p) => p.slotType === "main").slice(0, 5);
  const acadSubs = academyRoster.filter((p) => p.slotType === "sub").slice(0, 2);

  const [photoInputMode, setPhotoInputMode] = useState<"url" | "file">("file");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingMember) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setEditingMember({
          ...editingMember,
          member: { ...editingMember.member, photoUrl: reader.result },
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="rosters" className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 py-10 space-y-14">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-red-500 uppercase">
            <span className="h-2 w-2 bg-red-500" />
            ACTIVE LINEUPS // 7 MAIN + 7 ACADEMY
          </div>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-wide text-white uppercase">
            СОСТАВЫ КОМАНДЫ <span className="text-[#ff1a24]">APEX TEAM</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleEditMode}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition ${
            editMode
              ? "bg-[#ff1a24] text-white shadow-[0_0_20px_rgba(255,26,36,0.45)]"
              : "border border-red-500/40 bg-red-950/30 text-red-200 hover:bg-red-600 hover:text-white"
          }`}
        >
          {editMode ? "✓ Готово (Режим редактирования)" : "✎ Редактировать состав"}
        </button>
      </div>

      {/* MAIN ROSTER: 5 Main + 2 Subs */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1.5 bg-[#ff1a24] rounded-full" />
            <h3 className="font-display text-2xl font-bold tracking-wider text-white uppercase">
              Основной состав
            </h3>
            <span className="rounded-full border border-red-500/30 bg-red-950/40 px-3 py-0.5 font-mono text-xs text-red-300">
              5 Основных + 2 Запасных
            </span>
          </div>
        </div>

        {/* 5 Starters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {mainStarters.map((player) => (
            <RosterCard
              key={player.id}
              member={player}
              division="main"
              editMode={editMode}
              onEdit={() => setEditingMember({ division: "main", member: { ...player } })}
            />
          ))}
        </div>

        {/* 2 Substitutes */}
        <div className="pt-2">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-widest text-amber-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Запасные игроки основы (2)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mainSubs.map((player) => (
              <RosterCard
                key={player.id}
                member={player}
                division="main"
                editMode={editMode}
                onEdit={() => setEditingMember({ division: "main", member: { ...player } })}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ACADEMY ROSTER: 5 Main + 2 Subs */}
      <div className="space-y-6 rounded-2xl border border-white/10 bg-[#090a0e] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1.5 bg-zinc-400 rounded-full" />
            <h3 className="font-display text-2xl font-bold tracking-wider text-white uppercase">
              Академия <span className="text-red-500">APEX ACADEMY</span>
            </h3>
            <span className="rounded-full border border-white/15 bg-zinc-900 px-3 py-0.5 font-mono text-xs text-zinc-300">
              5 Основных + 2 Запасных
            </span>
          </div>
        </div>

        {/* 5 Academy Starters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {acadStarters.map((player) => (
            <RosterCard
              key={player.id}
              member={player}
              division="academy"
              editMode={editMode}
              onEdit={() => setEditingMember({ division: "academy", member: { ...player } })}
            />
          ))}
        </div>

        {/* 2 Academy Substitutes */}
        <div className="pt-2">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-widest text-amber-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Запасные игроки академии (2)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {acadSubs.map((player) => (
              <RosterCard
                key={player.id}
                member={player}
                division="academy"
                editMode={editMode}
                onEdit={() => setEditingMember({ division: "academy", member: { ...player } })}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Edit Roster Member Modal */}
      {editingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-red-500/40 bg-[#0d0e13] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <div className="font-mono text-[10px] tracking-widest text-red-400 uppercase">
                  {editingMember.division === "main" ? "Основной состав" : "Академия"}{" "}
                  {"//"}{" "}
                  {editingMember.member.slotType === "main" ? "Основа" : "Запас"}
                </div>
                <h4 className="font-display text-xl font-bold text-white uppercase">
                  Редактировать игрока
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateMember(editingMember.division, editingMember.member);
                setEditingMember(null);
              }}
              className="mt-4 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Никнейм</label>
                  <input
                    type="text"
                    required
                    value={editingMember.member.nickname}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        member: { ...editingMember.member, nickname: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Имя Фамилия</label>
                  <input
                    type="text"
                    value={editingMember.member.realName}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        member: { ...editingMember.member, realName: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Роль</label>
                  <input
                    type="text"
                    value={editingMember.member.role}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        member: { ...editingMember.member, role: e.target.value },
                      })
                    }
                    placeholder="IGL / DUELIST / AWP"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-zinc-400 mb-1">Страна</label>
                  <select
                    value={editingMember.member.countryCode}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        member: { ...editingMember.member, countryCode: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  >
                    {COUNTRY_OPTIONS.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Photo Upload or URL */}
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-300">Фото игрока</span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setPhotoInputMode("file")}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        photoInputMode === "file"
                          ? "bg-red-600 text-white"
                          : "bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      Файл
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhotoInputMode("url")}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        photoInputMode === "url"
                          ? "bg-red-600 text-white"
                          : "bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      Ссылка URL
                    </button>
                  </div>
                </div>

                {photoInputMode === "file" ? (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="block w-full text-xs text-zinc-400 file:mr-3 file:rounded-md file:border-0 file:bg-red-600/20 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-red-300 hover:file:bg-red-600/30"
                  />
                ) : (
                  <input
                    type="url"
                    value={editingMember.member.photoUrl || ""}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        member: { ...editingMember.member, photoUrl: e.target.value },
                      })
                    }
                    placeholder="https://example.com/player.jpg"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 text-xs text-white focus:border-red-500 focus:outline-none"
                  />
                )}

                {editingMember.member.photoUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setEditingMember({
                        ...editingMember,
                        member: { ...editingMember.member, photoUrl: undefined },
                      })
                    }
                    className="text-[11px] font-mono text-red-400 hover:underline"
                  >
                    Сбросить фото (вернуть стандартный силуэт)
                  </button>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/5"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#ff1a24] px-5 py-2 text-xs font-bold text-white hover:bg-red-500 transition"
                >
                  Сохранить изменения
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
