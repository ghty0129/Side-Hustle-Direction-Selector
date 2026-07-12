export const dimensions = [
  'time',
  'cash',
  'skill',
  'content',
  'sales',
  'execution',
  'risk',
  'automation',
] as const;

export const DIMENSIONS = dimensions;

export type Dimension = (typeof dimensions)[number];
export type DimensionKey = Dimension;
export type DimensionScores = Record<Dimension, number>;
export type PartialDimensionScores = Partial<DimensionScores>;

export interface QuestionOption {
  text: string;
  description: string;
  scores: PartialDimensionScores;
  resultSignals?: ResultType[];
  resultConflicts?: ResultType[];
}

export interface Question {
  id: string;
  title: string;
  options: QuestionOption[];
}

export type ResultType =
  | 'stable_side_hustle'
  | 'digital_asset'
  | 'content_ip'
  | 'service_freelance'
  | 'trading_resale'
  | 'micro_saas'
  | 'offline_practical';

export type QuizAnswers = Record<string, number>;

export interface RankedResult {
  type: ResultType;
  score: number;
}

export interface ScoringResult {
  bestResult: ResultType;
  top3Results: ResultType[];
  rankedResults: RankedResult[];
  matchScore: number;
  normalizedScores: DimensionScores;
  rawScores: DimensionScores;
  displayScores: Record<ResultType, number>;
  strengths: Dimension[];
  constraints: Dimension[];
  answeredCount: number;
  confidence: 'high' | 'medium' | 'low';
  scoreGap: number;
}

export interface ResultProfile {
  type: ResultType;
  title: string;
  shortName: string;
  subtitle: string;
  tags: string[];
  recommendedDirections: string[];
  goodFitReason: string;
  riskReminder: string;
  firstAction: string;
  fitConditions: string[];
  blockers: string[];
  notRecommended: string[];
  projects: string[];
  aiAdvice: string[];
}
