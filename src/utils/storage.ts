import { ALL_CATEGORY_IDS, PLAYER_AVATAR_COLORS } from '../data/categories';
import type {
  ActiveGameState,
  DifficultyFilter,
  GameMode,
  MatchHistoryEntry,
  Question,
  SavedAppData,
  TeamMeta,
  ThemeId,
} from '../types/game';

const STORAGE_KEY = 'pito_quiz_game_v1';

export const DEFAULT_TEAMS: TeamMeta[] = [
  { id: 'team-1', name: 'تیمی سوور', color: '#ef4444' },
  { id: 'team-2', name: 'تیمی شین', color: '#3b82f6' },
  { id: 'team-3', name: 'تیمی سەوز', color: '#10b981' },
];

const DEFAULT_DATA: SavedAppData = {
  players: [
    { id: 'starter-1', name: 'ئازاد', color: PLAYER_AVATAR_COLORS[0], teamId: 'team-1', questionCount: 10 },
    { id: 'starter-2', name: 'شیلان', color: PLAYER_AVATAR_COLORS[1], teamId: 'team-2', questionCount: 10 },
  ],
  teams: DEFAULT_TEAMS.slice(0, 2),
  gameMode: 'individual',
  selectedCategories: ALL_CATEGORY_IDS,
  difficultyFilter: 'all',
  doublePointsFinalRound: true,
  passPhoneScreen: true,
  theme: 'classic',
  totalRounds: 10,
  soundEnabled: true,
  customQuestions: [],
  activeGame: null,
  history: [],
};

const VALID_DIFFICULTIES: DifficultyFilter[] = ['all', 'easy', 'medium', 'hard'];
const VALID_MODES: GameMode[] = ['individual', 'team'];
const VALID_THEMES: ThemeId[] = ['classic', 'fire', 'newroz'];

export function loadSavedData(): SavedAppData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw) as Partial<SavedAppData>;
    const validCategories =
      Array.isArray(parsed.selectedCategories) && parsed.selectedCategories.length > 0
        ? parsed.selectedCategories.filter((id) => ALL_CATEGORY_IDS.includes(id))
        : ALL_CATEGORY_IDS;

    const loadedTeams: TeamMeta[] =
      Array.isArray(parsed.teams) && parsed.teams.length >= 2 && parsed.teams.length <= 3
        ? parsed.teams.filter((t) => t && typeof t.id === 'string' && typeof t.name === 'string' && t.name.trim())
        : DEFAULT_TEAMS.slice(0, 2);

    const safeTeams = loadedTeams.length >= 2 ? loadedTeams : DEFAULT_TEAMS.slice(0, 2);

    const loadedPlayers = Array.isArray(parsed.players)
      ? parsed.players
          .filter((p) => p && typeof p.id === 'string' && typeof p.name === 'string' && p.name.trim())
          .map((p, idx) => ({
            id: p.id,
            name: p.name.trim(),
            color:
              typeof p.color === 'string'
                ? p.color
                : PLAYER_AVATAR_COLORS[idx % PLAYER_AVATAR_COLORS.length],
            avatar: typeof p.avatar === 'string' && p.avatar.trim() ? p.avatar : undefined,
            teamId:
              typeof p.teamId === 'string' && safeTeams.some((t) => t.id === p.teamId)
                ? p.teamId
                : safeTeams[idx % safeTeams.length].id,
            questionCount:
              typeof p.questionCount === 'number' && p.questionCount >= 1 && p.questionCount <= 30
                ? Math.round(p.questionCount)
                : undefined,
          }))
      : DEFAULT_DATA.players;

    const loadedCustomQuestions = Array.isArray(parsed.customQuestions)
      ? parsed.customQuestions.filter(isValidCustomQuestion)
      : [];

    return {
      players: loadedPlayers,
      teams: safeTeams,
      gameMode:
        typeof parsed.gameMode === 'string' && VALID_MODES.includes(parsed.gameMode)
          ? parsed.gameMode
          : 'individual',
      selectedCategories: validCategories.length > 0 ? validCategories : ALL_CATEGORY_IDS,
      difficultyFilter:
        typeof parsed.difficultyFilter === 'string' &&
        VALID_DIFFICULTIES.includes(parsed.difficultyFilter)
          ? parsed.difficultyFilter
          : 'all',
      doublePointsFinalRound:
        typeof parsed.doublePointsFinalRound === 'boolean'
          ? parsed.doublePointsFinalRound
          : true,
      passPhoneScreen:
        typeof parsed.passPhoneScreen === 'boolean' ? parsed.passPhoneScreen : true,
      theme:
        typeof parsed.theme === 'string' && VALID_THEMES.includes(parsed.theme as ThemeId)
          ? (parsed.theme as ThemeId)
          : 'classic',
      totalRounds:
        typeof parsed.totalRounds === 'number' && parsed.totalRounds >= 1 && parsed.totalRounds <= 30
          ? Math.round(parsed.totalRounds)
          : 10,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      customQuestions: loadedCustomQuestions,
      activeGame: isValidActiveGame(parsed.activeGame) ? migrateActiveGame(parsed.activeGame) : null,
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 12) : [],
    };
  } catch {
    return DEFAULT_DATA;
  }
}

function isValidCustomQuestion(value: unknown): value is Question {
  if (!value || typeof value !== 'object') return false;
  const q = value as Partial<Question>;
  return (
    typeof q.id === 'string' &&
    typeof q.category === 'string' &&
    ALL_CATEGORY_IDS.includes(q.category) &&
    typeof q.question === 'string' &&
    q.question.trim().length > 0 &&
    Array.isArray(q.options) &&
    q.options.length === 4 &&
    typeof q.correctIndex === 'number' &&
    q.correctIndex >= 0 &&
    q.correctIndex <= 3
  );
}

function isValidActiveGame(value: unknown): value is ActiveGameState {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<ActiveGameState>;
  return (
    candidate.phase === 'playing' &&
    Array.isArray(candidate.players) &&
    candidate.players.length > 0 &&
    Array.isArray(candidate.questionQueue) &&
    candidate.questionQueue.length > 0 &&
    typeof candidate.currentQueueIndex === 'number' &&
    candidate.currentQueueIndex >= 0 &&
    candidate.currentQueueIndex < candidate.questionQueue.length
  );
}

function migrateActiveGame(game: ActiveGameState): ActiveGameState {
  return {
    ...game,
    mode: game.mode ?? 'individual',
    teams: Array.isArray(game.teams) ? game.teams : DEFAULT_TEAMS.slice(0, 2),
    difficultyFilter: game.difficultyFilter ?? 'all',
    doublePointsFinalRound: game.doublePointsFinalRound ?? false,
    passPhoneScreen: game.passPhoneScreen ?? false,
    waitingForHandoff: game.waitingForHandoff ?? false,
    usedQuestionIds: Array.isArray(game.usedQuestionIds)
      ? game.usedQuestionIds
      : [...game.questionQueue],
    playerTurnOrder:
      Array.isArray(game.playerTurnOrder) && game.playerTurnOrder.length === game.questionQueue.length
        ? game.playerTurnOrder
        : game.questionQueue.map((_, idx) => idx % game.players.length),
    eliminatedOptions: Array.isArray(game.eliminatedOptions) ? game.eliminatedOptions : [],
    maxTimeForTurn: typeof game.maxTimeForTurn === 'number' ? game.maxTimeForTurn : 60,
    players: game.players.map((p) => ({
      ...p,
      targetQuestions:
        typeof p.targetQuestions === 'number' && p.targetQuestions >= 1
          ? p.targetQuestions
          : game.totalRounds,
      lifelines: p.lifelines ?? {
        fiftyFifty: true,
        extraTime: true,
        skipQuestion: true,
      },
    })),
  };
}

export function persistSavedData(data: SavedAppData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function appendHistoryEntry(
  current: MatchHistoryEntry[],
  entry: MatchHistoryEntry
): MatchHistoryEntry[] {
  return [entry, ...current].slice(0, 12);
}
