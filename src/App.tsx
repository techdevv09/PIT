import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameScreen } from './components/GameScreen';
import { Header } from './components/Header';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ResultsScreen } from './components/ResultsScreen';
import { SetupScreen } from './components/SetupScreen';
import { ALL_CATEGORY_IDS, PLAYER_AVATAR_COLORS } from './data/categories';
import { THEME_MAP } from './data/themes';
import {
  buildEnhancedQuestionQueue,
  buildQuestionLookup,
  pickReplacementQuestion,
} from './data/questionBank';
import type {
  ActiveGameState,
  CategoryId,
  DifficultyFilter,
  GameMode,
  LifelineType,
  Player,
  Question,
  SavedAppData,
  TeamMeta,
  ThemeId,
} from './types/game';
import { gameAudio } from './utils/sound';
import {
  DEFAULT_TEAMS,
  appendHistoryEntry,
  loadSavedData,
  persistSavedData,
} from './utils/storage';

const QUESTION_DURATION_SECONDS = 60;
const EXTRA_TIME_BONUS = 15;
const BASE_POINTS = 100;

export default function App() {
  const [data, setData] = useState<SavedAppData>(() => loadSavedData());
  const [screen, setScreen] = useState<'setup' | 'playing' | 'results'>('setup');
  const [resultsSnapshot, setResultsSnapshot] = useState<{
    mode: GameMode;
    teams: TeamMeta[];
    players: Player[];
    totalRounds: number;
  } | null>(null);

  const questionLookup = useMemo(
    () => buildQuestionLookup(data.customQuestions),
    [data.customQuestions]
  );

  useEffect(() => {
    gameAudio.setEnabled(data.soundEnabled);
  }, [data.soundEnabled]);

  useEffect(() => {
    persistSavedData(data);
  }, [data]);

  // Apply active theme to <html> dataset and mobile browser theme-color meta
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', data.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && THEME_MAP[data.theme]) {
      meta.setAttribute('content', THEME_MAP[data.theme].metaColor);
    }
  }, [data.theme]);

  const handleTimeUp = useCallback(() => {
    gameAudio.timeUp();
    setData((prev) => {
      const game = prev.activeGame;
      if (!game || game.answerState !== null) return prev;

      const updatedPlayers = game.players.map((p, idx) =>
        idx === game.currentPlayerIndex
          ? {
              ...p,
              totalAnswered: p.totalAnswered + 1,
              streak: 0,
              totalResponseTimeMs: p.totalResponseTimeMs + game.maxTimeForTurn * 1000,
            }
          : p
      );

      return {
        ...prev,
        activeGame: {
          ...game,
          players: updatedPlayers,
          timeRemaining: 0,
          isPaused: false,
          answerState: {
            selectedIndex: null,
            timedOut: true,
            isCorrect: false,
            pointsAwarded: 0,
            basePoints: 0,
            speedBonus: 0,
            multiplier: 1,
          },
          updatedAt: Date.now(),
        },
      };
    });
  }, []);

  // Countdown timer loop
  useEffect(() => {
    if (screen !== 'playing') return;
    const game = data.activeGame;
    if (!game || game.isPaused || game.waitingForHandoff || game.answerState !== null) return;

    if (game.timeRemaining <= 0) {
      handleTimeUp();
      return;
    }

    const timerId = window.setTimeout(() => {
      const nextTime = game.timeRemaining - 1;
      if (nextTime <= 10 && nextTime > 0) {
        gameAudio.urgentTick();
      } else if (nextTime <= 20 && nextTime > 10 && nextTime % 2 === 0) {
        gameAudio.tick();
      }

      if (nextTime <= 0) {
        handleTimeUp();
        return;
      }

      setData((prev) => {
        if (
          !prev.activeGame ||
          prev.activeGame.isPaused ||
          prev.activeGame.waitingForHandoff ||
          prev.activeGame.answerState !== null
        ) {
          return prev;
        }
        return {
          ...prev,
          activeGame: {
            ...prev.activeGame,
            timeRemaining: Math.max(0, prev.activeGame.timeRemaining - 1),
            updatedAt: Date.now(),
          },
        };
      });
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [screen, data.activeGame, handleTimeUp]);

  const toggleSound = () => {
    setData((prev) => {
      const next = !prev.soundEnabled;
      gameAudio.setEnabled(next);
      if (next) gameAudio.click();
      return { ...prev, soundEnabled: next };
    });
  };

  const addPlayer = (name: string) => {
    setData((prev) => {
      const usedColors = new Set(prev.players.map((p) => p.color));
      const availableColor =
        PLAYER_AVATAR_COLORS.find((c) => !usedColors.has(c)) ??
        PLAYER_AVATAR_COLORS[prev.players.length % PLAYER_AVATAR_COLORS.length];
      const nextTeamId = prev.teams[prev.players.length % prev.teams.length]?.id ?? prev.teams[0].id;

      return {
        ...prev,
        players: [
          ...prev.players,
          {
            id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name,
            color: availableColor,
            teamId: nextTeamId,
            questionCount: prev.totalRounds,
          },
        ],
      };
    });
  };

  const editPlayer = (id: string, name: string) => {
    setData((prev) => ({
      ...prev,
      players: prev.players.map((p) => (p.id === id ? { ...p, name } : p)),
    }));
  };

  const deletePlayer = (id: string) => {
    setData((prev) => ({
      ...prev,
      players: prev.players.filter((p) => p.id !== id),
    }));
  };

  const cyclePlayerTeam = (id: string) => {
    setData((prev) => ({
      ...prev,
      players: prev.players.map((p) => {
        if (p.id !== id) return p;
        const currIdx = prev.teams.findIndex((t) => t.id === p.teamId);
        const nextTeam = prev.teams[(currIdx + 1) % prev.teams.length];
        return { ...p, teamId: nextTeam.id };
      }),
    }));
  };

  const changeGameMode = (mode: GameMode) => {
    setData((prev) => ({ ...prev, gameMode: mode }));
  };

  const changeTeamCount = (count: 2 | 3) => {
    setData((prev) => {
      const nextTeams = DEFAULT_TEAMS.slice(0, count);
      const reassignedPlayers = prev.players.map((p, idx) => ({
        ...p,
        teamId:
          p.teamId && nextTeams.some((t) => t.id === p.teamId)
            ? p.teamId
            : nextTeams[idx % nextTeams.length].id,
      }));
      return { ...prev, teams: nextTeams, players: reassignedPlayers };
    });
  };

  const toggleCategory = (id: CategoryId) => {
    setData((prev) => {
      const exists = prev.selectedCategories.includes(id);
      return {
        ...prev,
        selectedCategories: exists
          ? prev.selectedCategories.filter((c) => c !== id)
          : [...prev.selectedCategories, id],
      };
    });
  };

  const selectAllCategories = () => {
    setData((prev) => ({ ...prev, selectedCategories: ALL_CATEGORY_IDS }));
  };

  const clearAllCategories = () => {
    setData((prev) => ({ ...prev, selectedCategories: [] }));
  };

  const changeDifficulty = (difficultyFilter: DifficultyFilter) => {
    setData((prev) => ({ ...prev, difficultyFilter }));
  };

  const toggleDoublePoints = () => {
    setData((prev) => ({ ...prev, doublePointsFinalRound: !prev.doublePointsFinalRound }));
  };

  const togglePassPhone = () => {
    setData((prev) => ({ ...prev, passPhoneScreen: !prev.passPhoneScreen }));
  };

  const changeTheme = (theme: ThemeId) => {
    setData((prev) => ({ ...prev, theme }));
  };

  const changePlayerAvatar = (id: string, avatar: string | undefined) => {
    setData((prev) => ({
      ...prev,
      players: prev.players.map((p) => (p.id === id ? { ...p, avatar } : p)),
    }));
  };

  const changePlayerColor = (id: string, color: string) => {
    setData((prev) => ({
      ...prev,
      players: prev.players.map((p) => (p.id === id ? { ...p, color } : p)),
    }));
  };

  const changePlayerQuestionCount = (id: string, count: number) => {
    const safeCount = Math.max(1, Math.min(30, Math.round(count)));
    setData((prev) => ({
      ...prev,
      players: prev.players.map((p) => (p.id === id ? { ...p, questionCount: safeCount } : p)),
    }));
  };

  const changeRounds = (rounds: number) => {
    const safeRounds = Math.max(1, Math.min(30, Math.round(rounds)));
    setData((prev) => ({
      ...prev,
      totalRounds: safeRounds,
      players: prev.players.map((p) => ({ ...p, questionCount: safeRounds })),
    }));
  };

  const addCustomQuestion = (q: Question) => {
    setData((prev) => ({
      ...prev,
      customQuestions: [q, ...prev.customQuestions],
      selectedCategories: prev.selectedCategories.includes('custom')
        ? prev.selectedCategories
        : [...prev.selectedCategories, 'custom'],
    }));
  };

  const updateCustomQuestion = (updated: Question) => {
    setData((prev) => ({
      ...prev,
      customQuestions: prev.customQuestions.map((q) => (q.id === updated.id ? updated : q)),
    }));
  };

  const deleteCustomQuestion = (id: string) => {
    setData((prev) => ({
      ...prev,
      customQuestions: prev.customQuestions.filter((q) => q.id !== id),
    }));
  };

  const startNewGame = useCallback(() => {
    setData((prev) => {
      if (prev.players.length === 0 || prev.selectedCategories.length === 0) return prev;
      if (prev.gameMode === 'team' && prev.players.length < 2) return prev;

      const gamePlayers: Player[] = prev.players.map((p, idx) => ({
        id: p.id,
        name: p.name,
        color: p.color,
        avatar: p.avatar,
        teamId: p.teamId ?? prev.teams[idx % prev.teams.length]?.id,
        targetQuestions: Math.max(1, Math.min(30, p.questionCount ?? prev.totalRounds)),
        score: 0,
        correctCount: 0,
        totalAnswered: 0,
        streak: 0,
        bestStreak: 0,
        totalResponseTimeMs: 0,
        lifelines: {
          fiftyFifty: true,
          extraTime: true,
          skipQuestion: true,
        },
      }));

      // Build fair interleaved turn order matching each player's exact targetQuestions
      const maxRounds = Math.max(...gamePlayers.map((p) => p.targetQuestions));
      const playerTurnOrder: number[] = [];
      for (let round = 0; round < maxRounds; round += 1) {
        for (let pIdx = 0; pIdx < gamePlayers.length; pIdx += 1) {
          if (round < gamePlayers[pIdx].targetQuestions) {
            playerTurnOrder.push(pIdx);
          }
        }
      }

      const totalTurns = playerTurnOrder.length;
      const questionQueue = buildEnhancedQuestionQueue(
        prev.selectedCategories,
        prev.difficultyFilter,
        totalTurns,
        prev.customQuestions
      );
      if (questionQueue.length === 0) return prev;

      const newGame: ActiveGameState = {
        phase: 'playing',
        mode: prev.gameMode,
        teams: prev.teams,
        players: gamePlayers,
        selectedCategories: prev.selectedCategories,
        difficultyFilter: prev.difficultyFilter,
        doublePointsFinalRound: prev.doublePointsFinalRound,
        passPhoneScreen: prev.passPhoneScreen,
        waitingForHandoff: prev.passPhoneScreen && gamePlayers.length >= 2,
        totalRounds: maxRounds,
        currentRound: 1,
        currentPlayerIndex: playerTurnOrder[0] ?? 0,
        questionQueue,
        usedQuestionIds: [...questionQueue],
        playerTurnOrder,
        currentQueueIndex: 0,
        eliminatedOptions: [],
        timeRemaining: QUESTION_DURATION_SECONDS,
        maxTimeForTurn: QUESTION_DURATION_SECONDS,
        isPaused: false,
        answerState: null,
        updatedAt: Date.now(),
      };

      return { ...prev, activeGame: newGame };
    });

    gameAudio.startGame();
    setResultsSnapshot(null);
    setScreen('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const resumeSavedGame = () => {
    if (!data.activeGame) return;
    setScreen('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const discardSavedGame = () => {
    setData((prev) => ({ ...prev, activeGame: null }));
  };

  const clearHistory = () => {
    setData((prev) => ({ ...prev, history: [] }));
  };

  const selectAnswer = useCallback(
    (selectedIndex: number) => {
      setData((prev) => {
        const game = prev.activeGame;
        if (!game || game.isPaused || game.answerState !== null) return prev;
        if (game.eliminatedOptions.includes(selectedIndex)) return prev;

        const lookup = buildQuestionLookup(prev.customQuestions);
        const question = lookup[game.questionQueue[game.currentQueueIndex]];
        if (!question) return prev;

        const currentPlayer = game.players[game.currentPlayerIndex];
        const isCorrect = selectedIndex === question.correctIndex;
        const isPlayersFinalQuestion =
          currentPlayer &&
          currentPlayer.targetQuestions > 1 &&
          currentPlayer.totalAnswered + 1 === currentPlayer.targetQuestions;
        const multiplier: 1 | 2 =
          game.doublePointsFinalRound && isPlayersFinalQuestion ? 2 : 1;
        const basePoints = isCorrect ? BASE_POINTS : 0;
        const speedBonus = isCorrect
          ? Math.round((game.timeRemaining / Math.max(1, game.maxTimeForTurn)) * 50)
          : 0;
        const pointsAwarded = isCorrect ? (basePoints + speedBonus) * multiplier : 0;
        const elapsedMs = Math.max(0, (game.maxTimeForTurn - game.timeRemaining) * 1000);

        if (isCorrect) {
          gameAudio.correct();
        } else {
          gameAudio.wrong();
        }

        const updatedPlayers = game.players.map((player, idx) => {
          if (idx !== game.currentPlayerIndex) return player;
          const nextStreak = isCorrect ? player.streak + 1 : 0;
          return {
            ...player,
            score: player.score + pointsAwarded,
            correctCount: player.correctCount + (isCorrect ? 1 : 0),
            totalAnswered: player.totalAnswered + 1,
            streak: nextStreak,
            bestStreak: Math.max(player.bestStreak, nextStreak),
            totalResponseTimeMs: player.totalResponseTimeMs + elapsedMs,
          };
        });

        return {
          ...prev,
          activeGame: {
            ...game,
            players: updatedPlayers,
            answerState: {
              selectedIndex,
              timedOut: false,
              isCorrect,
              pointsAwarded,
              basePoints,
              speedBonus,
              multiplier,
            },
            updatedAt: Date.now(),
          },
        };
      });
    },
    []
  );

  const useLifeline = useCallback((type: LifelineType) => {
    setData((prev) => {
      const game = prev.activeGame;
      if (!game || game.isPaused || game.answerState !== null) return prev;
      const currentPlayer = game.players[game.currentPlayerIndex];
      if (!currentPlayer || !currentPlayer.lifelines[type]) return prev;

      const lookup = buildQuestionLookup(prev.customQuestions);
      const question = lookup[game.questionQueue[game.currentQueueIndex]];
      if (!question) return prev;

      gameAudio.lifeline();

      const updatedPlayers = game.players.map((p, idx) =>
        idx === game.currentPlayerIndex
          ? { ...p, lifelines: { ...p.lifelines, [type]: false } }
          : p
      );

      if (type === 'fiftyFifty') {
        const wrongIndices = [0, 1, 2, 3].filter((i) => i !== question.correctIndex);
        for (let i = wrongIndices.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
        }
        return {
          ...prev,
          activeGame: {
            ...game,
            players: updatedPlayers,
            eliminatedOptions: wrongIndices.slice(0, 2),
            updatedAt: Date.now(),
          },
        };
      }

      if (type === 'extraTime') {
        const nextTime = game.timeRemaining + EXTRA_TIME_BONUS;
        return {
          ...prev,
          activeGame: {
            ...game,
            players: updatedPlayers,
            timeRemaining: nextTime,
            maxTimeForTurn: Math.max(game.maxTimeForTurn, nextTime),
            updatedAt: Date.now(),
          },
        };
      }

      // Skip / swap question
      const replacementId = pickReplacementQuestion(
        game.selectedCategories,
        game.difficultyFilter,
        game.usedQuestionIds,
        prev.customQuestions
      );
      const nextQueue = [...game.questionQueue];
      if (replacementId) {
        nextQueue[game.currentQueueIndex] = replacementId;
      }

      return {
        ...prev,
        activeGame: {
          ...game,
          players: updatedPlayers,
          questionQueue: nextQueue,
          usedQuestionIds: replacementId
            ? [...game.usedQuestionIds, replacementId]
            : game.usedQuestionIds,
          eliminatedOptions: [],
          timeRemaining: QUESTION_DURATION_SECONDS,
          maxTimeForTurn: QUESTION_DURATION_SECONDS,
          updatedAt: Date.now(),
        },
      };
    });
  }, []);

  const confirmHandoffReady = useCallback(() => {
    gameAudio.resume();
    setData((prev) => {
      if (!prev.activeGame) return prev;
      return {
        ...prev,
        activeGame: {
          ...prev.activeGame,
          waitingForHandoff: false,
          isPaused: false,
          updatedAt: Date.now(),
        },
      };
    });
  }, []);

  const togglePause = useCallback(() => {
    setData((prev) => {
      const game = prev.activeGame;
      if (!game || game.answerState !== null) return prev;
      const nextPaused = !game.isPaused;
      if (nextPaused) {
        gameAudio.pause();
      } else {
        gameAudio.resume();
      }
      return {
        ...prev,
        activeGame: {
          ...game,
          isPaused: nextPaused,
          updatedAt: Date.now(),
        },
      };
    });
  }, []);

  const nextTurn = useCallback(() => {
    const game = data.activeGame;
    if (!game) return;

    const nextQueueIndex = game.currentQueueIndex + 1;
    if (nextQueueIndex >= game.questionQueue.length) {
      let winners: { name: string; score: number; color: string }[] = [];
      if (game.mode === 'team') {
        const teamScores = game.teams
          .map((t) => ({
            name: t.name,
            color: t.color,
            score: game.players
              .filter((p) => p.teamId === t.id)
              .reduce((s, p) => s + p.score, 0),
          }))
          .sort((a, b) => b.score - a.score);
        const top = teamScores[0]?.score ?? 0;
        winners = teamScores.filter((t) => t.score === top);
      } else {
        const sorted = [...game.players].sort((a, b) => b.score - a.score);
        const top = sorted[0]?.score ?? 0;
        winners = sorted
          .filter((p) => p.score === top)
          .map((p) => ({ name: p.name, score: p.score, color: p.color }));
      }

      const entry = {
        id: `match-${Date.now()}`,
        playedAt: Date.now(),
        totalRounds: game.totalRounds,
        playerCount: game.players.length,
        mode: game.mode,
        winners,
        categories: game.selectedCategories,
      };

      setData((prev) => ({
        ...prev,
        activeGame: null,
        history: appendHistoryEntry(prev.history, entry),
      }));
      setResultsSnapshot({
        mode: game.mode,
        teams: game.teams,
        players: game.players,
        totalRounds: game.totalRounds,
      });
      setScreen('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    gameAudio.nextTurn();
    const nextPlayerIndex =
      game.playerTurnOrder[nextQueueIndex] ?? (nextQueueIndex % game.players.length);
    const nextPlayer = game.players[nextPlayerIndex];
    const nextRound = nextPlayer ? nextPlayer.totalAnswered + 1 : game.currentRound;

    setData((prev) => {
      if (!prev.activeGame) return prev;
      return {
        ...prev,
        activeGame: {
          ...prev.activeGame,
          currentQueueIndex: nextQueueIndex,
          currentPlayerIndex: nextPlayerIndex,
          currentRound: nextRound,
          eliminatedOptions: [],
          timeRemaining: QUESTION_DURATION_SECONDS,
          maxTimeForTurn: QUESTION_DURATION_SECONDS,
          waitingForHandoff: game.passPhoneScreen && game.players.length >= 2,
          isPaused: false,
          answerState: null,
          updatedAt: Date.now(),
        },
      };
    });
  }, [data.activeGame]);

  const exitToSetup = () => {
    setData((prev) => {
      if (!prev.activeGame) return prev;
      return {
        ...prev,
        activeGame: {
          ...prev.activeGame,
          isPaused: prev.activeGame.answerState === null,
        },
      };
    });
    setScreen('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full text-white">
      <Header
        theme={data.theme}
        onChangeTheme={changeTheme}
        soundEnabled={data.soundEnabled}
        onToggleSound={toggleSound}
        onGoHome={() => {
          if (screen === 'playing') {
            exitToSetup();
          } else {
            setScreen('setup');
          }
        }}
      />

      {screen === 'setup' && (
        <SetupScreen
          players={data.players}
          teams={data.teams}
          gameMode={data.gameMode}
          selectedCategories={data.selectedCategories}
          difficultyFilter={data.difficultyFilter}
          doublePointsFinalRound={data.doublePointsFinalRound}
          passPhoneScreen={data.passPhoneScreen}
          theme={data.theme}
          totalRounds={data.totalRounds}
          customQuestions={data.customQuestions}
          activeGame={data.activeGame}
          history={data.history}
          onAddPlayer={addPlayer}
          onEditPlayer={editPlayer}
          onDeletePlayer={deletePlayer}
          onCyclePlayerTeam={cyclePlayerTeam}
          onChangePlayerQuestionCount={changePlayerQuestionCount}
          onChangePlayerAvatar={changePlayerAvatar}
          onChangePlayerColor={changePlayerColor}
          onChangeGameMode={changeGameMode}
          onChangeTeamCount={changeTeamCount}
          onToggleCategory={toggleCategory}
          onSelectAllCategories={selectAllCategories}
          onClearAllCategories={clearAllCategories}
          onChangeDifficulty={changeDifficulty}
          onToggleDoublePoints={toggleDoublePoints}
          onTogglePassPhone={togglePassPhone}
          onChangeTheme={changeTheme}
          onChangeRounds={changeRounds}
          onAddCustomQuestion={addCustomQuestion}
          onUpdateCustomQuestion={updateCustomQuestion}
          onDeleteCustomQuestion={deleteCustomQuestion}
          onStartGame={startNewGame}
          onResumeGame={resumeSavedGame}
          onDiscardSavedGame={discardSavedGame}
          onClearHistory={clearHistory}
        />
      )}

      {screen === 'playing' && data.activeGame && (
        <GameScreen
          game={data.activeGame}
          questionLookup={questionLookup}
          onSelectAnswer={selectAnswer}
          onUseLifeline={useLifeline}
          onConfirmHandoff={confirmHandoffReady}
          onTogglePause={togglePause}
          onNextTurn={nextTurn}
          onExitToSetup={exitToSetup}
        />
      )}

      {screen === 'results' && resultsSnapshot && (
        <ResultsScreen
          mode={resultsSnapshot.mode}
          teams={resultsSnapshot.teams}
          players={resultsSnapshot.players}
          totalRounds={resultsSnapshot.totalRounds}
          theme={data.theme}
          onPlayAgain={startNewGame}
          onBackToSetup={() => setScreen('setup')}
        />
      )}

      <OfflineIndicator />
    </div>
  );
}
