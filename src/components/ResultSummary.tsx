import { dimensionLabels, resultProfiles } from '../data/results.js';
import { createReportSummary, resultLabels, type ScoringResult } from '../lib/scoring.js';
import { dimensions } from '../types/quiz.js';

interface Props { result: ScoringResult; onCopy: () => void; onSave: () => void; copyStatus: string; saveStatus: string; }
const percent = (value: number) => Math.round(value * 100);

export function ResultSummary({ result, onCopy, onSave, copyStatus, saveStatus }: Props) {
  const profile = resultProfiles[result.bestResult];
  const weakDirections = result.rankedResults.slice(-2).reverse();

  return <article className="report">
    <section className="report-hero">
      <p className="eyebrow">Full Report</p><h1>{profile.title}</h1><p>{profile.subtitle}</p>
      <div className="score-ring" aria-label={`适配指数 ${result.matchScore}/100`}><strong>{result.matchScore}</strong><span>/100</span></div>
      <div className="tag-row">{profile.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
    </section>

    <section className="report-section"><h2>8 个维度分数</h2><div className="dimension-list">
      {dimensions.map((dimension) => <div className="dimension-item" key={dimension}><div><span>{dimensionLabels[dimension]}</span><strong>{percent(result.normalizedScores[dimension])}</strong></div><div className="mini-track"><div style={{ width: `${percent(result.normalizedScores[dimension])}%` }} /></div></div>)}
    </div></section>

    <section className="report-section"><h2>前三副业方向排序</h2><ol className="ranking-list">
      {result.top3Results.map((type, index) => { const item = resultProfiles[type]; return <li key={type}><span>{index + 1}</span><div><strong>{resultLabels[type]}</strong><p>{item.goodFitReason}</p><small>适用条件：{item.fitConditions.join('、')}</small><small>主要阻碍：{item.blockers.join('、')}</small></div><em>{result.displayScores[type]}</em></li>; })}
    </ol></section>

    <section className="report-grid"><div className="report-section"><h2>为什么适合你</h2><p>{profile.goodFitReason}</p></div><div className="report-section"><h2>风险提醒</h2><p>{profile.riskReminder}</p></div></section>

    <section className="report-section"><h2>不建议优先尝试</h2><ul className="pill-list">{[...profile.notRecommended, ...weakDirections.map((item) => resultLabels[item.type])].slice(0, 5).map((item) => <li key={item}>{item}</li>)}</ul></section>
    <section className="report-section"><h2>适合你的具体小项目</h2><div className="project-grid">{profile.projects.map((project) => <span key={project}>{project}</span>)}</div></section>
    <section className="report-section"><h2>建议从这里开始</h2><p>{profile.firstAction}</p></section>
    <section className="report-section"><h2>AI 工具使用建议</h2><ul>{profile.aiAdvice.map((item) => <li key={item}>{item}</li>)}</ul></section>

    <section className="report-section summary-box"><h2>测试结果报告摘要</h2><p className="report-summary-text">{createReportSummary(result)}</p><div className="action-row"><button type="button" onClick={onCopy}>一键复制报告摘要</button><button type="button" className="secondary-button" onClick={onSave}>保存结果</button></div><div className="status-row"><span>{copyStatus}</span><span>{saveStatus}</span></div></section>
  </article>;
}
