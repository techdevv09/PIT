import { QUESTIONS } from './questions';
import type { CategoryId, DifficultyFilter, DifficultyLevel, Question } from '../types/game';
import { shuffleArray } from './questions';

/**
 * Deterministic difficulty map for built-in questions so players can choose
 * easy, medium, hard, or mixed games with well-balanced pools across all 10 categories.
 */
const DIFFICULTY_BY_ID: Record<string, DifficultyLevel> = {
  // General
  'gen-1': 'easy',
  'gen-2': 'easy',
  'gen-4': 'easy',
  'gen-12': 'easy',
  'gen-5': 'medium',
  'gen-6': 'medium',
  'gen-8': 'medium',
  'gen-11': 'medium',
  'gen-3': 'hard',
  'gen-7': 'hard',
  'gen-9': 'hard',
  'gen-10': 'hard',
  // Food
  'food-1': 'easy',
  'food-2': 'easy',
  'food-3': 'easy',
  'food-5': 'easy',
  'food-4': 'medium',
  'food-6': 'medium',
  'food-8': 'medium',
  'food-9': 'medium',
  'food-7': 'hard',
  'food-10': 'hard',
  'food-11': 'hard',
  'food-12': 'hard',
  // Animals
  'ani-1': 'easy',
  'ani-2': 'easy',
  'ani-11': 'easy',
  'ani-12': 'easy',
  'ani-4': 'medium',
  'ani-5': 'medium',
  'ani-8': 'medium',
  'ani-10': 'medium',
  'ani-3': 'hard',
  'ani-6': 'hard',
  'ani-7': 'hard',
  'ani-9': 'hard',
  // Nature
  'nat-1': 'easy',
  'nat-2': 'easy',
  'nat-7': 'easy',
  'nat-10': 'easy',
  'nat-3': 'medium',
  'nat-4': 'medium',
  'nat-9': 'medium',
  'nat-11': 'medium',
  'nat-5': 'hard',
  'nat-6': 'hard',
  'nat-8': 'hard',
  'nat-12': 'hard',
  // History
  'his-3': 'easy',
  'his-8': 'easy',
  'his-10': 'easy',
  'his-11': 'easy',
  'his-2': 'medium',
  'his-4': 'medium',
  'his-6': 'medium',
  'his-9': 'medium',
  'his-1': 'hard',
  'his-5': 'hard',
  'his-7': 'hard',
  'his-12': 'hard',
  // Science
  'sci-1': 'easy',
  'sci-2': 'easy',
  'sci-3': 'easy',
  'sci-12': 'easy',
  'sci-5': 'medium',
  'sci-7': 'medium',
  'sci-9': 'medium',
  'sci-11': 'medium',
  'sci-4': 'hard',
  'sci-6': 'hard',
  'sci-8': 'hard',
  'sci-10': 'hard',
  // Geography
  'geo-1': 'easy',
  'geo-6': 'easy',
  'geo-8': 'easy',
  'geo-9': 'easy',
  'geo-2': 'medium',
  'geo-3': 'medium',
  'geo-5': 'medium',
  'geo-7': 'medium',
  'geo-4': 'hard',
  'geo-10': 'hard',
  'geo-11': 'hard',
  'geo-12': 'hard',
  // Sports
  'spo-1': 'easy',
  'spo-2': 'easy',
  'spo-4': 'easy',
  'spo-12': 'easy',
  'spo-3': 'medium',
  'spo-5': 'medium',
  'spo-6': 'medium',
  'spo-8': 'medium',
  'spo-7': 'hard',
  'spo-9': 'hard',
  'spo-10': 'hard',
  'spo-11': 'hard',
  // Technology
  'tec-1': 'easy',
  'tec-4': 'easy',
  'tec-5': 'easy',
  'tec-6': 'easy',
  'tec-3': 'medium',
  'tec-8': 'medium',
  'tec-10': 'medium',
  'tec-11': 'medium',
  'tec-2': 'hard',
  'tec-7': 'hard',
  'tec-9': 'hard',
  'tec-12': 'hard',
  // Entertainment
  'ent-1': 'easy',
  'ent-6': 'easy',
  'ent-10': 'easy',
  'ent-12': 'easy',
  'ent-3': 'medium',
  'ent-5': 'medium',
  'ent-7': 'medium',
  'ent-11': 'medium',
  'ent-2': 'hard',
  'ent-4': 'hard',
  'ent-8': 'hard',
  'ent-9': 'hard',
};

/**
 * Bonus visual flag-recognition questions rendered offline via crisp inline SVGs.
 */
export const FLAG_QUESTIONS: Question[] = [
  {
    id: 'flag-kurdistan',
    category: 'geography',
    difficulty: 'easy',
    flagCode: 'kurdistan',
    question: 'ئەم ئاڵایە هی کام نەتەوە و هەرێمەیە؟',
    options: ['ئێران', 'کوردستان', 'ئوردن', 'ئیتاڵیا'],
    correctIndex: 1,
  },
  {
    id: 'flag-japan',
    category: 'geography',
    difficulty: 'easy',
    flagCode: 'japan',
    question: 'ئەم ئاڵایە هی کام وڵاتە؟',
    options: ['کۆریای باشوور', 'چین', 'ژاپۆن', 'بەنگلادیش'],
    correctIndex: 2,
  },
  {
    id: 'flag-france',
    category: 'geography',
    difficulty: 'easy',
    flagCode: 'france',
    question: 'ئەم ئاڵایە هی کام وڵاتەی ئەوروپایە؟',
    options: ['فەڕەنسا', 'هۆڵەندا', 'ئیتاڵیا', 'ڕووسیا'],
    correctIndex: 0,
  },
  {
    id: 'flag-italy',
    category: 'geography',
    difficulty: 'medium',
    flagCode: 'italy',
    question: 'ئەم ئاڵایە هی کام وڵاتە؟',
    options: ['ئێرلەندا', 'مەکسیک', 'ئیتاڵیا', 'هەنگاریا'],
    correctIndex: 2,
  },
  {
    id: 'flag-germany',
    category: 'geography',
    difficulty: 'medium',
    flagCode: 'germany',
    question: 'ئەم ئاڵایە هی کام وڵاتە؟',
    options: ['بەلجیکا', 'ئەڵمانیا', 'نەمسا', 'ئیسپانیا'],
    correctIndex: 1,
  },
  {
    id: 'flag-brazil',
    category: 'geography',
    difficulty: 'medium',
    flagCode: 'brazil',
    question: 'ئەم ئاڵایە هی کام وڵاتەی ئەمریکای باشوورە؟',
    options: ['ئەرجەنتین', 'پورتوگال', 'بەرازیل', 'کۆڵۆمبیا'],
    correctIndex: 2,
  },
];

export const DIFFICULTY_META: Record<
  DifficultyFilter,
  { label: string; shortLabel: string; colorClass: string }
> = {
  all: { label: 'هەموو ئاستەکان', shortLabel: 'هەموو', colorClass: 'text-sky-200' },
  easy: { label: 'ئاسان', shortLabel: 'ئاسان', colorClass: 'text-emerald-300' },
  medium: { label: 'مامناوەند', shortLabel: 'مامناوەند', colorClass: 'text-amber-300' },
  hard: { label: 'قورس', shortLabel: 'قورس', colorClass: 'text-rose-300' },
};

export function getAllQuestions(customQuestions: Question[] = []): Question[] {
  const builtIn = QUESTIONS.map((q) => ({
    ...q,
    difficulty: DIFFICULTY_BY_ID[q.id] ?? 'medium',
  }));
  const normalizedCustom = customQuestions.map((q) => ({
    ...q,
    difficulty: q.difficulty ?? 'medium',
    isCustom: true,
  }));
  return [...normalizedCustom, ...builtIn, ...FLAG_QUESTIONS];
}

export function buildQuestionLookup(customQuestions: Question[] = []): Record<string, Question> {
  const all = getAllQuestions(customQuestions);
  const map: Record<string, Question> = {};
  for (const q of all) {
    map[q.id] = q;
  }
  return map;
}

export function filterQuestions(
  categoryIds: CategoryId[],
  difficultyFilter: DifficultyFilter,
  customQuestions: Question[] = []
): Question[] {
  const catSet = new Set(categoryIds);
  const includeAllCustom = catSet.has('custom');
  const all = getAllQuestions(customQuestions).filter(
    (q) => catSet.has(q.category) || (includeAllCustom && q.isCustom)
  );
  if (difficultyFilter === 'all') return all;
  const matched = all.filter((q) => q.difficulty === difficultyFilter);
  return matched.length > 0 ? matched : all;
}

export function buildEnhancedQuestionQueue(
  categoryIds: CategoryId[],
  difficultyFilter: DifficultyFilter,
  totalTurns: number,
  customQuestions: Question[] = []
): string[] {
  if (categoryIds.length === 0 || totalTurns <= 0) return [];

  const pool = filterQuestions(categoryIds, difficultyFilter, customQuestions);
  if (pool.length === 0) return [];

  // Put user custom questions in the front rotation so they show up promptly!
  const customPool = shuffleArray(pool.filter((q) => q.isCustom));
  const regularPool = pool.filter((q) => !q.isCustom);

  const buckets = new Map<CategoryId, Question[]>();
  for (const q of regularPool) {
    const existing = buckets.get(q.category) ?? [];
    existing.push(q);
    buckets.set(q.category, existing);
  }
  for (const [cat, list] of buckets.entries()) {
    buckets.set(cat, shuffleArray(list));
  }

  const orderedCats = shuffleArray([...buckets.keys()]);
  const queue: string[] = [];

  for (const cq of customPool) {
    if (queue.length >= totalTurns) break;
    queue.push(cq.id);
  }

  let cursor = 0;
  while (queue.length < totalTurns) {
    let picked = false;
    for (let attempt = 0; attempt < orderedCats.length; attempt += 1) {
      const cat = orderedCats[(cursor + attempt) % orderedCats.length];
      const bucket = buckets.get(cat);
      if (bucket && bucket.length > 0) {
        queue.push(bucket.pop()!.id);
        cursor = (cursor + attempt + 1) % orderedCats.length;
        picked = true;
        break;
      }
    }
    if (!picked) {
      const fallback = shuffleArray(pool);
      for (const q of fallback) {
        if (queue.length >= totalTurns) break;
        queue.push(q.id);
      }
    }
  }

  return shuffleArray(queue);
}

export function pickReplacementQuestion(
  categoryIds: CategoryId[],
  difficultyFilter: DifficultyFilter,
  usedIds: string[],
  customQuestions: Question[] = []
): string | null {
  const usedSet = new Set(usedIds);
  const filtered = filterQuestions(categoryIds, difficultyFilter, customQuestions);
  const unusedFiltered = filtered.filter((q) => !usedSet.has(q.id));
  if (unusedFiltered.length > 0) {
    return unusedFiltered[Math.floor(Math.random() * unusedFiltered.length)].id;
  }

  const includeAllCustom = categoryIds.includes('custom');
  const anyCatUnused = getAllQuestions(customQuestions).filter(
    (q) =>
      (categoryIds.includes(q.category) || (includeAllCustom && q.isCustom)) &&
      !usedSet.has(q.id)
  );
  if (anyCatUnused.length > 0) {
    return anyCatUnused[Math.floor(Math.random() * anyCatUnused.length)].id;
  }

  if (filtered.length > 0) {
    return filtered[Math.floor(Math.random() * filtered.length)].id;
  }
  return null;
}
