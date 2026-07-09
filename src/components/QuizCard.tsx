import type { Question } from '../types/quiz.js';

interface QuizCardProps {
  question: Question;
  questionIndex: number;
  selectedOption?: number;
  onSelect: (optionIndex: number) => void;
}

export function QuizCard({ question, questionIndex, selectedOption, onSelect }: QuizCardProps) {
  return (
    <section className="quiz-card" aria-labelledby={question.id}>
      <p className="eyebrow">Question {String(questionIndex + 1).padStart(2, '0')}</p>
      <h1 id={question.id}>{question.title}</h1>
      <div className="option-list">
        {question.options.map((option, optionIndex) => (
          <button
            className={`option-button ${selectedOption === optionIndex ? 'is-selected' : ''}`}
            key={option.text}
            type="button"
            onClick={() => onSelect(optionIndex)}
          >
            <span className="option-index">{String.fromCharCode(65 + optionIndex)}</span>
            <span>
              <strong>{option.text}</strong>
              <small>{option.description}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
