import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMaxScores,
  createReportSummary,
  scoreQuiz,
  type Question,
} from './scoring.js';
import { questions } from '../data/questions.js';

const sampleQuestions: Question[] = [
  {
    id: 'time',
    title: 'time',
    options: [
      { text: 'low', description: 'low', scores: { time: 1, execution: 1 } },
      { text: 'high', description: 'high', scores: { time: 4, execution: 2 } },
    ],
  },
  {
    id: 'risk',
    title: 'risk',
    options: [
      { text: 'low', description: 'low', scores: { risk: 1, automation: 3, skill: 2 } },
      { text: 'high', description: 'high', scores: { risk: 4, sales: 3, cash: 3 } },
    ],
  },
  {
    id: 'content',
    title: 'content',
    options: [
      { text: 'content', description: 'content', scores: { content: 4, execution: 3 } },
      { text: 'service', description: 'service', scores: { skill: 4, sales: 4, execution: 3 } },
    ],
  },
];

describe('scoring', () => {
  it('calculates dimension max scores from the best option in each question', () => {
    assert.deepEqual(calculateMaxScores(sampleQuestions), {
      time: 4,
      cash: 3,
      skill: 6,
      content: 4,
      sales: 7,
      execution: 5,
      risk: 4,
      automation: 3,
    });
  });

  it('normalizes raw scores and returns ranked result matches', () => {
    const result = scoreQuiz(
      {
        time: 0,
        risk: 0,
        content: 0,
      },
      sampleQuestions,
    );

    assert.equal(result.rawScores.time, 1);
    assert.equal(result.normalizedScores.time, 0.25);
    assert.equal(result.normalizedScores.automation, 1);
    assert.equal(result.bestResult, result.top3Results[0]);
    assert.equal(result.top3Results.length, 3);
    assert.equal(Number.isInteger(result.matchScore), true);
    assert.equal(result.matchScore >= 0 && result.matchScore <= 100, true);
    assert.equal(result.strengths.length, 2);
    assert.equal(result.constraints.length, 2);
    assert.equal(/^(high|medium|low)$/.test(result.confidence), true);
  });

  it('uses a 14-question model', () => {
    assert.equal(questions.length, 14);
  });

  it('does not award a reassuring minimum score to weak incomplete answers', () => {
    const result = scoreQuiz({}, sampleQuestions);
    assert.equal(result.matchScore < 70, true);
    assert.equal(result.confidence, 'low');
    assert.equal(result.answeredCount, 0);
  });

  it('ignores invalid option indexes', () => {
    const result = scoreQuiz({ time: 99, risk: -1, content: 0 }, sampleQuestions);
    assert.equal(result.answeredCount, 1);
    assert.equal(result.rawScores.content, 4);
  });

  it('penalizes high-investment directions when time, budget, and risk tolerance are low', () => {
    const answers = Object.fromEntries(Array.from({ length: 14 }, (_, index) => [`q${index + 1}`, 0]));
    const result = scoreQuiz(answers);
    assert.equal(['trading_resale', 'offline_practical'].includes(result.bestResult), false);
    assert.equal(Object.values(result.displayScores).every((score) => score >= 0 && score <= 100), true);
  });

  it('creates a detailed diagnostic report with direction comparisons and action', () => {
    const result = scoreQuiz({ time: 0, risk: 0, content: 0 }, sampleQuestions);
    const summary = createReportSummary(result);

    assert.equal(summary.includes('核心结论'), true);
    assert.equal(summary.includes('你的画像'), true);
    assert.equal(summary.includes('方向排序'), true);
    assert.equal(summary.includes('下一步行动'), true);
    assert.equal(summary.includes('不构成收益保证'), true);
    assert.equal(summary.includes('14 天低成本试错计划'), false);
  });

  it('distinguishes representative profiles across all seven directions', () => {
    const profiles: Array<[string, number[]]> = [
      ['stable_side_hustle', [0, 0, 0, 0, 3, 0, 2, 0, 1, 1, 2, 0, 0, 0]],
      ['digital_asset', [1, 1, 2, 2, 1, 2, 0, 1, 1, 1, 3, 1, 1, 1]],
      ['content_ip', [2, 1, 3, 3, 1, 0, 1, 0, 0, 0, 2, 0, 0, 2]],
      ['service_freelance', [2, 1, 0, 2, 0, 1, 1, 2, 2, 2, 0, 2, 2, 0]],
      ['trading_resale', [3, 3, 0, 1, 2, 3, 2, 3, 2, 3, 0, 3, 3, 3]],
      ['micro_saas', [2, 1, 2, 3, 0, 2, 0, 1, 1, 3, 3, 1, 1, 1]],
      ['offline_practical', [3, 2, 0, 1, 2, 3, 3, 2, 3, 3, 0, 3, 3, 3]],
    ];

    for (const [expected, choices] of profiles) {
      const answers = Object.fromEntries(choices.map((choice, index) => [`q${index + 1}`, choice]));
      assert.equal(scoreQuiz(answers).bestResult, expected);
    }
  });
});
