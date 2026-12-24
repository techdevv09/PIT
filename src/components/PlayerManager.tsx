import { useState, useRef } from 'react';
import { Check, Minus, Pencil, Plus, Trash2, UserPlus, Users, X } from 'lucide-react';
import { PLAYER_AVATAR_COLORS, PLAYER_AVATAR_EMOJIS } from '../data/categories';
import type { GameMode, SavedPlayer, TeamMeta } from '../types/game';
import { gameAudio } from '../utils/sound';

interface PlayerManagerProps {
  players: SavedPlayer[];
  defaultQuestionCount: number;
  gameMode: GameMode;
  teams: TeamMeta[];
  onAddPlayer: (name: string) => void;
  onEditPlayer: (id: string, name: string) => void;
  onDeletePlayer: (id: string) => void;
  onCyclePlayerTeam: (id: string) => void;
  onChangePlayerQuestionCount: (id: string, count: number) => void;
  onChangePlayerAvatar: (id: string, avatar: string | undefined) => void;
  onChangePlayerColor: (id: string, color: string) => void;
}

export function PlayerManager({
  players,
  defaultQuestionCount,
  gameMode,
  teams,
  onAddPlayer,
  onEditPlayer,
  onDeletePlayer,
  onCyclePlayerTeam,
  onChangePlayerQuestionCount,
  onChangePlayerAvatar,
  onChangePlayerColor,
}: PlayerManagerProps) {
  const [newName, setNewName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [avatarPickerId, setAvatarPickerId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      setErrorMsg('تکایە ناوی یاریزانەکە بنووسە');
      inputRef.current?.focus();
      return;
    }
    if (trimmed.length > 24) {
      setErrorMsg('ناوەکە نابێت لە ٢٤ پیت زیاتر بێت');
      return;
    }
    if (players.some((p) => p.name.toLowerCase() === trimmed.toLowerCase())) {
      setErrorMsg('ئەم ناوە پێشتر زیاد کراوە');
      return;
    }
    if (players.length >= 10) {
      setErrorMsg('دەتوانیت تا ١٠ یاریزان زیاد بکەیت');
      return;
    }

    onAddPlayer(trimmed);
    gameAudio.click();
    setNewName('');
    setErrorMsg('');
    inputRef.current?.focus();
  };

  const startEdit = (player: SavedPlayer) => {
    gameAudio.click();
    setEditingId(player.id);
    setEditingName(player.name);
    setErrorMsg('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName('');
  };

  const saveEdit = (id: string) => {
    const trimmed = editingName.trim();
    if (!trimmed) {
      setErrorMsg('ناوی یاریزان نابێت بەتاڵ بێت');
      return;
    }
    if (trimmed.length > 24) {
      setErrorMsg('ناوەکە نابێت لە ٢٤ پیت زیاتر بێت');
      return;
    }
    if (players.some((p) => p.id !== id && p.name.toLowerCase() === trimmed.toLowerCase())) {
      setErrorMsg('ئەم ناوە پێشتر بەکارهاتووە');
      return;
    }
    onEditPlayer(id, trimmed);
    gameAudio.click();
    setEditingId(null);
    setEditingName('');
    setErrorMsg('');
  };

  return (
    <section className="stage-card rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-lg shadow-red-900/30">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">یاریزانەکان</h2>
            <p className="text-xs text-indigo-200/85 tabular-nums">
              {players.length} لە ١٠ یاریزان زیادکراوە
              {gameMode === 'team' ? ' · کرتە لە تیم بکە بۆ گۆڕین' : ''}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleAdd} className="mb-4 flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={newName}
          onChange={(e) => {
            setNewName(e.target.value);
            if (errorMsg) setErrorMsg('');
          }}
          maxLength={24}
          placeholder="ناوی یاریزان بنووسە..."
          className="min-h-[48px] flex-1 rounded-2xl border border-white/20 bg-white/10 px-4 text-sm font-medium text-white placeholder:text-indigo-200/60 focus:border-sky-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
          aria-label="ناوی یاریزانی نوێ"
        />
        <button
          type="submit"
          className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-2xl bg-white px-4 text-sm font-bold text-[#1e1b4b] shadow-lg transition hover:bg-indigo-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
          aria-label="زیادکردنی یاریزان"
        >
          <UserPlus className="h-4 w-4" />
          <span>زیادکردن</span>
        </button>
      </form>

      {errorMsg && (
        <p role="alert" className="mb-3 rounded-xl bg-red-500/20 px-3 py-2 text-xs font-semibold text-red-200 ring-1 ring-red-400/40">
          {errorMsg}
        </p>
      )}

      {players.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 px-4 py-8 text-center">
          <p className="text-sm font-semibold text-white/90">هێشتا هیچ یاریزانێک زیاد نەکراوە</p>
          <p className="mt-1 text-xs text-indigo-200/80">
            ناوی یەکەم یاریزان بنووسە و دوگمەی زیادکردن دابگرە بۆ دەستپێکردن
          </p>
        </div>
      ) : (
        <ul className="space-y-2.5" aria-label="لیستی یاریزانەکان">
          {players.map((player, index) => {
            const isEditing = editingId === player.id;
            const initial = player.name.trim().charAt(0) || '؟';
            const color = player.color || PLAYER_AVATAR_COLORS[index % PLAYER_AVATAR_COLORS.length];
            const playerTeam = teams.find((t) => t.id === player.teamId) ?? teams[index % teams.length];
            const qCount = player.questionCount ?? defaultQuestionCount;
            const isPickerOpen = avatarPickerId === player.id;

            return (
              <li
                key={player.id}
                className="flex flex-col gap-2 rounded-2xl bg-white/10 px-3 py-2.5 ring-1 ring-white/12 transition hover:bg-white/14"
              >
                <div className="flex min-h-[44px] items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.click();
                      setAvatarPickerId(isPickerOpen ? null : player.id);
                    }}
                    className={`font-display relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold text-white shadow-md transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer ${
                      isPickerOpen ? 'ring-2 ring-amber-300' : 'ring-1 ring-white/20'
                    }`}
                    style={{ backgroundColor: gameMode === 'team' && playerTeam ? playerTeam.color : color }}
                    title="کرتە بکە بۆ هەڵبژاردنی ئایکۆن یان ئیمۆجی"
                    aria-label={`گۆڕینی وێنۆچکەی ${player.name}`}
                  >
                    {player.avatar ? player.avatar : initial}
                  </button>

                  {isEditing ? (
                    <div className="flex flex-1 items-center gap-2">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            saveEdit(player.id);
                          } else if (e.key === 'Escape') {
                            cancelEdit();
                          }
                        }}
                        autoFocus
                        maxLength={24}
                        className="min-h-[40px] flex-1 rounded-xl border border-sky-300/60 bg-black/30 px-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                        aria-label="دەستکاریکردنی ناوی یاریزان"
                      />
                      <button
                        type="button"
                        onClick={() => saveEdit(player.id)}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white hover:bg-emerald-400 cursor-pointer"
                        aria-label="پاشەکەوتکردن"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                        aria-label="پاشگەزبوونەوە"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-white sm:text-base">
                          {player.name}
                        </p>
                        {gameMode === 'team' && playerTeam ? (
                          <button
                            type="button"
                            onClick={() => {
                              gameAudio.click();
                              onCyclePlayerTeam(player.id);
                            }}
                            className="mt-0.5 inline-flex items-center gap-1.5 rounded-lg px-1.5 py-0.5 text-[11px] font-bold text-white transition hover:opacity-90 cursor-pointer"
                            style={{ backgroundColor: `${playerTeam.color}55` }}
                            title="کرتە بکە بۆ گۆڕینی تیم"
                          >
                            <span>{playerTeam.name}</span>
                          </button>
                        ) : (
                          <p className="text-xs text-indigo-200/75 tabular-nums">
                            یاریزانی {index + 1}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEdit(player)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-indigo-100 transition hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                          aria-label={`دەستکاریکردنی ${player.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            gameAudio.click();
                            onDeletePlayer(player.id);
                          }}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-rose-300 transition hover:bg-red-500/25 hover:text-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 cursor-pointer"
                          aria-label={`سڕینەوەی ${player.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>

                {/* Inline Emoji & Color Avatar Picker */}
                {isPickerOpen && (
                  <div className="animate-card-enter rounded-xl bg-black/30 p-3 ring-1 ring-white/15">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-indigo-200">
                        ئایکۆن یان ئیمۆجی هەڵبژێرە
                      </span>
                      <button
                        type="button"
                        onClick={() => setAvatarPickerId(null)}
                        className="text-[11px] font-bold text-amber-300 hover:text-amber-200 cursor-pointer"
                      >
                        تەواو
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-10">
                      <button
                        type="button"
                        onClick={() => {
                          gameAudio.click();
                          onChangePlayerAvatar(player.id, undefined);
                        }}
                        className={`font-display flex h-9 w-9 items-center justify-center rounded-lg text-sm font-extrabold text-white transition cursor-pointer ${
                          !player.avatar
                            ? 'bg-white/25 ring-2 ring-amber-300'
                            : 'bg-white/10 hover:bg-white/20'
                        }`}
                        title="بەکارهێنانی پیتی یەکەم"
                      >
                        {initial}
                      </button>
                      {PLAYER_AVATAR_EMOJIS.map((emoji) => {
                        const selected = player.avatar === emoji;
                        return (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => {
                              gameAudio.click();
                              onChangePlayerAvatar(player.id, emoji);
                            }}
                            className={`flex h-9 w-9 items-center justify-center rounded-lg text-lg transition cursor-pointer ${
                              selected
                                ? 'bg-white/25 ring-2 ring-amber-300 scale-105'
                                : 'bg-white/8 hover:bg-white/18'
                            }`}
                            aria-label={`ئیمۆجی ${emoji}`}
                          >
                            {emoji}
                          </button>
                        );
                      })}
                    </div>

                    {gameMode === 'individual' && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2.5">
                        <span className="ml-1 text-[11px] font-semibold text-indigo-200/80">
                          ڕەنگ:
                        </span>
                        {PLAYER_AVATAR_COLORS.slice(0, 8).map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              gameAudio.click();
                              onChangePlayerColor(player.id, c);
                            }}
                            className={`h-6 w-6 rounded-full transition cursor-pointer ${
                              color === c ? 'ring-2 ring-white scale-110' : 'opacity-80 hover:opacity-100'
                            }`}
                            style={{ backgroundColor: c }}
                            aria-label="گۆڕینی ڕەنگ"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Per-player Question Count Stepper */}
                {!isEditing && (
                  <div className="flex items-center justify-between border-t border-white/10 pt-2">
                    <span className="text-xs font-medium text-indigo-200/90">
                      ژمارەی پرسیار بۆ {player.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          gameAudio.click();
                          onChangePlayerQuestionCount(player.id, Math.max(1, qCount - 1));
                        }}
                        disabled={qCount <= 1}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/12 text-white transition hover:bg-white/22 disabled:opacity-35 cursor-pointer"
                        aria-label={`کەمکردنەوەی پرسیاری ${player.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-display min-w-[4.5rem] text-center text-xs font-extrabold text-amber-300 tabular-nums">
                        {qCount} پرسیار
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          gameAudio.click();
                          onChangePlayerQuestionCount(player.id, Math.min(30, qCount + 1));
                        }}
                        disabled={qCount >= 30}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/12 text-white transition hover:bg-white/22 disabled:opacity-35 cursor-pointer"
                        aria-label={`زیادکردنی پرسیاری ${player.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
