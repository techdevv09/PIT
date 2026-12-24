import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ClockPlus,
  Flame,
  Home,
  Pause,
  Play,
  RefreshCw,
  Smartphone,
  Split,
  XCircle,
  Zap,
} from 'lucide-react';
import { ANSWER_LETTERS, CATEGORY_MAP } from '../data/categories';
import { DIFFICULTY_META } from '../data/questionBank';
import type { ActiveGameState, LifelineType, Question } from '../types/game';
import { gameAudio } from '../utils/sound';
import { CategoryIcon } from './CategoryIcon';
import { ConfettiCanvas } from './ConfettiCanvas';
import { FlagBadge } from './FlagBadge';
import { TimerRing } from './TimerRing';

interface GameScreenProps {
  game: ActiveGameState;
  questionLookup: Record<string, Question>;
  onSelectAnswer: (index: number) => void;
  onUseLifeline: (type: LifelineType) => void;
  onConfirmHandoff: () => void;
  onTogglePause: () => void;
  onNextTurn: () => void;
  onExitToSetup: () => void;
}

export function GameScreen({
  game,
  questionLookup,
  onSelectAnswer,
  onUseLifeline,
  onConfirmHandoff,
  onTogglePause,
  onNextTurn,
  onExitToSetup,
}: GameScreenProps) {
  const [confettiCount, setConfettiCount] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const currentQuestionId = game.questionQueue[game.currentQueueIndex];
  const currentQuestion = questionLookup[currentQuestionId];
  const currentPlayer = game.players[game.currentPlayerIndex];
  const currentTeam =
    game.mode === 'team'
      ? game.teams.find((t) => t.id === currentPlayer?.teamId)
      : null;
  const category = currentQuestion ? CATEGORY_MAP[currentQuestion.category] : null;
  const totalTurns = game.questionQueue.length;
  const turnNumber = game.currentQueueIndex + 1;
  const isLastTurn = game.currentQueueIndex >= totalTurns - 1;
  const playerQuestionNumber = currentPlayer
    ? currentPlayer.totalAnswered + (game.answerState ? 0 : 1)
    : 1;
  const playerTargetQuestions = currentPlayer?.targetQuestions ?? game.totalRounds;
  const isDoubleRound =
    game.doublePointsFinalRound &&
    playerTargetQuestions > 1 &&
    playerQuestionNumber === playerTargetQuestions;
  const answered = game.answerState !== null;
  const progressPercent = Math.round(
    ((game.currentQueueIndex + (answered ? 1 : 0)) / totalTurns) * 100
  );

  // Compute team scores dynamically when in Team Mode
  const teamTotals =
    game.mode === 'team'
      ? game.teams.map((team) => {
          const members = game.players.filter((p) => p.teamId === team.id);
          return {
            ...team,
            score: members.reduce((sum, m) => sum + m.score, 0),
            memberCount: members.length,
          };
        })
      : [];

  useEffect(() => {
    if (game.answerState?.isCorrect) {
      setConfettiCount((c) => c + 1);
    }
  }, [game.answerState?.isCorrect, game.currentQueueIndex]);

  // Keyboard shortcuts (1-4 answer, Enter/Space next, P pause)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (showExitConfirm) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (game.waitingForHandoff && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onConfirmHandoff();
        return;
      }

      if (e.key === 'p' || e.key === 'P') {
        if (!answered && !game.waitingForHandoff) onTogglePause();
        return;
      }

      if (answered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onNextTurn();
        return;
      }

      if (!answered && !game.isPaused && !game.waitingForHandoff && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (!game.eliminatedOptions.includes(idx)) {
          onSelectAnswer(idx);
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [
    answered,
    game.eliminatedOptions,
    game.isPaused,
    game.waitingForHandoff,
    onConfirmHandoff,
    onNextTurn,
    onSelectAnswer,
    onTogglePause,
    showExitConfirm,
  ]);

  if (!currentQuestion || !currentPlayer || !category) {
    return null;
  }

  const lifelines = currentPlayer.lifelines;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-10 pt-4 sm:px-6 sm:pt-6">
      <ConfettiCanvas trigger={confettiCount} intensity="burst" />

      {/* Top Game Progress & Exit Row */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-indigo-100 sm:text-sm tabular-nums">
            <span>
              {currentPlayer.name}: پرسیاری {playerQuestionNumber} لە {playerTargetQuestions}
            </span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="text-indigo-200/85">کۆی یاری: {turnNumber} لە {totalTurns}</span>
          </div>
          <div className="mt-2 h-2 w-48 max-w-[60vw] overflow-hidden rounded-full bg-white/15 sm:w-64">
            <div
              className="stage-progress-fill h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            gameAudio.click();
            setShowExitConfirm(true);
          }}
          className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-white/10 px-3 text-xs font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20 cursor-pointer"
          aria-label="گەڕانەوە بۆ لیستی سەرەکی"
        >
          <Home className="h-4 w-4" />
          <span className="hidden sm:inline">سەرەتا</span>
        </button>
      </div>

      {/* Double Points Final Round Alert Banner */}
      {isDoubleRound && (
        <div className="mb-4 flex items-center justify-center gap-2 rounded-2xl border border-amber-300/60 bg-gradient-to-l from-amber-500/25 via-orange-500/20 to-rose-500/25 px-4 py-2.5 text-center shadow-lg">
          <Zap className="h-4.5 w-4.5 fill-amber-300 text-amber-300 shrink-0" />
          <span className="font-display text-sm font-extrabold text-amber-200">
            خولی کۆتایی · هەموو خاڵەکان دووهێندە (×٢)!
          </span>
        </div>
      )}

      {/* Live Scoreboard Strip (Team OR Individual) */}
      {game.mode === 'team' ? (
        <div className="mb-4 flex gap-2.5 overflow-x-auto pb-1.5" aria-label="خاڵی تیمەکان">
          {teamTotals.map((team) => {
            const isActive = currentTeam?.id === team.id;
            return (
              <div
                key={team.id}
                className={`flex min-w-[140px] flex-1 shrink-0 items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition ${
                  isActive
                    ? 'bg-white text-[#1e1b4b] shadow-lg ring-2 ring-amber-400'
                    : 'bg-white/10 text-white ring-1 ring-white/12'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full shadow-sm"
                    style={{ backgroundColor: team.color }}
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-extrabold sm:text-sm">
                      {team.name}
                    </p>
                    <p className={`text-[11px] tabular-nums ${isActive ? 'text-slate-600' : 'text-indigo-200/80'}`}>
                      {team.memberCount} یاریزان
                    </p>
                  </div>
                </div>
                <p className={`font-display text-lg font-extrabold tabular-nums ${isActive ? 'text-rose-600' : 'text-amber-300'}`}>
                  {team.score}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mb-4 flex gap-2 overflow-x-auto pb-1.5" aria-label="خاڵەکانی یاریزانەکان">
          {game.players.map((player, idx) => {
            const isActive = idx === game.currentPlayerIndex;
            return (
              <div
                key={player.id}
                className={`flex shrink-0 items-center gap-2.5 rounded-2xl px-3.5 py-2 transition ${
                  isActive
                    ? 'bg-white text-[#1e1b4b] shadow-lg shadow-indigo-950/40 ring-2 ring-rose-400'
                    : 'bg-white/10 text-white ring-1 ring-white/12'
                }`}
              >
                <span
                  className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-sm"
                  style={{ backgroundColor: player.color }}
                >
                  {player.avatar ?? player.name.charAt(0)}
                </span>
                <div className="min-w-0 leading-tight">
                  <p className={`max-w-[96px] truncate text-xs font-bold ${isActive ? 'text-[#1e1b4b]' : 'text-white'}`}>
                    {player.name}
                  </p>
                  <p className={`font-display text-sm font-extrabold tabular-nums ${isActive ? 'text-rose-600' : 'text-amber-300'}`}>
                    {player.score} خاڵ
                  </p>
                </div>
                {player.streak >= 2 && (
                  <span
                    className={`inline-flex items-center text-xs font-bold tabular-nums ${
                      isActive ? 'text-orange-600' : 'text-orange-300'
                    }`}
                    title={`${player.streak} وەڵامی ڕاست لەسەر یەک`}
                  >
                    <Flame className="h-3.5 w-3.5 fill-current" />
                    {player.streak}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Pass-the-Phone Interstitial OR Active Turn Card */}
      {game.waitingForHandoff && !answered ? (
        <section className="stage-card animate-card-enter relative overflow-hidden rounded-[2rem] px-6 py-10 text-center sm:px-10 sm:py-14">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold text-sky-200 sm:text-sm">
            <Smartphone className="h-4.5 w-4.5 shrink-0" />
            <span>نۆرەی یاریزانی داهاتوو</span>
          </div>

          <div
            className="animate-float-badge mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[2rem] text-5xl font-extrabold text-white shadow-2xl ring-4 ring-white/25 sm:h-28 sm:w-28 sm:text-6xl"
            style={{ backgroundColor: currentTeam ? currentTeam.color : currentPlayer.color }}
          >
            {currentPlayer.avatar ?? currentPlayer.name.charAt(0)}
          </div>

          <p className="text-sm font-semibold text-indigo-200">
            {currentTeam ? `${currentTeam.name} · ` : ''}مۆبایلەکە بدە بە
          </p>

          <h2 className="font-display mt-1.5 text-3xl font-extrabold text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
            {currentPlayer.name}
          </h2>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-indigo-100 sm:text-sm tabular-nums">
            <span>پرسیاری {playerQuestionNumber} لە {playerTargetQuestions}</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="inline-flex items-center gap-1.5 text-white">
              <CategoryIcon icon={category.icon} className="h-4 w-4" />
              {category.name}
            </span>
            {isDoubleRound && (
              <>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="font-bold text-amber-300">خاڵی دووهێندە ×٢!</span>
              </>
            )}
          </div>

          <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-indigo-200/80 sm:text-sm">
            کاتژمێر و پرسیارەکە شاردراوەن تا ئامادە دەبیت و دوگمەی خوارەوە دادەگریت.
          </p>

          <button
            type="button"
            onClick={onConfirmHandoff}
            className="cta-red font-display mx-auto mt-8 inline-flex min-h-[58px] w-full max-w-sm items-center justify-center gap-2.5 rounded-2xl px-8 text-base font-extrabold text-white sm:text-lg cursor-pointer"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>من ئامادەم! پرسیارەکە پیشان بدە</span>
          </button>
        </section>
      ) : (
      <section className="stage-card animate-card-enter relative overflow-hidden rounded-[2rem] p-5 sm:p-7">
        {/* Current Player Turn Banner + Timer */}
        <div className="mb-5 flex flex-col gap-4 border-b border-white/12 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold text-white shadow-lg ring-2 ring-white/30"
                style={{ backgroundColor: currentTeam ? currentTeam.color : currentPlayer.color }}
              >
                {currentPlayer.avatar ?? currentPlayer.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-medium text-indigo-200">
                  {currentTeam ? `نۆرەی ${currentTeam.name}` : 'نۆرەی ئێستا'}
                </p>
                <p className="font-display text-xl font-extrabold text-white">
                  {currentPlayer.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-right">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradient} text-white shadow-md`}
              >
                <CategoryIcon icon={category.icon} className="h-4.5 w-4.5" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold text-white/95">{category.name}</p>
                <p className={`text-[11px] font-semibold ${DIFFICULTY_META[currentQuestion.difficulty ?? 'medium'].colorClass}`}>
                  {currentQuestion.isCustom ? 'پرسیاری تایبەت' : DIFFICULTY_META[currentQuestion.difficulty ?? 'medium'].shortLabel}
                </p>
              </div>
            </div>
          </div>

          <TimerRing
            timeRemaining={game.timeRemaining}
            totalTime={game.maxTimeForTurn}
            isPaused={game.isPaused}
            disabled={answered}
            onTogglePause={onTogglePause}
          />
        </div>

        {/* Question + Lifelines + Options Area */}
        {game.isPaused && !answered ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl bg-black/25 px-6 py-12 text-center ring-1 ring-white/12">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/12 text-white">
              <Pause className="h-8 w-8 fill-current" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">یاری وەستاوە</h2>
            <p className="mt-2 max-w-sm text-sm text-indigo-200">
              پرسیارەکە شاردراوەتەوە تا کات دەستپێدەکاتەوە. کاتێک ئامادە بوون دوگمەی بەردەوامبوون دابگرن.
            </p>
            <button
              type="button"
              onClick={onTogglePause}
              className="cta-red font-display mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-8 text-base font-extrabold text-white cursor-pointer"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>بەردەوامبوون</span>
            </button>
          </div>
        ) : (
          <div>
            {/* Lifelines Bar (per-player, once per match) */}
            <div className="mb-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="ml-1 text-xs font-semibold text-indigo-200/85">یارمەتی:</span>

              <button
                type="button"
                disabled={!lifelines.fiftyFifty || answered || game.eliminatedOptions.length > 0}
                onClick={() => onUseLifeline('fiftyFifty')}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-sky-500/20 px-3 py-1.5 text-xs font-bold text-sky-100 ring-1 ring-sky-300/40 transition hover:bg-sky-500/35 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <Split className="h-3.5 w-3.5" />
                <span>٥٠ / ٥٠</span>
              </button>

              <button
                type="button"
                disabled={!lifelines.extraTime || answered}
                onClick={() => onUseLifeline('extraTime')}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-100 ring-1 ring-emerald-300/40 transition hover:bg-emerald-500/35 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ClockPlus className="h-3.5 w-3.5" />
                <span>+١٥ چرکە</span>
              </button>

              <button
                type="button"
                disabled={!lifelines.skipQuestion || answered}
                onClick={() => onUseLifeline('skipQuestion')}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-fuchsia-500/20 px-3 py-1.5 text-xs font-bold text-fuchsia-100 ring-1 ring-fuchsia-300/40 transition hover:bg-fuchsia-500/35 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>گۆڕینی پرسیار</span>
              </button>
            </div>

            {/* Question Prompt (+ Flag Visual if applicable) */}
            <div className="mb-6 rounded-3xl bg-gradient-to-br from-[#ffffff]/12 to-[#ffffff]/5 px-5 py-6 text-center ring-1 ring-white/15 sm:px-8 sm:py-8">
              {currentQuestion.flagCode && (
                <FlagBadge flagCode={currentQuestion.flagCode} />
              )}
              <h2 className="font-display text-xl font-bold leading-relaxed text-white [text-wrap:balance] sm:text-2xl lg:text-[1.75rem]">
                {currentQuestion.question}
              </h2>
            </div>

            {/* 4 Answer Options */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((option, idx) => {
                const isCorrectOption = idx === currentQuestion.correctIndex;
                const isSelectedOption = game.answerState?.selectedIndex === idx;
                const isEliminated = game.eliminatedOptions.includes(idx) && !answered;

                let stateClasses =
                  'bg-white text-[#1e1b4b] hover:bg-indigo-50 hover:-translate-y-0.5 shadow-lg shadow-indigo-950/35 ring-2 ring-transparent';
                let letterClasses = 'bg-indigo-100 text-indigo-800';
                let animClass = '';

                if (isEliminated) {
                  stateClasses =
                    'bg-white/6 text-white/30 line-through ring-1 ring-white/8 shadow-none cursor-not-allowed';
                  letterClasses = 'bg-white/6 text-white/25';
                } else if (answered) {
                  if (isCorrectOption) {
                    stateClasses =
                      'bg-gradient-to-l from-emerald-500 to-green-500 text-white shadow-xl shadow-emerald-950/40 ring-2 ring-emerald-200';
                    letterClasses = 'bg-white/25 text-white';
                    animClass = 'animate-answer-correct';
                  } else if (isSelectedOption) {
                    stateClasses =
                      'bg-gradient-to-l from-rose-600 to-red-600 text-white shadow-xl shadow-red-950/40 ring-2 ring-rose-200';
                    letterClasses = 'bg-white/25 text-white';
                    animClass = 'animate-answer-wrong';
                  } else {
                    stateClasses =
                      'bg-white/10 text-white/55 ring-1 ring-white/10 shadow-none';
                    letterClasses = 'bg-white/10 text-white/50';
                  }
                }

                return (
                  <button
                    key={`${currentQuestion.id}-${idx}`}
                    type="button"
                    disabled={answered || isEliminated}
                    onClick={() => onSelectAnswer(idx)}
                    className={`flex min-h-[64px] w-full items-center gap-3.5 rounded-2xl px-4 py-3.5 text-right transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${stateClasses} ${animClass} ${
                      answered || isEliminated ? 'cursor-default' : 'cursor-pointer active:scale-[0.98]'
                    }`}
                  >
                    <span
                      className={`font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-extrabold transition ${letterClasses}`}
                    >
                      {ANSWER_LETTERS[idx]}
                    </span>
                    <span className="flex-1 text-base font-bold leading-snug sm:text-[1.05rem]">
                      {option}
                    </span>
                    {answered && isCorrectOption && (
                      <CheckCircle2 className="h-6 w-6 shrink-0 text-white" />
                    )}
                    {answered && isSelectedOption && !isCorrectOption && (
                      <XCircle className="h-6 w-6 shrink-0 text-white" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback & Next Question Action */}
            {game.answerState && (
              <div className="mt-6 animate-card-enter flex flex-col items-stretch justify-between gap-4 rounded-3xl bg-black/25 p-4 ring-1 ring-white/15 sm:flex-row sm:items-center sm:p-5">
                <div className="flex items-start gap-3">
                  {game.answerState.isCorrect ? (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/25 text-emerald-300 ring-1 ring-emerald-400/40">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                  ) : game.answerState.timedOut ? (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/25 text-amber-300 ring-1 ring-amber-400/40">
                      <Clock className="h-7 w-7" />
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-500/25 text-rose-300 ring-1 ring-rose-400/40">
                      <XCircle className="h-7 w-7" />
                    </div>
                  )}

                  <div>
                    <p
                      className={`font-display text-lg font-extrabold ${
                        game.answerState.isCorrect
                          ? 'text-emerald-300'
                          : game.answerState.timedOut
                            ? 'text-amber-300'
                            : 'text-rose-300'
                      }`}
                    >
                      {game.answerState.isCorrect
                        ? 'ئافەرین! وەڵامەکە ڕاستە'
                        : game.answerState.timedOut
                          ? 'کات تەواو بوو!'
                          : 'بەداخەوە! وەڵامەکە هەڵەیە'}
                    </p>
                    {game.answerState.isCorrect ? (
                      <p className="mt-0.5 text-sm font-semibold text-white/90 tabular-nums">
                        +{game.answerState.pointsAwarded} خاڵ ({game.answerState.basePoints} بنەڕەتی +{' '}
                        {game.answerState.speedBonus} خێرایی
                        {game.answerState.multiplier === 2 ? ' · ×٢ دووهێندە!' : ''})
                      </p>
                    ) : (
                      <p className="mt-0.5 text-sm text-indigo-100">
                        وەڵامی ڕاست:{' '}
                        <strong className="text-emerald-300">
                          {currentQuestion.options[currentQuestion.correctIndex]}
                        </strong>
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onNextTurn}
                  className="cta-red font-display inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-7 text-base font-extrabold text-white cursor-pointer"
                >
                  <span>{isLastTurn ? 'بینینی ئەنجامەکان' : 'پرسیاری دواتر'}</span>
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        )}
      </section>
      )}

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setShowExitConfirm(false)}
        >
          <div
            className="stage-modal w-full max-w-sm animate-card-enter rounded-3xl border border-white/15 p-6 text-right text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl font-extrabold">گەڕانەوە بۆ سەرەتا؟</h3>
            <p className="mt-2 text-sm leading-relaxed text-indigo-100/90">
              پێشکەوتنی ئەم یارییە بە شێوەی خۆکار پاشەکەوت دەکرێت و دەتوانیت هەر کاتێک ویستت بەردەوام بیت.
            </p>
            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  onExitToSetup();
                }}
                className="cta-red font-display min-h-[46px] flex-1 rounded-2xl text-sm font-bold text-white cursor-pointer"
              >
                بەڵێ، بگەڕێوە
              </button>
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="min-h-[46px] flex-1 rounded-2xl bg-white/12 text-sm font-bold text-white hover:bg-white/20 cursor-pointer"
              >
                مانەوە لە یاری
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
