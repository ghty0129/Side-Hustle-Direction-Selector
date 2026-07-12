import { QUIZ_VERSION } from '../data/questions.js';
import type { QuizAnswers, ScoringResult } from '../types/quiz.js';

const ANSWERS_KEY = 'side_hustle_selector_answers';
const RESULT_KEY = 'side_hustle_selector_result';
const SAVED_RESULT_KEY = 'side_hustle_selector_saved_result';

interface Versioned<T> { version: number; data: T; }

function saveVersioned<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify({ version: QUIZ_VERSION, data } satisfies Versioned<T>));
}

function loadVersioned<T>(key: string): T | null {
  const stored = localStorage.getItem(key);
  if (!stored) return null;
  try {
    const parsed = JSON.parse(stored) as Partial<Versioned<T>>;
    if (parsed.version !== QUIZ_VERSION || parsed.data === undefined) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
}

export function saveAnswers(answers: QuizAnswers): void { saveVersioned(ANSWERS_KEY, answers); }
export function loadAnswers(): QuizAnswers { return loadVersioned<QuizAnswers>(ANSWERS_KEY) ?? {}; }
export function saveResult(result: ScoringResult): void { saveVersioned(RESULT_KEY, result); }
export function loadResult(): ScoringResult | null { return loadVersioned<ScoringResult>(RESULT_KEY); }
export function persistFinalReport(result: ScoringResult): void {
  localStorage.setItem(SAVED_RESULT_KEY, JSON.stringify({ version: QUIZ_VERSION, result, savedAt: new Date().toISOString() }));
}
export function clearQuizState(): void { localStorage.removeItem(ANSWERS_KEY); localStorage.removeItem(RESULT_KEY); }
