import { useMemo } from 'react';
import { Check, LayoutGrid } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getAllQuestions } from '../data/questionBank';
import type { CategoryId, DifficultyFilter, Question } from '../types/game';
import { gameAudio } from '../utils/sound';
import { CategoryIcon } from './CategoryIcon';

interface CategorySelectorProps {
  selectedCategories: CategoryId[];
  difficultyFilter: DifficultyFilter;
  customQuestions: Question[];
  onToggleCategory: (id: CategoryId) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
}

export function CategorySelector({
  selectedCategories,
  difficultyFilter,
  customQuestions,
  onToggleCategory,
  onSelectAll,
  onClearAll,
}: CategorySelectorProps) {
  const allSelected = selectedCategories.length === CATEGORIES.length;

  const countsByCategory = useMemo(() => {
    const all = getAllQuestions(customQuestions);
    const counts = {} as Record<CategoryId, number>;
    for (const q of all) {
      if (difficultyFilter === 'all' || q.difficulty === difficultyFilter) {
        counts[q.category] = (counts[q.category] ?? 0) + 1;
      }
    }
    // Count ALL user-created custom questions under the dedicated "پرسیاری من" card
    counts.custom = customQuestions.filter(
      (q) => difficultyFilter === 'all' || (q.difficulty ?? 'medium') === difficultyFilter
    ).length;
    return counts;
  }, [customQuestions, difficultyFilter]);

  return (
    <section className="stage-card rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg shadow-blue-900/30">
            <LayoutGrid className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">پۆلی پرسیارەکان</h2>
            <p className="text-xs text-indigo-200/85 tabular-nums">
              {selectedCategories.length} لە {CATEGORIES.length} پۆل هەڵبژێردراوە
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              gameAudio.click();
              onSelectAll();
            }}
            disabled={allSelected}
            className="min-h-[36px] shrink-0 whitespace-nowrap rounded-xl bg-white/12 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/22 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            هەموویان
          </button>
          <button
            type="button"
            onClick={() => {
              gameAudio.click();
              onClearAll();
            }}
            disabled={selectedCategories.length === 0}
            className="min-h-[36px] shrink-0 whitespace-nowrap rounded-xl bg-white/8 px-3 py-1.5 text-xs font-bold text-indigo-100 transition hover:bg-white/18 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            لابردن
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategories.includes(category.id);
          const count = countsByCategory[category.id] ?? 0;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                gameAudio.toggle(!isSelected);
                onToggleCategory(category.id);
              }}
              aria-pressed={isSelected}
              className={`group relative flex min-h-[96px] flex-col items-start justify-between rounded-2xl p-3.5 text-right transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer ${
                isSelected
                  ? 'bg-white/18 ring-2 ring-white shadow-lg shadow-indigo-950/50'
                  : 'bg-white/6 ring-1 ring-white/12 opacity-80 hover:bg-white/12 hover:opacity-100'
              }`}
            >
              <div className="flex w-full items-start justify-between gap-2">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradient} text-white shadow-md transition-transform group-hover:scale-105`}
                >
                  <CategoryIcon icon={category.icon} className="h-5 w-5" />
                </div>

                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition ${
                    isSelected
                      ? 'bg-emerald-400 text-[#0f172a] shadow-sm'
                      : 'border border-white/30 bg-black/20 text-transparent'
                  }`}
                  aria-hidden="true"
                >
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
              </div>

              <div className="mt-3 w-full">
                <p className="font-display text-sm font-bold leading-snug text-white">
                  {category.name}
                </p>
                <p className="mt-0.5 text-[11px] text-indigo-200/80 tabular-nums">
                  {count} پرسیار{category.id === 'geography' ? ' · ئاڵاش' : ''}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {selectedCategories.length === 0 && (
        <p role="alert" className="mt-3 rounded-xl bg-amber-500/20 px-3 py-2 text-xs font-semibold text-amber-200 ring-1 ring-amber-400/40">
          تکایە لانی کەم یەک پۆل هەڵبژێرە بۆ دەستپێکردنی یاری
        </p>
      )}
    </section>
  );
}
