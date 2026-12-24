export type CategoryId =
  | 'general'
  | 'food'
  | 'animals'
  | 'nature'
  | 'history'
  | 'science'
  | 'geography'
  | 'sports'
  | 'technology'
  | 'entertainment'
  | 'custom';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type DifficultyFilter = 'all' | DifficultyLevel;
export type GameMode = 'individual' | 'team';
export type ThemeId = 'classic' | 'fire' | 'newroz';

export type LifelineType = 'fiftyFifty' | 'extraTime' | 'skipQuestion';

export interface PlayerLifelines {
  fiftyFifty: boolean;
  extraTime: boolean;
  skipQuestion: boolean;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  subtitle: string;
  icon:
    | 'Sparkles'
    | 'UtensilsCrossed'
    | 'PawPrint'
    | 'Trees'
    | 'Landmark'
    | 'FlaskConical'
    | 'Globe2'
    | 'Trophy'
    | 'Cpu'
    | 'Clapperboard'
    | 'PenLine';
  gradient: string;
  accentHex: string;
}

export interface Question {
  id: string;
  category: CategoryId;
  difficulty?: DifficultyLevel;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  isCustom?: boolean;
  flagCode?: 'kurdistan' | 'japan' | 'france' | 'italy' | 'germany' | 'brazil';
}

export interface Player {
  id: string;
  name: string;
  color: string;
  avatar?: string;
  score: number;
  correctCount: number;
  totalAnswered: number;
  streak: number;
  bestStreak: number;
  totalResponseTimeMs: number;
  teamId?: string;
  targetQuestions: number;
  lifelines: PlayerLifelines;
}

export interface TeamMeta {
  id: string;
  name: string;
  color: string;
}

export type GamePhase = 'setup' | 'playing' | 'results';

export interface TurnAnswerState {
  selectedIndex: number | null;
  timedOut: boolean;
  isCorrect: boolean;
  pointsAwarded: number;
  basePoints: number;
  speedBonus: number;
  multiplier: 1 | 2;
}

export interface ActiveGameState {
  phase: GamePhase;
  mode: GameMode;
  teams: TeamMeta[];
  players: Player[];
  selectedCategories: CategoryId[];
  difficultyFilter: DifficultyFilter;
  doublePointsFinalRound: boolean;
  passPhoneScreen: boolean;
  waitingForHandoff: boolean;
  totalRounds: number;
  currentRound: number;
  currentPlayerIndex: number;
  questionQueue: string[];
  usedQuestionIds: string[];
  playerTurnOrder: number[];
  currentQueueIndex: number;
  eliminatedOptions: number[];
  timeRemaining: number;
  maxTimeForTurn: number;
  isPaused: boolean;
  answerState: TurnAnswerState | null;
  updatedAt: number;
}

export interface MatchHistoryEntry {
  id: string;
  playedAt: number;
  totalRounds: number;
  playerCount: number;
  mode: GameMode;
  winners: { name: string; score: number; color: string }[];
  categories: CategoryId[];
}

export interface SavedPlayer {
  id: string;
  name: string;
  color: string;
  avatar?: string;
  teamId?: string;
  questionCount?: number;
}

export interface SavedAppData {
  players: SavedPlayer[];
  teams: TeamMeta[];
  gameMode: GameMode;
  selectedCategories: CategoryId[];
  difficultyFilter: DifficultyFilter;
  doublePointsFinalRound: boolean;
  passPhoneScreen: boolean;
  theme: ThemeId;
  totalRounds: number;
  soundEnabled: boolean;
  customQuestions: Question[];
  activeGame: ActiveGameState | null;
  history: MatchHistoryEntry[];
}
