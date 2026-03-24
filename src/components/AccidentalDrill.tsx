/**
 * AccidentalDrill Component
 *
 * Quiz mode for identifying accidentals in major keys.
 * Users determine if a note is natural, sharp, or flat in a given key.
 */

import { useState, useEffect, useRef } from 'react';
import {
  generateAccidentalQuestion,
  generateExplanation,
} from '../utils/accidentalCalculator';
import {
  AccidentalQuestion,
  AccidentalType,
  ORDER_OF_SHARPS,
  ORDER_OF_FLATS,
  CIRCLE_OF_FIFTHS_SHARP_SIDE,
  CIRCLE_OF_FIFTHS_FLAT_SIDE,
} from '../data/accidentalDrillData';
import { useStandardKeyMode } from '../context/StandardKeyModeContext';
import { ScoreTracker } from './ScoreTracker';
import { CircleOfFifths } from './CircleOfFifths';

export function AccidentalDrill() {
  const { standardKeyMode } = useStandardKeyMode();

  const [currentQuestion, setCurrentQuestion] =
    useState<AccidentalQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<AccidentalType | null>(
    null
  );
  const [showAnswer, setShowAnswer] = useState(false);

  const [useCommonKeysOnly, setUseCommonKeysOnly] = useState(true);
  const [keyFilter, setKeyFilter] = useState<'all' | 'sharp' | 'flat'>('all');

  const [totalQuestions, setTotalQuestions] = useState(0);
  const [answersRevealed, setAnswersRevealed] = useState(0);

  const [showCheatSheet, setShowCheatSheet] = useState(false);

  const statsSeeded = useRef(false);

  useEffect(() => {
    const question = generateAccidentalQuestion(
      standardKeyMode,
      standardKeyMode ? false : useCommonKeysOnly,
      keyFilter
    );
    setCurrentQuestion(question);
    setSelectedAnswer(null);
    setShowAnswer(false);

    if (!statsSeeded.current) {
      statsSeeded.current = true;
      setTotalQuestions((c) => c + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [standardKeyMode]);

  const generateNewQuestion = () => {
    const question = generateAccidentalQuestion(
      standardKeyMode,
      standardKeyMode ? false : useCommonKeysOnly,
      keyFilter
    );
    setCurrentQuestion(question);
    setSelectedAnswer(null);
    setShowAnswer(false);
    setTotalQuestions((prev) => prev + 1);
  };

  const handleAnswerSelect = (answer: AccidentalType) => {
    if (!showAnswer) {
      setSelectedAnswer(answer);
      setShowAnswer(true);
      setAnswersRevealed((prev) => prev + 1);
    }
  };

  const handleButtonClick = () => {
    generateNewQuestion();
  };

  const handleCommonKeysToggle = (enabled: boolean) => {
    if (standardKeyMode) return;
    setUseCommonKeysOnly(enabled);
    setTimeout(() => {
      const question = generateAccidentalQuestion(
        standardKeyMode,
        enabled,
        keyFilter
      );
      setCurrentQuestion(question);
      setSelectedAnswer(null);
      setShowAnswer(false);
      setTotalQuestions((prev) => prev + 1);
    }, 0);
  };

  const handleKeyFilterChange = (filter: 'all' | 'sharp' | 'flat') => {
    setKeyFilter(filter);
    setTimeout(() => {
      const question = generateAccidentalQuestion(
        standardKeyMode,
        standardKeyMode ? false : useCommonKeysOnly,
        filter
      );
      setCurrentQuestion(question);
      setSelectedAnswer(null);
      setShowAnswer(false);
      setTotalQuestions((prev) => prev + 1);
    }, 0);
  };

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  const isCorrect =
    selectedAnswer === currentQuestion.correctAccidental && showAnswer;
  const isIncorrect =
    selectedAnswer !== currentQuestion.correctAccidental && showAnswer;

  return (
    <>
      <div className="accidental-controls">
        {standardKeyMode ? (
          <p className="accidental-standard-hint">
            Standard Key Mode uses the 12 standard musician-friendly major keys.
            Turn Standard Key Mode off to use &ldquo;Common Keys Only&rdquo; for
            a smaller set.
          </p>
        ) : (
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={useCommonKeysOnly}
              onChange={(e) => handleCommonKeysToggle(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>Common Keys Only</span>
          </label>
        )}

        <div className="key-filter-group">
          <span className="filter-label">Key Type:</span>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${keyFilter === 'all' ? 'active' : ''}`}
              onClick={() => handleKeyFilterChange('all')}
            >
              All Keys
            </button>
            <button
              className={`filter-btn ${keyFilter === 'sharp' ? 'active' : ''}`}
              onClick={() => handleKeyFilterChange('sharp')}
            >
              Sharp Keys
            </button>
            <button
              className={`filter-btn ${keyFilter === 'flat' ? 'active' : ''}`}
              onClick={() => handleKeyFilterChange('flat')}
            >
              Flat Keys
            </button>
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="question-label">Key:</div>
        <div className="accidental-key">{currentQuestion.key.root} Major</div>

        <div className="question-label accidental-note-label">Note:</div>
        <div className="accidental-note-letter">
          {currentQuestion.noteLetter}
        </div>

        <div className="question-label accidental-question-text">
          What is this note in this key?
        </div>

        <div className="accidental-options">
          <button
            className={`accidental-btn ${
              selectedAnswer === 'natural' ? 'selected' : ''
            } ${
              showAnswer && currentQuestion.correctAccidental === 'natural'
                ? 'correct'
                : ''
            } ${
              showAnswer &&
              selectedAnswer === 'natural' &&
              currentQuestion.correctAccidental !== 'natural'
                ? 'incorrect'
                : ''
            }`}
            onClick={() => handleAnswerSelect('natural')}
            disabled={showAnswer}
          >
            Natural ({currentQuestion.noteLetter})
          </button>
          <button
            className={`accidental-btn ${
              selectedAnswer === 'sharp' ? 'selected' : ''
            } ${
              showAnswer && currentQuestion.correctAccidental === 'sharp'
                ? 'correct'
                : ''
            } ${
              showAnswer &&
              selectedAnswer === 'sharp' &&
              currentQuestion.correctAccidental !== 'sharp'
                ? 'incorrect'
                : ''
            }`}
            onClick={() => handleAnswerSelect('sharp')}
            disabled={showAnswer}
          >
            Sharp ({currentQuestion.noteLetter}#)
          </button>
          <button
            className={`accidental-btn ${
              selectedAnswer === 'flat' ? 'selected' : ''
            } ${
              showAnswer && currentQuestion.correctAccidental === 'flat'
                ? 'correct'
                : ''
            } ${
              showAnswer &&
              selectedAnswer === 'flat' &&
              currentQuestion.correctAccidental !== 'flat'
                ? 'incorrect'
                : ''
            }`}
            onClick={() => handleAnswerSelect('flat')}
            disabled={showAnswer}
          >
            Flat ({currentQuestion.noteLetter}b)
          </button>
        </div>

        <div className="button-group">
          <button className="btn btn-primary" onClick={handleButtonClick}>
            Next Question
          </button>
        </div>

        {showAnswer && (
          <div className="answer-section">
            <div className="answer-label">
              {isCorrect && '✓ Correct!'}
              {isIncorrect && '✗ Incorrect'}
              {!selectedAnswer && 'Answer:'}
            </div>
            <div className="answer-notes">
              {currentQuestion.correctNoteName}
            </div>
            <div className="accidental-explanation">
              {generateExplanation(
                currentQuestion.key,
                currentQuestion.noteLetter,
                currentQuestion.correctAccidental
              )}
            </div>
          </div>
        )}
      </div>

      <div className="formula-sheet">
        <button
          className="formula-toggle"
          onClick={() => setShowCheatSheet(!showCheatSheet)}
          aria-expanded={showCheatSheet}
        >
          {showCheatSheet ? '▼' : '▶'} Key Signature Cheat Sheet
        </button>

        {showCheatSheet && (
          <div className="formula-content">
            <div className="cheat-section">
              <strong>Order of Sharps:</strong>
              <div className="cheat-order">{ORDER_OF_SHARPS.join(' - ')}</div>
              <span className="cheat-hint">
                (Each sharp key adds the next sharp in this order)
              </span>
            </div>

            <div className="cheat-section">
              <strong>Order of Flats:</strong>
              <div className="cheat-order">{ORDER_OF_FLATS.join(' - ')}</div>
              <span className="cheat-hint">
                (Each flat key adds the next flat in this order)
              </span>
            </div>

            <div className="cheat-section">
              <strong>Circle of Fifths:</strong>
              <CircleOfFifths currentKey={currentQuestion.key.root} />
              <span className="cheat-hint" style={{ textAlign: 'center', display: 'block', marginTop: '8px' }}>
                Moving clockwise adds sharps; counterclockwise adds flats
              </span>
            </div>

            <div className="step-example">
              <strong>Examples:</strong>
              <br />
              G major = 1 sharp (F#)
              <br />
              D major = 2 sharps (F#, C#)
              <br />
              F major = 1 flat (Bb)
              <br />
              Bb major = 2 flats (Bb, Eb)
            </div>
          </div>
        )}
      </div>

      <ScoreTracker
        totalQuestions={totalQuestions}
        answersRevealed={answersRevealed}
      />
    </>
  );
}
