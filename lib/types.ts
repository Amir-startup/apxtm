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
}

export interface TablePlayer {
  id: string;
  nickname: string;
  realName?: string;
  role: string;
  division: string; // e.g., "Основной состав", "Академия", "Запас", "Кандидат"
  rating: string; // e.g., "1.28" or "2450 ELO"
  matchesPlayed: number;
  isMvp: boolean;
  isTopPerformer?: boolean; // "кто сегодня очень сильно и хорошо отыграл"
  notes?: string;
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
}

export interface ApexTeamData {
  teamName: string;
  tagline: string;
  seasonLabel: string;
  coach: CoachInfo;
  mainRoster: RosterMember[]; // 5 main + 2 sub = 7
  academyRoster: RosterMember[]; // 5 main + 2 sub = 7
  playersTable: TablePlayer[]; // 1 to infinity
  matches: TeamMatch[];
}
