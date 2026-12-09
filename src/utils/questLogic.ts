import type { ChronologyItem, QuizQuestion } from '../types';

export function computeLevelFromXp(xp: number): number {
  const safeXp = Math.max(0, Math.floor(xp));
  return Math.min(100, Math.floor(safeXp / 250) + 1);
}

export function xpForNextLevel(level: number): number {
  return level * 250;
}

export interface QuizGradeResult {
  score: number;
  total: number;
  percentage: number;
  xpEarned: number;
  passed: boolean;
}

export function gradeQuiz(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
): QuizGradeResult {
  let score = 0;
  for (const q of questions) {
    if (selectedAnswers[q.id] === q.correctIndex) {
      score += 1;
    }
  }
  const total = questions.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = percentage >= 60;
  const xpEarned = score * 35 + (passed ? 50 : 0);
  return { score, total, percentage, xpEarned, passed };
}

export function checkChronologyOrder(items: ChronologyItem[]): {
  correctPositions: number;
  total: number;
  isPerfect: boolean;
  xpEarned: number;
} {
  if (items.length === 0) {
    return { correctPositions: 0, total: 0, isPerfect: false, xpEarned: 0 };
  }
  const sorted = [...items].sort((a, b) => a.sortYear - b.sortYear);
  let correctPositions = 0;
  for (let i = 0; i < items.length; i += 1) {
    if (items[i].id === sorted[i].id) {
      correctPositions += 1;
    }
  }
  const isPerfect = correctPositions === items.length;
  const xpEarned = correctPositions * 25 + (isPerfect ? 60 : 0);
  return {
    correctPositions,
    total: items.length,
    isPerfect,
    xpEarned,
  };
}

export function computeUnlockedBadges(params: {
  xp: number;
  completedEras: string[];
  completedQuests: string[];
  existingBadges: string[];
}): string[] {
  const set = new Set(params.existingBadges);
  if (params.xp >= 100) set.add('first-scribe');
  if (params.xp >= 500) set.add('royal-scholar');
  if (params.xp >= 1200) set.add('guardian-of-maat');
  if (params.completedEras.length >= 1) set.add('era-explorer');
  if (params.completedEras.length >= 5) set.add('academy-fellow');
  if (params.completedEras.length >= 10) set.add('master-egyptologist');
  if (params.completedQuests.length >= 3) set.add('quest-seeker');
  if (params.completedQuests.length >= 5) set.add('time-traveler');
  return Array.from(set);
}
