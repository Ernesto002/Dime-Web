// TypeScript mirrors of the FastAPI Pydantic schemas the web MVP needs.
// Wire format is snake_case (matches `app/schemas.py` on the backend);
// `lib/api.ts` camelCases at decode time so the rest of the codebase stays
// idiomatic.
//
// Only the fields actually consumed by the four MVP pages (landing, player,
// team, game) are typed. Add fields as pages grow; don't pre-declare the
// entire backend surface.

export type Player = {
  id: string;
  fullName: string;
  firstName: string;
  lastName: string;
  teamId: string;
  teamName: string;
  teamAbbreviation: string;
  position: string;
  jerseyNumber: string;
  heightInches: number;
  weightLbs: number;
  age: number;
  yearsExperience: number;
  imageUrl: string;
  isActive: boolean;
};

export type PlayerStats = {
  playerId: string;
  season: string;
  gamesPlayed: number;
  minutesPerGame: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fieldGoalPct: number;
  threePointPct: number;
  freeThrowPct: number;
  plusMinus: number;
  trueShootingPct: number;
  playerEfficiencyRating: number;
  winShares: number;
  boxPlusMinus: number;
  valueOverReplacement: number;
};

export type ProprietaryMetrics = {
  playerId: string;
  lastUpdated: string;
  gravityScore: number;
  clutchDelta: number;
  loadIndex: number;
  shotQualityIndex: number;
  creationBurden: number;
  defenseDisruption: number;
  agingCurveFit: number;
};

export type Team = {
  id: string;
  name: string;
  city: string;
  abbreviation: string;
  conference: string;
  division: string;
  primaryColorHex: string;
  secondaryColorHex: string;
  arenaName: string;
  foundedYear: number;
  wins: number;
  losses: number;
  conferenceRank: number;
  netRating: number;
};

export type TeamSummary = {
  id: string;
  name: string;
  abbreviation: string;
  score: number;
};

export type Game = {
  id: string;
  homeTeam: TeamSummary;
  awayTeam: TeamSummary;
  homeScore: number;
  awayScore: number;
  status: "scheduled" | "live" | "final";
  quarter: number | null;
  timeRemaining: string | null;
  gameDate: string;
  arena: string;
};

export type QuarterScore = {
  quarter: number;
  homeScore: number;
  awayScore: number;
};

export type WinProbabilityPoint = {
  minute: number;
  quarter: number;
  homeWinProbability: number;
};

export type PlayerLeader = {
  playerId: string;
  playerName: string;
  teamAbbreviation: string;
  points: number;
  rebounds: number;
  assists: number;
};

export type GameDetail = {
  game: Game;
  quarterScores: QuarterScore[];
  winProbability: WinProbabilityPoint[];
  homeLeaders: PlayerLeader[];
  awayLeaders: PlayerLeader[];
};
