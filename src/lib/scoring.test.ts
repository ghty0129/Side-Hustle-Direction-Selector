import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMaxScores,
  scoreQuiz,
  type Question,
} from './scoring.js';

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
    assert.equal(result.matchScore >= 70 && result.matchScore <= 98, true);
  });
});
