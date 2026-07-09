import { questions as defaultQuestions } from '../data/questions.js';
import {
  DIMENSIONS,
  dimensions,
  type Dimension,
  type DimensionScores,
  type Question,
  type QuizAnswers,
  type RankedResult,
  type ResultType,
  type ScoringResult,
} from '../types/quiz.js';

export type {
  Dimension,
  DimensionScores,
  Question,
  QuizAnswers,
  RankedResult,
  ResultType,
  ScoringResult,
};

type MatchFeature = Dimension | 'lowTime' | 'lowCash' | 'lowRisk' | 'lowAutomation';
type ResultWeights = Record<ResultType, Partial<Record<MatchFeature, number>>>;

const RESULT_ORDER: ResultType[] = [
  'stable_side_hustle',
  'digital_asset',
  'content_ip',
  'service_freelance',
  'trading_resale',
  'micro_saas',
  'offline_practical',
];

export const resultLabels: Record<ResultType, string> = {
  stable_side_hustle: '上班 + 轻副业型',
  digital_asset: '数字资产型',
  content_ip: '内容 IP 型',
  service_freelance: '服务交付型',
  trading_resale: '交易倒卖型',
  micro_saas: '工具产品型',
  offline_practical: '本地实操型',
};

export const resultWeights: ResultWeights = {
  stable_side_hustle: {
    lowTime: 0.25,
    lowCash: 0.2,
    lowRisk: 0.25,
    execution: 0.1,
    skill: 0.1,
    automation: 0.1,
  },
  digital_asset: {
    automation: 0.3,
    skill: 0.25,
    execution: 0.2,
    content: 0.1,
    lowRisk: 0.1,
    lowCash: 0.05,
  },
  content_ip: {
    content: 0.4,
    execution: 0.25,
    sales: 0.1,
    skill: 0.1,
    lowCash: 0.1,
    risk: 0.05,
  },
  service_freelance: {
    skill: 0.35,
    sales: 0.25,
    execution: 0.25,
    time: 0.1,
    automation: 0.05,
  },
  trading_resale: {
    sales: 0.3,
    execution: 0.25,
    risk: 0.2,
    cash: 0.15,
    time: 0.1,
  },
  micro_saas: {
    automation: 0.35,
    skill: 0.25,
    execution: 0.2,
    time: 0.1,
    risk: 0.1,
  },
  offline_practical: {
    execution: 0.3,
    sales: 0.25,
    time: 0.2,
    lowAutomation: 0.1,
    risk: 0.1,
    cash: 0.05,
  },
};

function createEmptyScores(): DimensionScores {
  return DIMENSIONS.reduce((scores, dimension) => {
    scores[dimension] = 0;
    return scores;
  }, {} as DimensionScores);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function calculateMaxScores(quizQuestions: Question[] = defaultQuestions): DimensionScores {
  const maxScores = createEmptyScores();

  for (const question of quizQuestions) {
    for (const dimension of dimensions) {
      const questionMax = Math.max(
        0,
        ...question.options.map((option) => option.scores[dimension] ?? 0),
      );

      maxScores[dimension] += questionMax;
    }
  }

  return maxScores;
}

export function calculateRawScores(
  answers: QuizAnswers,
  quizQuestions: Question[] = defaultQuestions,
): DimensionScores {
  const rawScores = createEmptyScores();

  for (const question of quizQuestions) {
    const selectedOptionIndex = answers[question.id];
    const selectedOption = question.options[selectedOptionIndex];

    if (!selectedOption) {
      continue;
    }

    for (const dimension of dimensions) {
      rawScores[dimension] += selectedOption.scores[dimension] ?? 0;
    }
  }

  return rawScores;
}

export function normalizeScores(
  rawScores: DimensionScores,
  maxScores: DimensionScores,
): DimensionScores {
  const normalizedScores = createEmptyScores();

  for (const dimension of dimensions) {
    normalizedScores[dimension] =
      maxScores[dimension] === 0 ? 0 : clamp(rawScores[dimension] / maxScores[dimension], 0, 1);
  }

  return normalizedScores;
}

export function createMatchFeatures(
  normalizedScores: DimensionScores,
): Record<MatchFeature, number> {
  return {
    ...normalizedScores,
    lowTime: 1 - normalizedScores.time,
    lowCash: 1 - normalizedScores.cash,
    lowRisk: 1 - normalizedScores.risk,
    lowAutomation: 1 - normalizedScores.automation,
  };
}

function calculateResultScore(
  weights: Partial<Record<MatchFeature, number>>,
  features: Record<MatchFeature, number>,
): number {
  return Object.entries(weights).reduce((total, [feature, weight]) => {
    return total + features[feature as MatchFeature] * (weight ?? 0);
  }, 0);
}

function calculateMatchScore(bestWeightedScore: number): number {
  return clamp(Math.round(68 + bestWeightedScore * 30), 70, 98);
}

export function scoreQuiz(
  answers: QuizAnswers,
  quizQuestions: Question[] = defaultQuestions,
): ScoringResult {
  const maxScores = calculateMaxScores(quizQuestions);
  const rawScores = calculateRawScores(answers, quizQuestions);
  const normalizedScores = normalizeScores(rawScores, maxScores);
  const features = createMatchFeatures(normalizedScores);
  const rankedResults = RESULT_ORDER.map((type) => ({
    type,
    score: calculateResultScore(resultWeights[type], features),
  })).sort((a, b) => b.score - a.score);
  const bestResult = rankedResults[0]?.type ?? 'stable_side_hustle';

  return {
    bestResult,
    top3Results: rankedResults.slice(0, 3).map((result) => result.type),
    rankedResults,
    matchScore: calculateMatchScore(rankedResults[0]?.score ?? 0),
    normalizedScores,
    rawScores,
  };
}

export function createReportSummary(result: ScoringResult): string {
  const main = resultLabels[result.bestResult];
  const top3 = result.top3Results.map((type, index) => `${index + 1}. ${resultLabels[type]}`).join('、');

  return `我测出来是「${main}」，适配指数 ${result.matchScore}/100。前三个适合优先尝试的方向是：${top3}。这个结果更适合用来筛选当前阶段的副业方向，不代表收益保证。`;
}
