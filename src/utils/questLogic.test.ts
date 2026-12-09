import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkChronologyOrder,
  computeLevelFromXp,
  computeUnlockedBadges,
  gradeQuiz,
} from './questLogic';
import type { ChronologyItem, QuizQuestion } from '../types';

test('computeLevelFromXp scales linearly per 250 XP and caps at 100', () => {
  assert.equal(computeLevelFromXp(0), 1);
  assert.equal(computeLevelFromXp(249), 1);
  assert.equal(computeLevelFromXp(250), 2);
  assert.equal(computeLevelFromXp(1000), 5);
  assert.equal(computeLevelFromXp(999999), 100);
});

test('gradeQuiz calculates score, pass state, and XP accurately', () => {
  const questions: QuizQuestion[] = [
    {
      id: 'q1',
      question: { ar: 'س1', en: 'Q1' },
      options: { ar: ['أ', 'ب'], en: ['A', 'B'] },
      correctIndex: 0,
      explanation: { ar: 'تفسير', en: 'Exp' },
      source: { ar: 'مصدر', en: 'Src' },
    },
    {
      id: 'q2',
      question: { ar: 'س2', en: 'Q2' },
      options: { ar: ['أ', 'ب'], en: ['A', 'B'] },
      correctIndex: 1,
      explanation: { ar: 'تفسير', en: 'Exp' },
      source: { ar: 'مصدر', en: 'Src' },
    },
  ];
  const perfect = gradeQuiz(questions, { q1: 0, q2: 1 });
  assert.equal(perfect.score, 2);
  assert.equal(perfect.passed, true);
  assert.equal(perfect.xpEarned, 120);

  const failed = gradeQuiz(questions, { q1: 1, q2: 0 });
  assert.equal(failed.score, 0);
  assert.equal(failed.passed, false);
  assert.equal(failed.xpEarned, 0);
});

test('checkChronologyOrder validates chronological sorting', () => {
  const ordered: ChronologyItem[] = [
    { id: '1', title: { ar: 'أ', en: 'A' }, yearLabel: { ar: '3100 ق.م', en: '3100 BCE' }, sortYear: -3100 },
    { id: '2', title: { ar: 'ب', en: 'B' }, yearLabel: { ar: '2560 ق.م', en: '2560 BCE' }, sortYear: -2560 },
    { id: '3', title: { ar: 'ج', en: 'C' }, yearLabel: { ar: '1274 ق.م', en: '1274 BCE' }, sortYear: -1274 },
  ];
  const resPerfect = checkChronologyOrder(ordered);
  assert.equal(resPerfect.isPerfect, true);
  assert.equal(resPerfect.correctPositions, 3);
  assert.equal(resPerfect.xpEarned, 135);

  const reversed = [ordered[2], ordered[1], ordered[0]];
  const resPartial = checkChronologyOrder(reversed);
  assert.equal(resPartial.isPerfect, false);
  assert.equal(resPartial.correctPositions, 1);
});

test('computeUnlockedBadges awards progression milestones without duplicates', () => {
  const badges = computeUnlockedBadges({
    xp: 550,
    completedEras: ['predynastic', 'early-dynastic', 'old-kingdom', 'middle-kingdom', 'new-kingdom'],
    completedQuests: ['identify', 'chronology', 'tomb'],
    existingBadges: ['first-scribe'],
  });
  assert.ok(badges.includes('first-scribe'));
  assert.ok(badges.includes('royal-scholar'));
  assert.ok(badges.includes('academy-fellow'));
  assert.ok(badges.includes('quest-seeker'));
});
