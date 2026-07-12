import { questions as defaultQuestions } from '../data/questions.js';
import { dimensionLabels, resultProfiles } from '../data/results.js';
import { DIMENSIONS, dimensions, type Dimension, type DimensionScores, type Question, type QuizAnswers, type RankedResult, type ResultType, type ScoringResult } from '../types/quiz.js';

export type { Dimension, DimensionScores, Question, QuizAnswers, RankedResult, ResultType, ScoringResult };

type MatchFeature = Dimension | 'lowTime' | 'lowCash' | 'lowRisk' | 'lowAutomation';
type ResultWeights = Record<ResultType, Partial<Record<MatchFeature, number>>>;

const RESULT_ORDER: ResultType[] = ['stable_side_hustle', 'digital_asset', 'content_ip', 'service_freelance', 'trading_resale', 'micro_saas', 'offline_practical'];

export const resultLabels: Record<ResultType, string> = {
  stable_side_hustle: '上班 + 轻副业型', digital_asset: '数字资产型', content_ip: '内容 IP 型',
  service_freelance: '服务交付型', trading_resale: '交易倒卖型', micro_saas: '工具产品型', offline_practical: '本地实操型',
};

export const resultWeights: ResultWeights = {
  stable_side_hustle: { lowTime: .16, lowCash: .12, lowRisk: .16, execution: .08, skill: .08, automation: .05 },
  digital_asset: { automation: .3, skill: .25, execution: .2, content: .1, lowRisk: .1, lowCash: .05 },
  content_ip: { content: .4, execution: .25, sales: .1, skill: .1, lowCash: .1, risk: .05 },
  service_freelance: { skill: .35, sales: .25, execution: .25, time: .1, automation: .05 },
  trading_resale: { sales: .3, execution: .25, risk: .2, cash: .15, time: .1 },
  micro_saas: { automation: .35, skill: .25, execution: .2, time: .1, risk: .1 },
  offline_practical: { execution: .3, sales: .25, time: .2, lowAutomation: .1, risk: .1, cash: .05 },
};

function createEmptyScores(): DimensionScores {
  return DIMENSIONS.reduce((scores, dimension) => { scores[dimension] = 0; return scores; }, {} as DimensionScores);
}

function clamp(value: number, min: number, max: number): number { return Math.min(max, Math.max(min, value)); }

export function calculateMaxScores(quizQuestions: Question[] = defaultQuestions): DimensionScores {
  const maxScores = createEmptyScores();
  for (const question of quizQuestions) {
    for (const dimension of dimensions) {
      maxScores[dimension] += Math.max(0, ...question.options.map((option) => option.scores[dimension] ?? 0));
    }
  }
  return maxScores;
}

export function calculateRawScores(answers: QuizAnswers, quizQuestions: Question[] = defaultQuestions): DimensionScores {
  const rawScores = createEmptyScores();
  for (const question of quizQuestions) {
    const selected = question.options[answers[question.id]];
    if (!selected) continue;
    for (const dimension of dimensions) rawScores[dimension] += selected.scores[dimension] ?? 0;
  }
  return rawScores;
}

export function normalizeScores(rawScores: DimensionScores, maxScores: DimensionScores): DimensionScores {
  const normalized = createEmptyScores();
  for (const dimension of dimensions) normalized[dimension] = maxScores[dimension] === 0 ? 0 : clamp(rawScores[dimension] / maxScores[dimension], 0, 1);
  return normalized;
}

export function createMatchFeatures(scores: DimensionScores): Record<MatchFeature, number> {
  return { ...scores, lowTime: 1 - scores.time, lowCash: 1 - scores.cash, lowRisk: 1 - scores.risk, lowAutomation: 1 - scores.automation };
}

function calculateResultScore(weights: Partial<Record<MatchFeature, number>>, features: Record<MatchFeature, number>): number {
  return Object.entries(weights).reduce((total, [feature, weight]) => total + features[feature as MatchFeature] * (weight ?? 0), 0);
}

export function scoreQuiz(answers: QuizAnswers, quizQuestions: Question[] = defaultQuestions): ScoringResult {
  const maxScores = calculateMaxScores(quizQuestions);
  const rawScores = calculateRawScores(answers, quizQuestions);
  const normalizedScores = normalizeScores(rawScores, maxScores);
  const features = createMatchFeatures(normalizedScores);
  const signalScores = RESULT_ORDER.reduce((scores, type) => { scores[type] = 0; return scores; }, {} as Record<ResultType, number>);
  const maxSignalScores = RESULT_ORDER.reduce((scores, type) => { scores[type] = 0; return scores; }, {} as Record<ResultType, number>);
  for (const question of quizQuestions) {
    const selected = question.options[answers[question.id]];
    for (const type of selected?.resultSignals ?? []) signalScores[type] += .1;
    for (const type of selected?.resultConflicts ?? []) signalScores[type] -= .15;
    for (const type of RESULT_ORDER) {
      if (question.options.some((option) => option.resultSignals?.includes(type))) maxSignalScores[type] += .1;
    }
  }
  const rankedResults = RESULT_ORDER.map((type) => {
    const weightTotal = Object.values(resultWeights[type]).reduce((total, weight) => total + (weight ?? 0), 0);
    const maxScore = weightTotal + maxSignalScores[type];
    const rawMatch = calculateResultScore(resultWeights[type], features) + signalScores[type];
    return { type, score: maxScore === 0 ? 0 : clamp(rawMatch / maxScore, 0, 1) };
  }).sort((a, b) => b.score - a.score);
  const bestResult = rankedResults[0]?.type ?? 'stable_side_hustle';
  const answeredCount = quizQuestions.filter((question) => Number.isInteger(answers[question.id]) && Boolean(question.options[answers[question.id]])).length;
  const completionRate = quizQuestions.length === 0 ? 0 : answeredCount / quizQuestions.length;
  const orderedDimensions = [...dimensions].sort((a, b) => normalizedScores[b] - normalizedScores[a]);
  const bestScore = rankedResults[0]?.score ?? 0;
  const scoreGap = Math.max(0, bestScore - (rankedResults[1]?.score ?? 0));
  const confidence = completionRate < 1 || scoreGap < .025 ? 'low' : scoreGap < .075 ? 'medium' : 'high';
  const displayScores = Object.fromEntries(rankedResults.map((item) => [item.type, Math.round(clamp(item.score * 100, 0, 100))])) as Record<ResultType, number>;

  return {
    bestResult, top3Results: rankedResults.slice(0, 3).map((item) => item.type), rankedResults,
    matchScore: Math.round(clamp(bestScore * 100 * completionRate, 0, 100)), normalizedScores, rawScores,
    displayScores, strengths: orderedDimensions.slice(0, 2), constraints: orderedDimensions.slice(-2).reverse(),
    answeredCount, confidence, scoreGap: Math.round(scoreGap * 1000) / 1000,
  };
}

export function createReportSummary(result: ScoringResult): string {
  const profile = resultProfiles[result.bestResult];
  const confidenceLabel = { high: '较高', medium: '中等', low: '较低' }[result.confidence];
  const strengths = result.strengths.map((item) => dimensionLabels[item]).join('、');
  const constraints = result.constraints.map((item) => dimensionLabels[item]).join('、');
  const ranking = result.top3Results.map((type, index) => {
    const item = resultProfiles[type];
    return `${index + 1}. ${resultLabels[type]}（${result.displayScores[type]} 分）：${item.fitConditions[0]}；需要留意${item.blockers[0]}。`;
  }).join('\n');

  return ['【核心结论】', `你的首选方向是「${profile.title}」，当前适配指数 ${result.matchScore}/100，结论可信度${confidenceLabel}。${profile.goodFitReason}`,
    '', '【你的画像】', `目前最突出的条件是${strengths}；相对受限的是${constraints}。这意味着你更适合${profile.fitConditions.join('、')}的路径。`, `主要风险：${profile.riskReminder}`,
    '', '【方向排序】', ranking, '', '【暂不优先】', `${profile.notRecommended.join('、')}。这些方向容易放大你当前在${constraints}方面的限制。`,
    '', '【下一步行动】', profile.firstAction, '', '本结果用于筛选当前阶段的副业方向，不构成收益保证。'].join('\n');
}
