/**
 * IntervalGame Component
 *
 * Quiz mode for practicing interval identification.
 * Users identify the note at a given interval from a root note.
 *
 * Features:
 * - Traditional mode: "Show Answer" button flow
 * - Rapid Fire mode: Timed button selection with auto-advance
 */

import { useState, useEffect, useRef } from 'react';
import { generateIntervalQuestion } from '../utils/intervalCalculator';
import {
  IntervalQuestion,
  INTERVALS,
  DEFAULT_INTERVALS,
} from '../data/intervalGameData';
import {
  ORDER_OF_SHARPS,
  ORDER_OF_FLATS,
  CIRCLE_OF_FIFTHS_SHARP_SIDE,
  CIRCLE_OF_FIFTHS_FLAT_SIDE,
} from '../data/accidentalDrillData';
import { useStandardKeyMode } from '../context/StandardKeyModeContext';
import { ScoreTracker } from './ScoreTracker';
import { CircleOfFifths } from './CircleOfFifths';
import { StartingNotesFilter } from './StartingNotesFilter';
import { ALL_NOTE_NAMES, areEnharmonic } from '../utils/noteNaming';

export function IntervalGame() {
  const { standardKeyMode, selectedRoots } = useStandardKeyMode();

  const [currentQuestion, setCurrentQuestion] =
    useState<IntervalQuestion | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const [enabledIntervals, setEnabledIntervals] = useState<Set<string>>(
    new Set(DEFAULT_INTERVALS)
  );

  const [keyFilter, setKeyFilter] = useState<'all' | 'sharp' | 'flat'>('all');

  // Rapid Fire Mode state
  const [rapidFireMode, setRapidFireMode] = useState(false);
  const [timerLimit, setTimerLimit] = useState(3); // seconds (default 3s for fast practice)
  const [timeRemaining, setTimeRemaining] = useState(3);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  // Stats
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [answersRevealed, setAnswersRevealed] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);

  const [showLegend, setShowLegend] = useState(false);

  const statsSeeded = useRef(false);
  const timerRef = useRef<number | null>(null);

  // Timer countdown effect (only active in Rapid Fire Mode)
  // Updates every 100ms for smooth decimal countdown
  useEffect(() => {
    if (!rapidFireMode || isAnswerRevealed) return;

    if (timeRemaining <= 0) {
      // Time's up - mark as incorrect and auto-advance
      handleTimeout();
      return;
    }

    timerRef.current = window.setTimeout(() => {
      setTimeRemaining((t) => Math.max(0, t - 0.1));
    }, 100);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeRemaining, rapidFireMode, isAnswerRevealed]);

  // Initialize question on mount or when settings change
  useEffect(() => {
    const selectedIntervals = INTERVALS.filter((interval) =>
      enabledIntervals.has(interval.name)
    );
    if (selectedIntervals.length === 0) return;

    const question = generateIntervalQuestion(
      selectedIntervals,
      keyFilter,
      standardKeyMode,
      selectedRoots
    );
    setCurrentQuestion(question);
    setShowAnswer(false);
    setSelectedNote(null);
    setIsAnswerRevealed(false);
    setTimeRemaining(timerLimit);

    if (!statsSeeded.current) {
      statsSeeded.current = true;
      setTotalQuestions((c) => c + 1);
    }
    // Filters and interval toggles refresh the question via their handlers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [standardKeyMode, selectedRoots]);

  // Reset timer when rapid fire mode is toggled or timer limit changes
  useEffect(() => {
    setTimeRemaining(timerLimit);
  }, [timerLimit, rapidFireMode]);

  const generateNewQuestion = () => {
    const selectedIntervals = INTERVALS.filter((interval) =>
      enabledIntervals.has(interval.name)
    );
    if (selectedIntervals.length === 0) {
      setEnabledIntervals(new Set(DEFAULT_INTERVALS));
      return;
    }

    const question = generateIntervalQuestion(
      selectedIntervals,
      keyFilter,
      standardKeyMode,
      selectedRoots
    );
    setCurrentQuestion(question);
    setShowAnswer(false);
    setSelectedNote(null);
    setIsAnswerRevealed(false);
    setTimeRemaining(timerLimit);
    setTotalQuestions((prev) => prev + 1);
  };

  // Traditional mode button handler
  const handleButtonClick = () => {
    if (!showAnswer) {
      setShowAnswer(true);
      setAnswersRevealed((prev) => prev + 1);
    } else {
      generateNewQuestion();
    }
  };

  // Rapid Fire mode: note button click handler
  const handleNoteClick = (noteName: string) => {
    if (!currentQuestion || isAnswerRevealed) return;

    setSelectedNote(noteName);
    setIsAnswerRevealed(true);
    setAnswersRevealed((prev) => prev + 1);

    const isCorrect = areEnharmonic(noteName, currentQuestion.answer);

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      // Auto-advance after short delay
      setTimeout(() => {
        generateNewQuestion();
      }, 800);
    } else {
      setIncorrectCount((c) => c + 1);
      // Auto-advance after showing correct answer
      setTimeout(() => {
        generateNewQuestion();
      }, 1500);
    }
  };

  // Rapid Fire mode: timeout handler
  const handleTimeout = () => {
    if (!currentQuestion || isAnswerRevealed) return;

    setIsAnswerRevealed(true);
    setAnswersRevealed((prev) => prev + 1);
    setIncorrectCount((c) => c + 1);

    // Auto-advance after showing correct answer
    setTimeout(() => {
      generateNewQuestion();
    }, 1500);
  };

  const handleIntervalToggle = (intervalName: string, enabled: boolean) => {
    const newEnabled = new Set(enabledIntervals);

    if (enabled) {
      newEnabled.add(intervalName);
    } else {
      if (newEnabled.size <= 1) return;
      newEnabled.delete(intervalName);
    }

    setEnabledIntervals(newEnabled);
    setTimeout(() => {
      const selectedIntervals = INTERVALS.filter((interval) =>
        newEnabled.has(interval.name)
      );
      if (selectedIntervals.length > 0) {
        const question = generateIntervalQuestion(
          selectedIntervals,
          keyFilter,
          standardKeyMode,
          selectedRoots
        );
        setCurrentQuestion(question);
        setShowAnswer(false);
        setSelectedNote(null);
        setIsAnswerRevealed(false);
        setTimeRemaining(timerLimit);
        setTotalQuestions((prev) => prev + 1);
      }
    }, 0);
  };

  const handleKeyFilterChange = (filter: 'all' | 'sharp' | 'flat') => {
    setKeyFilter(filter);
    setTimeout(() => {
      const selectedIntervals = INTERVALS.filter((interval) =>
        enabledIntervals.has(interval.name)
      );
      if (selectedIntervals.length > 0) {
        const question = generateIntervalQuestion(
          selectedIntervals,
          filter,
          standardKeyMode,
          selectedRoots
        );
        setCurrentQuestion(question);
        setShowAnswer(false);
        setSelectedNote(null);
        setIsAnswerRevealed(false);
        setTimeRemaining(timerLimit);
        setTotalQuestions((prev) => prev + 1);
      }
    }, 0);
  };

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <StartingNotesFilter />

      <div className="interval-controls">
        <div className="interval-controls-header">Select Intervals:</div>
        <div className="interval-toggles">
          {INTERVALS.map((interval) => (
            <label key={interval.name} className="toggle-label">
              <input
                type="checkbox"
                checked={enabledIntervals.has(interval.name)}
                onChange={(e) =>
                  handleIntervalToggle(interval.name, e.target.checked)
                }
                className="toggle-checkbox"
              />
              <span>{interval.name}</span>
            </label>
          ))}
        </div>

        <div className="key-filter-group" style={{ marginTop: '16px' }}>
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

        {/* Rapid Fire Mode Toggle */}
        <div className="rapid-fire-controls" style={{ marginTop: '16px' }}>
          <label className="toggle-label rapid-fire-toggle">
            <input
              type="checkbox"
              checked={rapidFireMode}
              onChange={(e) => setRapidFireMode(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>⚡ Rapid Fire Mode</span>
          </label>

          {rapidFireMode && (
            <div className="timer-limit-control">
              <span className="filter-label">Time Limit (seconds):</span>
              <input
                type="number"
                value={timerLimit}
                onChange={(e) => {
                  const value = parseFloat(e.target.value);
                  if (!isNaN(value) && value > 0) {
                    setTimerLimit(value);
                  }
                }}
                min="0.1"
                max="60"
                step="0.1"
                className="timer-input"
                placeholder="e.g. 2.5"
              />
            </div>
          )}
        </div>
      </div>

      <div className="question-card">
        {/* Timer display (Rapid Fire Mode only) */}
        {rapidFireMode && (
          <div className={`timer-display ${timeRemaining <= 1 ? 'timer-warning' : ''}`}>
            <div className="timer-label">Time Remaining:</div>
            <div className="timer-value">{timeRemaining.toFixed(1)}s</div>
          </div>
        )}

        <div className="question-label">Starting Note:</div>
        <div className="interval-start-note">{currentQuestion.startNote}</div>

        <div className="question-label interval-question-label">
          Find the:
        </div>
        <div className="interval-name">{currentQuestion.interval.name}</div>

        {/* Traditional Mode: Show Answer button */}
        {!rapidFireMode && (
          <>
            <div className="button-group">
              <button className="btn btn-primary" onClick={handleButtonClick}>
                {showAnswer ? 'Next Question' : 'Show Answer'}
              </button>
            </div>

            {showAnswer && (
              <div className="answer-section">
                <div className="answer-label">Answer:</div>
                <div className="answer-notes">{currentQuestion.answer}</div>
              </div>
            )}
          </>
        )}

        {/* Rapid Fire Mode: Note selection buttons */}
        {rapidFireMode && (
          <>
            <div className="question-label" style={{ marginTop: '20px' }}>
              Select the note:
            </div>
            <div className="note-button-grid">
              {ALL_NOTE_NAMES.map((noteName) => {
                const isSelected = selectedNote === noteName;
                const isCorrectAnswer = areEnharmonic(noteName, currentQuestion.answer);
                const showCorrect = isAnswerRevealed && isCorrectAnswer;
                const showIncorrect = isAnswerRevealed && isSelected && !isCorrectAnswer;

                return (
                  <button
                    key={noteName}
                    className={`note-button ${showCorrect ? 'note-correct' : ''} ${
                      showIncorrect ? 'note-incorrect' : ''
                    } ${isSelected && !isAnswerRevealed ? 'note-selected' : ''}`}
                    onClick={() => handleNoteClick(noteName)}
                    disabled={isAnswerRevealed}
                  >
                    {noteName}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="formula-sheet">
        <button
          className="formula-toggle"
          onClick={() => setShowLegend(!showLegend)}
          aria-expanded={showLegend}
        >
          {showLegend ? '▼' : '▶'} Music Theory Reference
        </button>

        {showLegend && (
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
              <CircleOfFifths />
              <span className="cheat-hint" style={{ textAlign: 'center', display: 'block', marginTop: '8px' }}>
                Moving clockwise adds sharps; counterclockwise adds flats
              </span>
            </div>

            <div className="step-example">
              <strong>Key Signature Examples:</strong>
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
        correctCount={rapidFireMode ? correctCount : undefined}
        incorrectCount={rapidFireMode ? incorrectCount : undefined}
      />
    </>
  );
}
