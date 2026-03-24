/**
 * StepGame Component
 *
 * Quiz mode for practicing whole-step / half-step navigation.
 * Users calculate the resulting note after applying a sequence of W/H steps.
 */

import { useState, useEffect, useRef } from 'react';
import {
  formatPatternSpaced,
  generateRandomNote,
  applyPattern,
} from '../utils/stepCalculator';
import {
  StepQuestion,
  StepType,
  STEP_SEMITONES,
} from '../data/stepGameData';
import { getPreferSharpsForPractice } from '../data/standardKeys';
import { useStandardKeyMode } from '../context/StandardKeyModeContext';
import { ScoreTracker } from './ScoreTracker';
import { StartingNotesFilter } from './StartingNotesFilter';
import { getRandomRoot } from '../utils/rootNoteHelpers';

export function StepGame() {
  const { standardKeyMode, selectedRoots } = useStandardKeyMode();

  const [currentQuestion, setCurrentQuestion] = useState<StepQuestion | null>(
    null
  );
  const [showAnswer, setShowAnswer] = useState(false);

  const [patternLength, setPatternLength] = useState(3);

  const [includeWholeSteps, setIncludeWholeSteps] = useState(true);
  const [includeHalfSteps, setIncludeHalfSteps] = useState(true);

  const [totalQuestions, setTotalQuestions] = useState(0);
  const [answersRevealed, setAnswersRevealed] = useState(0);

  const [showLegend, setShowLegend] = useState(false);

  const statsSeeded = useRef(false);

  const buildQuestion = (): StepQuestion => {
    const enabledSteps: StepType[] = [];
    if (includeWholeSteps) enabledSteps.push('W');
    if (includeHalfSteps) enabledSteps.push('H');

    if (enabledSteps.length === 0) {
      enabledSteps.push('W', 'H');
    }

    const pattern: StepType[] = [];
    for (let i = 0; i < patternLength; i++) {
      const randomStep =
        enabledSteps[Math.floor(Math.random() * enabledSteps.length)]!;
      pattern.push(randomStep);
    }

    const startNote = getRandomRoot(selectedRoots, 'all');
    const preferSharps = getPreferSharpsForPractice(
      startNote,
      standardKeyMode
    );
    const answer = applyPattern(startNote, pattern, preferSharps);

    return { startNote, pattern, answer };
  };

  useEffect(() => {
    const question = buildQuestion();
    setCurrentQuestion(question);
    setShowAnswer(false);

    if (!statsSeeded.current) {
      statsSeeded.current = true;
      setTotalQuestions((c) => c + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- regenerate only when standard key mode or selected roots change; controls have their own handlers
  }, [standardKeyMode, selectedRoots]);

  const generateNewQuestion = () => {
    const question = buildQuestion();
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

  const handleLengthChange = (newLength: number) => {
    setPatternLength(newLength);
    setTimeout(() => generateNewQuestion(), 0);
  };

  const handleWholeStepToggle = (enabled: boolean) => {
    if (!enabled && !includeHalfSteps) return;
    setIncludeWholeSteps(enabled);
    setTimeout(() => generateNewQuestion(), 0);
  };

  const handleHalfStepToggle = (enabled: boolean) => {
    if (!enabled && !includeWholeSteps) return;
    setIncludeHalfSteps(enabled);
    setTimeout(() => generateNewQuestion(), 0);
  };

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <StartingNotesFilter />

      <div className="step-controls">
        <label className="control-label">
          Pattern Length:
          <select
            value={patternLength}
            onChange={(e) => handleLengthChange(Number(e.target.value))}
            className="control-select"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((len) => (
              <option key={len} value={len}>
                {len}
              </option>
            ))}
          </select>
        </label>

        <div className="step-toggles">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={includeWholeSteps}
              onChange={(e) => handleWholeStepToggle(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>Whole Steps (W)</span>
          </label>
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={includeHalfSteps}
              onChange={(e) => handleHalfStepToggle(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>Half Steps (H)</span>
          </label>
        </div>
      </div>

      <div className="question-card">
        <div className="question-label">Starting Note:</div>
        <div className="step-start-note">{currentQuestion.startNote}</div>

        <div className="question-label step-pattern-label">
          Apply this pattern:
        </div>
        <div className="step-pattern">
          {formatPatternSpaced(currentQuestion.pattern)}
        </div>

        <div className="question-label step-final-label">
          What is the final note?
        </div>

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
      </div>

      <div className="formula-sheet">
        <button
          className="formula-toggle"
          onClick={() => setShowLegend(!showLegend)}
          aria-expanded={showLegend}
        >
          {showLegend ? '▼' : '▶'} Step Legend
        </button>

        {showLegend && (
          <div className="formula-content">
            <div className="formula-item">
              <span className="formula-name">W (Whole Step)</span>
              <span className="formula-arrow">→</span>
              <span className="formula-intervals">
                {STEP_SEMITONES.W} semitones
              </span>
            </div>
            <div className="formula-item">
              <span className="formula-name">H (Half Step)</span>
              <span className="formula-arrow">→</span>
              <span className="formula-intervals">
                {STEP_SEMITONES.H} semitone
              </span>
            </div>
            <div className="step-example">
              <strong>Example:</strong> C + W = D (2 semitones up)
              <br />
              <strong>Example:</strong> E + H = F (1 semitone up)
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
