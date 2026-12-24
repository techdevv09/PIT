import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  History,
  Minus,
  Palette,
  PenLine,
  Play,
  Plus,
  RotateCcw,
  Smartphone,
  Trash2,
  Trophy,
  Zap,
} from 'lucide-react';
import { DIFFICULTY_META, filterQuestions, getAllQuestions } from '../data/questionBank';
import { THEMES } from '../data/themes';
import type {
  ActiveGameState,
  CategoryId,
  DifficultyFilter,
  GameMode,
  MatchHistoryEntry,
  Question,
  SavedPlayer,
  TeamMeta,
  ThemeId,
} from '../types/game';
import { gameAudio } from '../utils/sound';
import { CategorySelector } from './CategorySelector';
import { CustomQuestionsModal } from './CustomQuestionsModal';
import { PlayerManager } from './PlayerManager';

interface SetupScreenProps {
  players: SavedPlayer[];
  teams: TeamMeta[];
  gameMode: GameMode;
  selectedCategories: CategoryId[];
  difficultyFilter: DifficultyFilter;
  doublePointsFinalRound: boolean;
  passPhoneScreen: boolean;
  theme: ThemeId;
  totalRounds: number;
  customQuestions: Question[];
  activeGame: ActiveGameState | null;
  history: MatchHistoryEntry[];
  onAddPlayer: (name: string) => void;
  onEditPlayer: (id: string, name: string) => void;
  onDeletePlayer: (id: string) => void;
  onCyclePlayerTeam: (id: string) => void;
  onChangePlayerQuestionCount: (id: string, count: number) => void;
  onChangePlayerAvatar: (id: string, avatar: string | undefined) => void;
  onChangePlayerColor: (id: string, color: string) => void;
  onChangeGameMode: (mode: GameMode) => void;
  onChangeTeamCount: (count: 2 | 3) => void;
  onToggleCategory: (id: CategoryId) => void;
  onSelectAllCategories: () => void;
  onClearAllCategories: () => void;
  onChangeDifficulty: (filter: DifficultyFilter) => void;
  onToggleDoublePoints: () => void;
  onTogglePassPhone: () => void;
  onChangeTheme: (theme: ThemeId) => void;
  onChangeRounds: (rounds: number) => void;
  onAddCustomQuestion: (q: Question) => void;
  onUpdateCustomQuestion: (q: Question) => void;
  onDeleteCustomQuestion: (id: string) => void;
  onStartGame: () => void;
  onResumeGame: () => void;
  onDiscardSavedGame: () => void;
  onClearHistory: () => void;
}

const ROUND_PRESETS = [3, 5, 10, 15, 20];
const DIFFICULTY_OPTIONS: DifficultyFilter[] = ['all', 'easy', 'medium', 'hard'];

export function SetupScreen({
  players,
  teams,
  gameMode,
  selectedCategories,
  difficultyFilter,
  doublePointsFinalRound,
  passPhoneScreen,
  theme,
  totalRounds,
  customQuestions,
  activeGame,
  history,
  onAddPlayer,
  onEditPlayer,
  onDeletePlayer,
  onCyclePlayerTeam,
  onChangePlayerQuestionCount,
  onChangePlayerAvatar,
  onChangePlayerColor,
  onChangeGameMode,
  onChangeTeamCount,
  onToggleCategory,
  onSelectAllCategories,
  onClearAllCategories,
  onChangeDifficulty,
  onToggleDoublePoints,
  onTogglePassPhone,
  onChangeTheme,
  onChangeRounds,
  onAddCustomQuestion,
  onUpdateCustomQuestion,
  onDeleteCustomQuestion,
  onStartGame,
  onResumeGame,
  onDiscardSavedGame,
  onClearHistory,
}: SetupScreenProps) {
  const [showHistory, setShowHistory] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);

  const totalBankCount = getAllQuestions(customQuestions).length;
  const availableQuestions = filterQuestions(
    selectedCategories,
    difficultyFilter,
    customQuestions
  ).length;
  const totalTurns = players.reduce(
    (sum, p) => sum + (p.questionCount ?? totalRounds),
    0
  );
  const breakdownLabel =
    players.length > 0 && players.length <= 4
      ? players.map((p) => `${p.name}: ${p.questionCount ?? totalRounds}`).join(' · ')
      : '';
  const needsMorePlayersForTeam = gameMode === 'team' && players.length < 2;
  const noAvailableQuestions = selectedCategories.length > 0 && availableQuestions === 0;
  const canStart =
    players.length >= 1 &&
    selectedCategories.length >= 1 &&
    !needsMorePlayersForTeam &&
    !noAvailableQuestions;

  const startDisabledReason =
    players.length === 0
      ? 'لانی کەم یەک یاریزان زیاد بکە'
      : needsMorePlayersForTeam
        ? 'بۆ شێوازی تیمی لانی کەم ٢ یاریزان زیاد بکە'
        : selectedCategories.length === 0
          ? 'لانی کەم یەک پۆل هەڵبژێرە'
          : noAvailableQuestions
            ? 'پرسیارەکانی «پرسیاری من» بەتاڵە — پرسیارێک زیاد بکە'
            : '';

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-32 pt-6 sm:px-6 sm:pb-12 sm:pt-8">
      {/* Hero Banner */}
      <section className="mb-6 flex flex-col items-center justify-between gap-4 text-center sm:mb-8 md:flex-row md:text-right">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-wider text-white [text-wrap:balance] sm:text-5xl lg:text-6xl">
            <span className="stage-accent-text">P</span>IT
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-indigo-100/90 sm:text-base">
            یاری پرسیار و وەڵامی بەکۆمەڵ بە کوردی سۆرانی — بە کارتی یارمەتیدەر، شێوازی تیمی، ئاستی قورسی، و پرسیاری خۆت!
          </p>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <div className="text-center">
            <p className="font-display text-2xl font-extrabold text-white tabular-nums">
              {totalBankCount}
            </p>
            <p className="text-xs text-indigo-200">پرسیاری ئامادە</p>
          </div>
          <div className="h-10 w-px bg-white/15" aria-hidden="true" />
          <div className="text-center">
            <p className="font-display text-2xl font-extrabold text-white tabular-nums">10</p>
            <p className="text-xs text-indigo-200">پۆلی جیاواز</p>
          </div>
          <div className="h-10 w-px bg-white/15" aria-hidden="true" />
          <div className="text-center">
            <p className="font-display text-2xl font-extrabold text-rose-300 tabular-nums">3</p>
            <p className="text-xs text-indigo-200">کارتی یارمەتیدەر</p>
          </div>
        </div>
      </section>

      {/* Resume Saved Game Banner */}
      {activeGame && (
        <section className="mb-6 animate-card-enter rounded-3xl border border-amber-300/40 bg-gradient-to-l from-amber-500/20 to-indigo-900/50 p-4 shadow-xl sm:p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-base font-bold text-amber-200 sm:text-lg">
                یارییەکی پاشەکەوتکراوت هەیە
              </h2>
              <p className="mt-1 text-xs text-white/90 sm:text-sm tabular-nums">
                خولی {activeGame.currentRound} لە {activeGame.totalRounds} ·{' '}
                {activeGame.players.length} یاریزان · نۆرەی{' '}
                <strong className="text-white">
                  {activeGame.players[activeGame.currentPlayerIndex]?.name ?? ''}
                </strong>
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  gameAudio.resume();
                  onResumeGame();
                }}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-amber-400 px-5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:bg-amber-300 sm:flex-none cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>بەردەوامبوون</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  gameAudio.click();
                  onDiscardSavedGame();
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-2xl bg-white/10 px-3 text-white ring-1 ring-white/20 transition hover:bg-red-500/30 cursor-pointer"
                aria-label="سڕینەوەی یاری پاشەکەوتکراو"
                title="سڕینەوەی یاری پاشەکەوتکراو"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Main 2-column Responsive Setup Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
        {/* Right Column (in RTL): Players + Mode + Rounds + Options + Start CTA */}
        <div className="space-y-5 lg:col-span-5">
          {/* Game Mode Switcher */}
          <section className="stage-card rounded-3xl p-4 sm:p-5">
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-black/25 p-1.5">
              <button
                type="button"
                onClick={() => {
                  gameAudio.click();
                  onChangeGameMode('individual');
                }}
                className={`font-display min-h-[44px] rounded-xl text-sm font-bold transition cursor-pointer ${
                  gameMode === 'individual'
                    ? 'bg-white text-[#1e1b4b] shadow-md'
                    : 'text-indigo-100 hover:bg-white/10'
                }`}
              >
                تاکەکەسی
              </button>
              <button
                type="button"
                onClick={() => {
                  gameAudio.click();
                  onChangeGameMode('team');
                }}
                className={`font-display min-h-[44px] rounded-xl text-sm font-bold transition cursor-pointer ${
                  gameMode === 'team'
                    ? 'bg-white text-[#1e1b4b] shadow-md'
                    : 'text-indigo-100 hover:bg-white/10'
                }`}
              >
                شێوازی تیمی
              </button>
            </div>

            {gameMode === 'team' && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="text-xs font-semibold text-indigo-100">ژمارەی تیمەکان:</span>
                <div className="flex items-center gap-1.5">
                  {([2, 3] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => {
                        gameAudio.click();
                        onChangeTeamCount(cnt);
                      }}
                      className={`min-h-[34px] rounded-xl px-3.5 text-xs font-bold transition cursor-pointer ${
                        teams.length === cnt
                          ? 'bg-sky-400 text-slate-950 shadow'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {cnt} تیم
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          <PlayerManager
            players={players}
            defaultQuestionCount={totalRounds}
            gameMode={gameMode}
            teams={teams}
            onAddPlayer={onAddPlayer}
            onEditPlayer={onEditPlayer}
            onDeletePlayer={onDeletePlayer}
            onCyclePlayerTeam={onCyclePlayerTeam}
            onChangePlayerQuestionCount={onChangePlayerQuestionCount}
            onChangePlayerAvatar={onChangePlayerAvatar}
            onChangePlayerColor={onChangePlayerColor}
          />

          {/* Rounds, Difficulty & Lightning Final Round */}
          <section className="stage-card space-y-5 rounded-3xl p-5 sm:p-6">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-lg shadow-purple-900/35">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    پرسیار بۆ هەر یاریزانێک
                  </h2>
                  <p className="text-xs text-indigo-200/85 tabular-nums">
                    کۆی گشتی: {totalTurns} پرسیار
                    {breakdownLabel ? ` (${breakdownLabel})` : ''}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {ROUND_PRESETS.map((preset) => {
                  const allMatch =
                    players.length > 0 &&
                    players.every((p) => (p.questionCount ?? totalRounds) === preset);
                  const active = allMatch || (players.length === 0 && totalRounds === preset);
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        gameAudio.click();
                        onChangeRounds(preset);
                      }}
                      className={`font-display min-h-[44px] rounded-2xl text-sm font-extrabold tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer ${
                        active
                          ? 'bg-white text-[#1e1b4b] shadow-lg'
                          : 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/18'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-2xl bg-black/20 px-4 py-2 ring-1 ring-white/10">
                <span className="text-xs font-semibold text-indigo-100 sm:text-sm">
                  دیاریکردن بۆ هەمووان
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.click();
                      onChangeRounds(Math.max(1, totalRounds - 1));
                    }}
                    disabled={totalRounds <= 1}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 text-white transition hover:bg-white/22 disabled:opacity-35 cursor-pointer"
                    aria-label="کەمکردنەوەی پرسیارەکان بۆ هەمووان"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-display min-w-[2.2rem] text-center text-lg font-extrabold text-white tabular-nums">
                    {totalRounds}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.click();
                      onChangeRounds(Math.min(30, totalRounds + 1));
                    }}
                    disabled={totalRounds >= 30}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 text-white transition hover:bg-white/22 disabled:opacity-35 cursor-pointer"
                    aria-label="زیادکردنی پرسیارەکان بۆ هەمووان"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Difficulty Filter */}
            <div>
              <p className="mb-2 text-xs font-semibold text-indigo-200">ئاستی قورسی پرسیارەکان</p>
              <div className="grid grid-cols-4 gap-1.5 rounded-2xl bg-black/25 p-1">
                {DIFFICULTY_OPTIONS.map((opt) => {
                  const active = difficultyFilter === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        gameAudio.click();
                        onChangeDifficulty(opt);
                      }}
                      className={`min-h-[40px] rounded-xl text-xs font-bold transition cursor-pointer ${
                        active
                          ? 'bg-white text-[#1e1b4b] shadow-md'
                          : 'text-indigo-100 hover:bg-white/10'
                      }`}
                    >
                      {DIFFICULTY_META[opt].shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Double Points Final Round Toggle */}
            <button
              type="button"
              onClick={() => {
                gameAudio.toggle(!doublePointsFinalRound);
                onToggleDoublePoints();
              }}
              aria-pressed={doublePointsFinalRound}
              className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-right transition cursor-pointer ${
                doublePointsFinalRound
                  ? 'bg-amber-400/18 ring-2 ring-amber-300/60'
                  : 'bg-white/6 ring-1 ring-white/12 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Zap
                  className={`h-5 w-5 shrink-0 ${
                    doublePointsFinalRound ? 'fill-amber-300 text-amber-300' : 'text-indigo-200'
                  }`}
                />
                <div>
                  <p className="text-sm font-bold text-white">خاڵی دووهێندە لە دوایین خولدا</p>
                  <p className="text-[11px] text-indigo-200/85">
                    دوایین خول بە ×٢ خاڵ هەژمار دەکرێت
                  </p>
                </div>
              </div>
              <span
                className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                  doublePointsFinalRound ? 'justify-start bg-amber-400' : 'justify-end bg-white/20'
                }`}
                aria-hidden="true"
              >
                <span className="h-5 w-5 rounded-full bg-white shadow" />
              </span>
            </button>

            {/* Pass-the-Phone Handoff Toggle */}
            <button
              type="button"
              onClick={() => {
                gameAudio.toggle(!passPhoneScreen);
                onTogglePassPhone();
              }}
              aria-pressed={passPhoneScreen}
              className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-right transition cursor-pointer ${
                passPhoneScreen
                  ? 'bg-sky-400/18 ring-2 ring-sky-300/60'
                  : 'bg-white/6 ring-1 ring-white/12 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Smartphone
                  className={`h-5 w-5 shrink-0 ${
                    passPhoneScreen ? 'text-sky-300' : 'text-indigo-200'
                  }`}
                />
                <div>
                  <p className="text-sm font-bold text-white">شاشەی «مۆبایل بدە بە ...»</p>
                  <p className="text-[11px] text-indigo-200/85">
                    پرسیارەکە دەشارێتەوە تا یاریزانی دواتر ئامادە دەبێت
                  </p>
                </div>
              </div>
              <span
                className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                  passPhoneScreen ? 'justify-start bg-sky-400' : 'justify-end bg-white/20'
                }`}
                aria-hidden="true"
              >
                <span className="h-5 w-5 rounded-full bg-white shadow" />
              </span>
            </button>

            {selectedCategories.length > 0 && totalTurns > availableQuestions && (
              <p className="text-xs font-medium text-amber-200/95">
                تێبینی: {totalTurns} پرسیار داواکراوە و لەم هەڵبژاردەیەدا {availableQuestions} پرسیاری جیاواز هەیە؛ هەندێک پرسیار لەوانەیە دووبارە ببنەوە.
              </p>
            )}
          </section>

          {/* Desktop Start CTA */}
          <div className="hidden lg:block">
            <button
              type="button"
              onClick={onStartGame}
              disabled={!canStart}
              className="cta-red font-display flex min-h-[58px] w-full items-center justify-center gap-3 rounded-2xl px-6 text-lg font-extrabold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>دەستپێکردنی یاری</span>
            </button>
            {startDisabledReason && (
              <p className="mt-2 text-center text-xs font-semibold text-amber-200">
                {startDisabledReason}
              </p>
            )}
          </div>
        </div>

        {/* Left Column (in RTL): Categories + Custom Questions + History */}
        <div className="space-y-5 lg:col-span-7">
          <CategorySelector
            selectedCategories={selectedCategories}
            difficultyFilter={difficultyFilter}
            customQuestions={customQuestions}
            onToggleCategory={onToggleCategory}
            onSelectAll={onSelectAllCategories}
            onClearAll={onClearAllCategories}
          />

          {/* Custom Questions Launcher Card */}
          <section className="stage-card rounded-3xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-600 text-white shadow-lg">
                  <PenLine className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white sm:text-lg">
                    پرسیارەکانی خۆت
                  </h2>
                  <p className="text-xs text-indigo-200/85 tabular-nums">
                    {customQuestions.length > 0
                      ? `${customQuestions.length} پرسیاری تایبەتت لە یارییەکەدا چالاکە`
                      : 'پرسیاری خێزانی یان گاڵتەوگەپی هاوڕێیان زیاد بکە'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  gameAudio.click();
                  setShowCustomModal(true);
                }}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl bg-white px-4 text-sm font-bold text-[#1e1b4b] shadow-lg transition hover:bg-indigo-50 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>بەڕێوەبردن</span>
              </button>
            </div>
          </section>

          {/* Theme Picker Card */}
          <section className="stage-card rounded-3xl p-5">
            <div className="mb-3.5 flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-white ring-1 ring-white/20">
                <Palette className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white">
                  شێواز و ڕەنگی شاشە (تێم)
                </h2>
                <p className="text-xs text-white/75">
                  ڕووکاری یارییەکە بە دڵی خۆت بگۆڕە
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {THEMES.map((item) => {
                const active = item.id === theme;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      gameAudio.click();
                      onChangeTheme(item.id);
                    }}
                    className={`flex flex-col items-center gap-2 rounded-2xl p-3 text-center transition cursor-pointer ${
                      active
                        ? 'bg-white/18 ring-2 ring-white shadow-lg'
                        : 'bg-white/6 ring-1 ring-white/12 hover:bg-white/12'
                    }`}
                  >
                    <span
                      className="h-10 w-full rounded-xl shadow-inner ring-1 ring-white/25"
                      style={{ background: item.swatchGradient }}
                      aria-hidden="true"
                    />
                    <div className="leading-tight">
                      <p className="font-display text-xs font-extrabold text-white sm:text-sm">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[10px] text-white/70">{item.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Match History Collapsible */}
          {history.length > 0 && (
            <section className="stage-card overflow-hidden rounded-3xl">
              <button
                type="button"
                onClick={() => {
                  gameAudio.click();
                  setShowHistory((v) => !v);
                }}
                className="flex min-h-[56px] w-full items-center justify-between px-5 py-3 text-right transition hover:bg-white/6 cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <History className="h-5 w-5 text-amber-300" />
                  <span className="font-display text-sm font-bold text-white sm:text-base">
                    براوەکانی پێشوو ({history.length})
                  </span>
                </div>
                {showHistory ? (
                  <ChevronUp className="h-5 w-5 text-indigo-200" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-indigo-200" />
                )}
              </button>

              {showHistory && (
                <div className="border-t border-white/10 px-5 py-4">
                  <ul className="space-y-2.5">
                    {history.slice(0, 6).map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-white/8 px-3.5 py-2.5 text-sm"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <Trophy className="h-4 w-4 shrink-0 text-amber-300" />
                          <span className="truncate font-bold text-white">
                            {item.winners.map((w) => w.name).join(' و ')}
                          </span>
                        </div>
                        <div className="shrink-0 text-xs text-indigo-200 tabular-nums">
                          {item.winners[0]?.score ?? 0} خاڵ · {item.totalRounds} خول
                        </div>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.click();
                      onClearHistory();
                    }}
                    className="mt-3 text-xs font-semibold text-rose-300 hover:text-rose-200 cursor-pointer"
                  >
                    سڕینەوەی مێژووی یارییەکان
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Mobile Sticky Bottom Start CTA Bar */}
      <div className="pb-safe stage-sticky fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 px-4 pt-3 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={onStartGame}
          disabled={!canStart}
          className="cta-red font-display flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl px-5 text-base font-extrabold text-white cursor-pointer"
        >
          <Play className="h-5 w-5 fill-current" />
          <span>{canStart ? 'دەستپێکردنی یاری' : startDisabledReason}</span>
        </button>
      </div>

      {showCustomModal && (
        <CustomQuestionsModal
          customQuestions={customQuestions}
          onAdd={onAddCustomQuestion}
          onUpdate={onUpdateCustomQuestion}
          onDelete={onDeleteCustomQuestion}
          onClose={() => setShowCustomModal(false)}
        />
      )}
    </main>
  );
}
