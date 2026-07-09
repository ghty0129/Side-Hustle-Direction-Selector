import { dimensionLabels, resultProfiles } from '../data/results.js';
import { createReportSummary, resultLabels, type ScoringResult } from '../lib/scoring.js';
import { dimensions } from '../types/quiz.js';

interface ResultSummaryProps {
  result: ScoringResult;
  onCopy: () => void;
  onSave: () => void;
  copyStatus: string;
  saveStatus: string;
}

function percent(value: number): number {
  return Math.round(value * 100);
}

export function ResultSummary({
  result,
  onCopy,
  onSave,
  copyStatus,
  saveStatus,
}: ResultSummaryProps) {
  const profile = resultProfiles[result.bestResult];
  const weakDirections = result.rankedResults.slice(-2).reverse();

  return (
    <article className="report">
      <section className="report-hero">
        <p className="eyebrow">Full Report</p>
        <h1>{profile.title}</h1>
        <p>{profile.subtitle}</p>
        <div className="score-ring" aria-label={`适配指数 ${result.matchScore}/100`}>
          <strong>{result.matchScore}</strong>
          <span>/100</span>
        </div>
        <div className="tag-row">
          {profile.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>

      <section className="report-section">
        <h2>8 个维度分数</h2>
        <div className="dimension-list">
          {dimensions.map((dimension) => (
            <div className="dimension-item" key={dimension}>
              <div>
                <span>{dimensionLabels[dimension]}</span>
                <strong>{percent(result.normalizedScores[dimension])}</strong>
              </div>
              <div className="mini-track">
                <div style={{ width: `${percent(result.normalizedScores[dimension])}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="report-section">
        <h2>前三副业方向排序</h2>
        <ol className="ranking-list">
          {result.top3Results.map((type, index) => {
            const ranked = result.rankedResults.find((item) => item.type === type);
            const itemProfile = resultProfiles[type];

            return (
              <li key={type}>
                <span>{index + 1}</span>
                <div>
                  <strong>{resultLabels[type]}</strong>
                  <p>{itemProfile.goodFitReason}</p>
                  <small>风险提醒：{itemProfile.riskReminder}</small>
                </div>
                <em>{Math.round((ranked?.score ?? 0) * 100)}</em>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="report-grid">
        <div className="report-section">
          <h2>为什么适合你</h2>
          <p>{profile.goodFitReason}</p>
        </div>
        <div className="report-section">
          <h2>风险提醒</h2>
          <p>{profile.riskReminder}</p>
        </div>
      </section>

      <section className="report-section">
        <h2>不建议优先尝试的副业类型</h2>
        <ul className="pill-list">
          {[...profile.notRecommended, ...weakDirections.map((item) => resultLabels[item.type])]
            .slice(0, 5)
            .map((item) => (
              <li key={item}>{item}</li>
            ))}
        </ul>
      </section>

      <section className="report-section">
        <h2>适合你的 10 个具体小项目</h2>
        <div className="project-grid">
          {profile.projects.map((project) => (
            <span key={project}>{project}</span>
          ))}
        </div>
      </section>

      <section className="report-section">
        <h2>14 天低成本试错计划</h2>
        <ol className="plan-list">
          {profile.trialPlan.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="report-section">
        <h2>AI 工具使用建议</h2>
        <ul>
          {profile.aiAdvice.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="report-section summary-box">
        <h2>报告摘要</h2>
        <p>{createReportSummary(result)}</p>
        <div className="action-row">
          <button type="button" onClick={onCopy}>
            一键复制报告摘要
          </button>
          <button type="button" className="secondary-button" onClick={onSave}>
            保存结果
          </button>
        </div>
        <div className="status-row">
          <span>{copyStatus}</span>
          <span>{saveStatus}</span>
        </div>
      </section>
    </article>
  );
}
