/**
 * ChordQuiz Component
 *
 * Quiz mode for practicing chord tone recall.
 * Displays random chord questions and allows users to reveal answers.
 */

import { useState, useEffect, useRef } from 'react';
import { ROOT_NOTES, CHORD_QUALITIES } from '../data/musicData';
import { ROOT_NOTES_STANDARD } from '../data/standardKeys';
import { generateQuestion, QuizQuestion } from '../utils/chordCalculator';
import { useStandardKeyMode } from '../context/StandardKeyModeContext';
import { FormulaSheet } from './FormulaSheet';
import { ScoreTracker } from './ScoreTracker';

export function ChordQuiz() {
  const { standardKeyMode } = useStandardKeyMode();

  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(
    null
  );
  const [showAnswer, setShowAnswer] = useState(false);

  const [totalQuestions, setTotalQuestions] = useState(0);
  const [answersRevealed, setAnswersRevealed] = useState(0);

  const statsSeeded = useRef(false);

  useEffect(() => {
    const roots = standardKeyMode ? ROOT_NOTES_STANDARD : ROOT_NOTES;
    const question = generateQuestion(roots, CHORD_QUALITIES, standardKeyMode);
    setCurrentQuestion(question);
    setShowAnswer(false);

    if (!statsSeeded.current) {
      statsSeeded.current = true;
      setTotalQuestions((c) => c + 1);
    }
  }, [standardKeyMode]);

  const generateNewQuestion = () => {
    const roots = standardKeyMode ? ROOT_NOTES_STANDARD : ROOT_NOTES;
    const question = generateQuestion(roots, CHORD_QUALITIES, standardKeyMode);
    setCurrentQuestion(question);
    setShowAnswer(false);
    setTotalQuestions((prev) => prev + 1);
  };

  const handleButtonClick = () => {
    if (!showAnswer) {
      setShowAnswer(true);
      setAnswersRevealed((prev) => prev + 1);
    } else {
      generateNewQuestion();
    }
  };

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="question-card">
        <div className="question-label">Name the notes in:</div>
        <div className="question-text">
          <span className="question-root">{currentQuestion.root.name}</span>{' '}
          <span className="question-quality">
            {currentQuestion.quality.name}
          </span>
        </div>

        <div className="button-group">
          <button className="btn btn-primary" onClick={handleButtonClick}>
            {showAnswer ? 'Next Question' : 'Show Answer'}
          </button>
        </div>

        {showAnswer && (
          <div className="answer-section">
            <div className="answer-label">Answer:</div>
            <div className="answer-notes">
              {currentQuestion.answer.join(' - ')}
            </div>
          </div>
        )}
      </div>

      <FormulaSheet qualities={CHORD_QUALITIES} />

      <ScoreTracker
        totalQuestions={totalQuestions}
        answersRevealed={answersRevealed}
      />
    </>
  );
}
