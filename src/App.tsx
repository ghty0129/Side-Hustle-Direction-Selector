import { useEffect, useMemo, useState } from 'react';
import { QuizCard } from './components/QuizCard.js';
import { ProgressBar } from './components/ProgressBar.js';
import { ResultSummary } from './components/ResultSummary.js';
import { questions } from './data/questions.js';
import { createReportSummary, scoreQuiz } from './lib/scoring.js';
import {
  clearQuizState,
  loadAnswers,
  loadResult,
  persistFinalReport,
  saveAnswers,
  saveResult,
} from './lib/storage.js';
import type { QuizAnswers, ScoringResult } from './types/quiz.js';

type Route = '/' | '/quiz' | '/result';

function getRoute(): Route {
  const redirectedPath = sessionStorage.getItem('spa_redirect_path');

  if (redirectedPath) {
    sessionStorage.removeItem('spa_redirect_path');
    const restoredPath = redirectedPath.split('?')[0].split('#')[0];

    if (restoredPath === '/quiz' || restoredPath === '/result') {
      window.history.replaceState({}, '', restoredPath);
      return restoredPath;
    }
  }

  const path = window.location.pathname;

  if (path === '/quiz' || path === '/result') {
    return path;
  }

  return '/';
}

function navigate(path: Route): void {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

function HomePage() {
  return (
    <main className="page-shell home-page">
      <section className="hero-card">
        <p className="eyebrow">Paid Full Test</p>
        <h1>副业方向选择器</h1>
        <p className="hero-lead">不是所有副业都适合你。先测出你当前阶段最应该优先尝试的方向。</p>
        <div className="hero-panel">
          <span>18 道题</span>
          <span>8 个维度</span>
          <span>完整报告</span>
        </div>
        <p className="hero-copy">
          通过时间、技能、资金、表达、销售、风险承受、执行力、AI 工具能力等维度，
          帮你筛选更适合当前阶段低成本试错的副业方向。
        </p>
        <button className="primary-button" type="button" onClick={() => navigate('/quiz')}>
          开始测试
        </button>
      </section>
      <p className="risk-note">本测试用于方向筛选，不保证收益，也不替代你的实际判断。</p>
    </main>
  );
}

function LoadingReport() {
  return (
    <main className="page-shell loading-page">
      <div className="loader-card">
        <div className="loader-pulse" />
        <h1>正在生成你的副业方向报告</h1>
        <p>正在汇总 8 个维度，并匹配当前阶段更适合优先尝试的方向。</p>
      </div>
    </main>
  );
}

function QuizPage() {
  const [answers, setAnswers] = useState<QuizAnswers>(() => loadAnswers());
  const [currentIndex, setCurrentIndex] = useState(() => {
    const savedAnswers = loadAnswers();
    const answeredCount = questions.findIndex((question) => savedAnswers[question.id] === undefined);
    return answeredCount === -1 ? 0 : answeredCount;
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    saveAnswers(answers);
  }, [answers]);

  function finishTest(nextAnswers: QuizAnswers): void {
    const result = scoreQuiz(nextAnswers);
    saveAnswers(nextAnswers);
    saveResult(result);
    setIsGenerating(true);

    window.setTimeout(() => {
      navigate('/result');
    }, 1500);
  }

  function handleSelect(optionIndex: number): void {
    const nextAnswers = {
      ...answers,
      [currentQuestion.id]: optionIndex,
    };

    setAnswers(nextAnswers);

    if (currentIndex === questions.length - 1) {
      finishTest(nextAnswers);
      return;
    }

    window.setTimeout(() => {
      setCurrentIndex((index) => index + 1);
    }, 180);
  }

  if (isGenerating) {
    return <LoadingReport />;
  }

  return (
    <main className="page-shell quiz-page">
      <ProgressBar current={currentIndex + 1} total={questions.length} />
      <QuizCard
        question={currentQuestion}
        questionIndex={currentIndex}
        selectedOption={answers[currentQuestion.id]}
        onSelect={handleSelect}
      />
      <div className="quiz-nav">
        <button
          className="text-button"
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
        >
          上一题
        </button>
        <span>
          {currentIndex + 1} / {questions.length}
        </span>
      </div>
    </main>
  );
}

function ResultPage() {
  const [result, setResult] = useState<ScoringResult | null>(() => loadResult());
  const [copyStatus, setCopyStatus] = useState('');
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    setResult(loadResult());
  }, []);

  const reportSummary = useMemo(() => (result ? createReportSummary(result) : ''), [result]);

  async function handleCopy(): Promise<void> {
    if (!result) {
      return;
    }

    try {
      await navigator.clipboard.writeText(reportSummary);
      setCopyStatus('已复制');
    } catch {
      setCopyStatus('复制失败，请长按摘要手动复制');
    }
  }

  function handleSave(): void {
    if (!result) {
      return;
    }

    persistFinalReport(result);
    setSaveStatus('已保存到本机');
  }

  function restart(): void {
    clearQuizState();
    navigate('/quiz');
  }

  if (!result) {
    return (
      <main className="page-shell empty-page">
        <section className="hero-card">
          <p className="eyebrow">No Report</p>
          <h1>还没有生成报告</h1>
          <p className="hero-lead">完成 18 道题后，这里会直接展示你的完整版副业方向报告。</p>
          <button className="primary-button" type="button" onClick={() => navigate('/quiz')}>
            开始测试
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell result-page">
      <ResultSummary
        result={result}
        onCopy={handleCopy}
        onSave={handleSave}
        copyStatus={copyStatus}
        saveStatus={saveStatus}
      />
      <button className="restart-button" type="button" onClick={restart}>
        重新测试
      </button>
    </main>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => getRoute());

  useEffect(() => {
    const syncRoute = () => setRoute(getRoute());
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  if (route === '/quiz') {
    return <QuizPage />;
  }

  if (route === '/result') {
    return <ResultPage />;
  }

  return <HomePage />;
}
