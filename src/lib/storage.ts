import type { QuizAnswers, ScoringResult } from '../types/quiz.js';

const ANSWERS_KEY = 'side_hustle_selector_answers';
const RESULT_KEY = 'side_hustle_selector_result';
const SAVED_RESULT_KEY = 'side_hustle_selector_saved_result';

export function saveAnswers(answers: QuizAnswers): void {
  localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
}

export function loadAnswers(): QuizAnswers {
  const stored = localStorage.getItem(ANSWERS_KEY);

  if (!stored) {
    return {};
  }

  try {
    return JSON.parse(stored) as QuizAnswers;
  } catch {
    return {};
  }
}

export function saveResult(result: ScoringResult): void {
  localStorage.setItem(RESULT_KEY, JSON.stringify(result));
}

export function loadResult(): ScoringResult | null {
  const stored = localStorage.getItem(RESULT_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as ScoringResult;
  } catch {
    return null;
  }
}

export function persistFinalReport(result: ScoringResult): void {
  localStorage.setItem(SAVED_RESULT_KEY, JSON.stringify({ result, savedAt: new Date().toISOString() }));
}

export function clearQuizState(): void {
  localStorage.removeItem(ANSWERS_KEY);
  localStorage.removeItem(RESULT_KEY);
}
