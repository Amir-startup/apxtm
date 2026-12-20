export type RosterSlotType = "main" | "sub";

export type DivisionType = "main" | "academy";

export interface RosterMember {
  id: string;
  nickname: string;
  realName: string;
  role: string;
  countryCode: string; // e.g., "RU", "KZ", "UA", "BR", "US", "DE", "SE", "GB", "CA"
  slotType: RosterSlotType; // "main" (5) | "sub" (2)
  photoUrl?: string; // custom URL or base64 data URL
  tagline?: string;
  bio?: string; // Кто он в команде
  originStory?: string; // С чего начинал
}

export interface TablePlayer {
  id: string;
  nickname: string;
  realName?: string;
  role: string;
  division: string; // e.g., "Основной состав", "Запас основы", "Кандидат"
  rating: string; // e.g., "1.28" or "2450 ELO"
  matchesPlayed: number;
  isMvp: boolean;
  isTopPerformer?: boolean; // "кто сегодня очень сильно и хорошо отыграл"
  nominations?: string[]; // e.g. ["MVP турнира", "Лучший снайпер"]
  notes?: string;
}

export interface TrophyItem {
  id: string;
  title: string;
  tournament: string;
  placement: string; // e.g., "1 МЕСТО", "ФИНАЛ"
  date: string;
  imageUrl?: string;
  description?: string;
}

export interface MatchPlayerStat {
  nickname: string;
  kills: number;
  deaths: number;
  assists: number;
  adr: number;
  isMvp?: boolean;
}

export interface CoachInfo {
  nickname: string;
  realName: string;
  role: string;
  photoUrl?: string;
  password: string;
}

export type MatchStatus = "upcoming" | "live" | "finished";

export interface TeamMatch {
  id: string;
  title: string; // e.g., "Apex Team VS Furia"
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  tournament?: string;
  format?: string; // e.g., "BO3", "BO1"
  status: MatchStatus;
  score?: string; // e.g., "2 : 1"
  lineup?: string[]; // Players playing in upcoming/live match
  playerStats?: MatchPlayerStat[]; // CS-style TAB stats for finished match
}

export interface ApexTeamData {
  teamName: string;
  tagline: string;
  seasonLabel: string;
  coach: CoachInfo;
  mainRoster: RosterMember[]; // 5 main + 2 sub = 7
  academyRoster: RosterMember[]; // kept optional/empty for backward compatibility
  playersTable: TablePlayer[]; // 1 to infinity
  trophies: TrophyItem[];
  matches: TeamMatch[];
}
