import { useEffect, useState } from 'react';
import { Award, Check, Crown, Medal, RotateCcw, Settings2, Share2, Trophy } from 'lucide-react';
import type { GameMode, Player, TeamMeta, ThemeId } from '../types/game';
import { shareOrDownloadResultCard, type ShareRankingRow } from '../utils/shareCard';
import { gameAudio } from '../utils/sound';
import { ConfettiCanvas } from './ConfettiCanvas';

interface ResultsScreenProps {
  mode: GameMode;
  teams: TeamMeta[];
  players: Player[];
  totalRounds: number;
  theme: ThemeId;
  onPlayAgain: () => void;
  onBackToSetup: () => void;
}

export function ResultsScreen({
  mode,
  teams,
  players,
  totalRounds,
  theme,
  onPlayAgain,
  onBackToSetup,
}: ResultsScreenProps) {
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [shareFeedback, setShareFeedback] = useState<string>('');
  const [isSharing, setIsSharing] = useState(false);

  const sortedPlayers = [...players].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
    return a.totalResponseTimeMs - b.totalResponseTimeMs;
  });

  const sortedTeams =
    mode === 'team'
      ? teams
          .map((t) => {
            const members = sortedPlayers.filter((p) => p.teamId === t.id);
            const score = members.reduce((sum, m) => sum + m.score, 0);
            const correctCount = members.reduce((sum, m) => sum + m.correctCount, 0);
            const totalAnswered = members.reduce((sum, m) => sum + m.totalAnswered, 0);
            return { ...t, members, score, correctCount, totalAnswered };
          })
          .sort((a, b) => b.score - a.score || b.correctCount - a.correctCount)
      : [];

  const isTeamMode = mode === 'team' && sortedTeams.length > 0;
  const topScore = isTeamMode ? (sortedTeams[0]?.score ?? 0) : (sortedPlayers[0]?.score ?? 0);
  const winnerItems = isTeamMode
    ? sortedTeams.filter((t) => t.score === topScore)
    : sortedPlayers.filter((p) => p.score === topScore);
  const isTie = winnerItems.length > 1;
  const winnerTitle = winnerItems.map((w) => w.name).join(' و ');
  const winnerSubtitle = isTie
    ? 'ئەنجامی یەکسان!'
    : isTeamMode
      ? 'تیمی براوەی PIT'
      : 'براوەی یاری PIT';

  useEffect(() => {
    gameAudio.winner();
    setConfettiTrigger((c) => c + 1);
  }, []);

  const handleShare = async () => {
    setIsSharing(true);
    gameAudio.click();
    const rows: ShareRankingRow[] = isTeamMode
      ? sortedTeams.map((t, i) => ({
          rank: i + 1,
          name: t.name,
          score: t.score,
          color: t.color,
          subtitle: t.members.map((m) => m.name).join('، '),
        }))
      : sortedPlayers.map((p, i) => {
          const acc = p.totalAnswered > 0 ? Math.round((p.correctCount / p.totalAnswered) * 100) : 0;
          return {
            rank: i + 1,
            name: p.name,
            score: p.score,
            color: p.color,
            subtitle: `${p.correctCount}/${p.totalAnswered} ڕاست · ${acc}%`,
          };
        });

    const outcome = await shareOrDownloadResultCard(winnerTitle, winnerSubtitle, rows, theme);
    setIsSharing(false);
    setShareFeedback(
      outcome === 'shared'
        ? 'هاوبەشکرا!'
        : outcome === 'downloaded'
          ? 'وێنەی ئەنجام دابەزێندرا!'
          : 'ئەنجامەکە کۆپی کرا!'
    );
    window.setTimeout(() => setShareFeedback(''), 3000);
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <ConfettiCanvas trigger={confettiTrigger} intensity="celebration" />

      {/* Winner Spotlight Hero */}
      <section className="stage-card animate-card-enter relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber-500/20 via-purple-900/50 to-blue-900/55 px-6 py-8 text-center sm:px-10 sm:py-10">
        <div className="animate-float-badge mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500 text-slate-950 shadow-2xl shadow-amber-500/40 ring-4 ring-white/25">
          {!isTeamMode && !isTie && sortedPlayers[0]?.avatar ? (
            <span className="text-4xl leading-none" role="img" aria-label="وێنۆچکەی براوە">
              {sortedPlayers[0].avatar}
            </span>
          ) : (
            <Crown className="h-10 w-10 fill-current" />
          )}
        </div>

        <p className="text-sm font-bold text-amber-200">{winnerSubtitle}</p>

        <h1 className="font-display mt-2 text-3xl font-extrabold text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
          {winnerTitle}
        </h1>

        <p className="font-display mt-3 text-2xl font-extrabold text-amber-300 tabular-nums sm:text-3xl">
          {topScore} خاڵ
        </p>

        <p className="mt-2 text-sm text-indigo-100/90 tabular-nums">
          {totalRounds} خول تەواو بوو · {players.length} یاریزان بەشداریان کرد
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => {
              gameAudio.startGame();
              onPlayAgain();
            }}
            className="cta-red font-display inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-8 text-base font-extrabold text-white cursor-pointer"
          >
            <RotateCcw className="h-5 w-5" />
            <span>دووبارە یاری بکە</span>
          </button>

          <button
            type="button"
            disabled={isSharing}
            onClick={() => void handleShare()}
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-sky-500/85 px-6 text-base font-bold text-white shadow-lg transition hover:bg-sky-400 disabled:opacity-60 cursor-pointer"
          >
            {shareFeedback ? (
              <>
                <Check className="h-5 w-5" />
                <span>{shareFeedback}</span>
              </>
            ) : (
              <>
                <Share2 className="h-5 w-5" />
                <span>هاوبەشکردنی ئەنجام</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              gameAudio.click();
              onBackToSetup();
            }}
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-white/12 px-6 text-base font-bold text-white ring-1 ring-white/25 transition hover:bg-white/22 cursor-pointer"
          >
            <Settings2 className="h-5 w-5" />
            <span>ڕێکخستنەکان</span>
          </button>
        </div>
      </section>

      {/* Team Leaderboard (if Team Mode) */}
      {isTeamMode && (
        <section className="stage-card mt-6 rounded-[2rem] p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                ڕیزبەندی تیمەکان
              </h2>
              <p className="text-xs text-indigo-200/85">کۆی خاڵی هەموو ئەندامەکانی تیم</p>
            </div>
          </div>

          <ol className="space-y-3">
            {sortedTeams.map((team, idx) => {
              const rank = idx + 1;
              const isWinner = team.score === topScore;
              return (
                <li
                  key={team.id}
                  className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 ${
                    isWinner
                      ? 'bg-gradient-to-l from-amber-400/25 via-white/15 to-white/10 ring-2 ring-amber-300/60 shadow-lg'
                      : 'bg-white/8 ring-1 ring-white/12'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                    {rank === 1 ? (
                      <Crown className="h-7 w-7 fill-amber-400 text-amber-300" />
                    ) : (
                      <span className="font-display text-lg font-extrabold text-indigo-200 tabular-nums">
                        {rank}
                      </span>
                    )}
                  </div>
                  <div
                    className="h-11 w-11 shrink-0 rounded-2xl shadow-md"
                    style={{ backgroundColor: team.color }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base font-bold text-white">
                      {team.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-indigo-200/85">
                      {team.members.map((m) => m.name).join(' · ') || 'بێ یاریزان'}
                    </p>
                  </div>
                  <div className="shrink-0 text-left">
                    <p className={`font-display text-xl font-extrabold tabular-nums ${isWinner ? 'text-amber-300' : 'text-white'}`}>
                      {team.score}
                    </p>
                    <p className="text-[11px] text-indigo-200/80">خاڵ</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Individual Players Leaderboard */}
      <section className="stage-card mt-6 rounded-[2rem] p-5 sm:p-7">
        <div className="mb-5 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-lg">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              {isTeamMode ? 'ئاستی یاریزانەکان' : 'ڕیزبەندی کۆتایی'}
            </h2>
            <p className="text-xs text-indigo-200/85">
              پۆلێنکردن لەسەر بنەمای خاڵ و وەڵامە ڕاستەکان
            </p>
          </div>
        </div>

        <ol className="space-y-3" aria-label="ڕیزبەندی کۆتایی یاریزانەکان">
          {sortedPlayers.map((player, index) => {
            const rank = index + 1;
            const isWinner = !isTeamMode && player.score === topScore;
            const team = isTeamMode ? teams.find((t) => t.id === player.teamId) : null;
            const accuracy =
              player.totalAnswered > 0
                ? Math.round((player.correctCount / player.totalAnswered) * 100)
                : 0;

            return (
              <li
                key={player.id}
                className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition ${
                  isWinner
                    ? 'bg-gradient-to-l from-amber-400/25 via-white/15 to-white/10 ring-2 ring-amber-300/60 shadow-lg'
                    : 'bg-white/8 ring-1 ring-white/12'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                  {rank === 1 ? (
                    <Crown className="h-7 w-7 fill-amber-400 text-amber-300" />
                  ) : rank === 2 ? (
                    <Medal className="h-6 w-6 text-slate-200" />
                  ) : rank === 3 ? (
                    <Award className="h-6 w-6 text-orange-300" />
                  ) : (
                    <span className="font-display text-lg font-extrabold text-indigo-200 tabular-nums">
                      {rank}
                    </span>
                  )}
                </div>

                <div
                  className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl font-extrabold text-white shadow-md"
                  style={{ backgroundColor: team ? team.color : player.color }}
                >
                  {player.avatar ?? player.name.charAt(0)}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-base font-bold text-white">
                    {player.name}
                    {team ? (
                      <span className="mr-2 text-xs font-medium text-indigo-200/80">
                        · {team.name}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-xs text-indigo-200/85 tabular-nums">
                    {player.correctCount} لە {player.totalAnswered} ڕاست · وردی {accuracy}%
                  </p>
                </div>

                <div className="shrink-0 text-left">
                  <p
                    className={`font-display text-xl font-extrabold tabular-nums ${
                      isWinner ? 'text-amber-300' : 'text-white'
                    }`}
                  >
                    {player.score}
                  </p>
                  <p className="text-[11px] font-medium text-indigo-200/80">خاڵ</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
