import { useState } from 'react';
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import { ANSWER_LETTERS, CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { DIFFICULTY_META } from '../data/questionBank';
import type { CategoryId, DifficultyLevel, Question } from '../types/game';
import { gameAudio } from '../utils/sound';

interface CustomQuestionsModalProps {
  customQuestions: Question[];
  onAdd: (question: Question) => void;
  onUpdate: (question: Question) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const EMPTY_OPTIONS: [string, string, string, string] = ['', '', '', ''];

export function CustomQuestionsModal({
  customQuestions,
  onAdd,
  onUpdate,
  onDelete,
  onClose,
}: CustomQuestionsModalProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [category, setCategory] = useState<CategoryId>('custom');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medium');
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState<[string, string, string, string]>(EMPTY_OPTIONS);
  const [correctIndex, setCorrectIndex] = useState<0 | 1 | 2 | 3>(0);
  const [error, setError] = useState('');

  const resetForm = () => {
    setEditingId(null);
    setQuestionText('');
    setOptions(['', '', '', '']);
    setCorrectIndex(0);
    setDifficulty('medium');
    setCategory('custom');
    setError('');
  };

  const handleEdit = (q: Question) => {
    gameAudio.click();
    setEditingId(q.id);
    setCategory(q.category);
    setDifficulty(q.difficulty ?? 'medium');
    setQuestionText(q.question);
    setOptions([q.options[0], q.options[1], q.options[2], q.options[3]]);
    setCorrectIndex(q.correctIndex);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQ = questionText.trim();
    const trimmedOpts = options.map((o) => o.trim()) as [string, string, string, string];

    if (!trimmedQ) {
      setError('تکایە دەقی پرسیارەکە بنووسە');
      return;
    }
    if (trimmedOpts.some((o) => !o)) {
      setError('تکایە هەر ٤ هەڵبژاردنەکە پڕ بکەرەوە');
      return;
    }

    if (editingId) {
      onUpdate({
        id: editingId,
        category,
        difficulty,
        question: trimmedQ,
        options: trimmedOpts,
        correctIndex,
        isCustom: true,
      });
    } else {
      onAdd({
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        category,
        difficulty,
        question: trimmedQ,
        options: trimmedOpts,
        correctIndex,
        isCustom: true,
      });
    }
    gameAudio.correct();
    resetForm();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="stage-modal flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-white/15 text-right text-white shadow-2xl animate-card-enter sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/12 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-extrabold text-white sm:text-xl">
              پرسیارەکانی خۆت
            </h2>
            <p className="text-xs text-indigo-200/85 tabular-nums">
              {customQuestions.length} پرسیاری تایبەت زیادکراوە
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            aria-label="داخستن"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* Add / Edit Form */}
          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white/6 p-4 ring-1 ring-white/12">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">
                {editingId ? 'دەستکاریکردنی پرسیار' : 'زیادکردنی پرسیاری نوێ'}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-semibold text-indigo-200 hover:text-white cursor-pointer"
                >
                  پاشگەزبوونەوە
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-indigo-200">پۆل</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryId)}
                  className="min-h-[44px] w-full rounded-xl border border-white/20 bg-[#120e33] px-3 text-sm font-medium text-white focus:border-sky-400 focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-indigo-200">ئاستی قورسی</span>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="min-h-[44px] w-full rounded-xl border border-white/20 bg-[#120e33] px-3 text-sm font-medium text-white focus:border-sky-400 focus:outline-none"
                >
                  <option value="easy">ئاسان</option>
                  <option value="medium">مامناوەند</option>
                  <option value="hard">قورس</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-indigo-200">دەقی پرسیار</span>
              <textarea
                rows={2}
                value={questionText}
                onChange={(e) => {
                  setQuestionText(e.target.value);
                  if (error) setError('');
                }}
                placeholder="پرسیارەکەت لێرە بنووسە..."
                className="w-full rounded-xl border border-white/20 bg-white/10 p-3 text-sm text-white placeholder:text-indigo-200/55 focus:border-sky-400 focus:outline-none"
              />
            </label>

            <div>
              <span className="mb-2 block text-xs font-semibold text-indigo-200">
                هەڵبژاردنەکان (نیشانەی ڕاست دیاری بکە)
              </span>
              <div className="space-y-2">
                {options.map((val, idx) => {
                  const isCorrect = correctIndex === idx;
                  return (
                    <div key={idx} className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCorrectIndex(idx as 0 | 1 | 2 | 3)}
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition cursor-pointer ${
                          isCorrect
                            ? 'bg-emerald-500 text-white shadow-md'
                            : 'bg-white/10 text-indigo-200 ring-1 ring-white/20 hover:bg-white/20'
                        }`}
                        aria-label={`دیاریکردنی وەڵامی ${ANSWER_LETTERS[idx]} وەک ڕاست`}
                        title="ئەمە وەڵامی ڕاستە"
                      >
                        {isCorrect ? <Check className="h-5 w-5 stroke-[3]" /> : ANSWER_LETTERS[idx]}
                      </button>
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => {
                          const next = [...options] as [string, string, string, string];
                          next[idx] = e.target.value;
                          setOptions(next);
                          if (error) setError('');
                        }}
                        placeholder={`هەڵبژاردنی ${ANSWER_LETTERS[idx]}...`}
                        className="min-h-[42px] flex-1 rounded-xl border border-white/20 bg-white/10 px-3 text-sm text-white placeholder:text-indigo-200/55 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-500/20 px-3 py-2 text-xs font-semibold text-red-200 ring-1 ring-red-400/40">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="cta-red font-display flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl text-sm font-extrabold text-white cursor-pointer"
            >
              {editingId ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              <span>{editingId ? 'پاشەکەوتکردنی گۆڕانکاری' : 'زیادکردنی پرسیار'}</span>
            </button>
          </form>

          {/* Saved Custom Questions List */}
          <div>
            <h3 className="font-display mb-3 text-sm font-bold text-white">
              لیستی پرسیارە زیادکراوەکان
            </h3>
            {customQuestions.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-white/20 bg-white/4 px-4 py-6 text-center text-xs text-indigo-200/80">
                هێشتا پرسیاری تایبەتت زیاد نەکردووە. دەتوانیت پرسیار دەربارەی هاوڕێیان یان خێزانەکەت دروست بکەیت!
              </p>
            ) : (
              <ul className="space-y-2.5">
                {customQuestions.map((q) => (
                  <li
                    key={q.id}
                    className="flex items-start justify-between gap-3 rounded-2xl bg-white/8 p-3.5 ring-1 ring-white/12"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold leading-snug text-white">{q.question}</p>
                      <p className="mt-1 text-xs text-indigo-200/80">
                        {CATEGORY_MAP[q.category]?.name} ·{' '}
                        {DIFFICULTY_META[q.difficulty ?? 'medium'].shortLabel} · وەڵام:{' '}
                        <strong className="text-emerald-300">{q.options[q.correctIndex]}</strong>
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleEdit(q)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-indigo-100 hover:bg-white/15 cursor-pointer"
                        aria-label="دەستکاری"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          gameAudio.click();
                          onDelete(q.id);
                        }}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-rose-300 hover:bg-red-500/25 cursor-pointer"
                        aria-label="سڕینەوە"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
