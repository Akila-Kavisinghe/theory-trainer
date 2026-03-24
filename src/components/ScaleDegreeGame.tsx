/**
 * ScaleDegreeGame Component
 *
 * Quiz mode for practicing scale degree identification.
 * Users identify notes at specific scale degrees in major/minor keys.
 */

import { useState, useEffect, useRef } from 'react';
import { generateScaleDegreeQuestion } from '../utils/scaleDegreeCalculator';
import {
  ScaleDegreeQuestion,
  MAJOR_SCALE,
  NATURAL_MINOR_SCALE,
  SCALE_DEGREE_NAMES,
} from '../data/scaleDegreeGameData';
import { useStandardKeyMode } from '../context/StandardKeyModeContext';
import { ScoreTracker } from './ScoreTracker';
import { StartingNotesFilter } from './StartingNotesFilter';

export function ScaleDegreeGame() {
  const { standardKeyMode, selectedRoots } = useStandardKeyMode();

  const [currentQuestion, setCurrentQuestion] =
    useState<ScaleDegreeQuestion | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const [includeMajor, setIncludeMajor] = useState(true);
  const [includeMinor, setIncludeMinor] = useState(true);

  const [totalQuestions, setTotalQuestions] = useState(0);
  const [answersRevealed, setAnswersRevealed] = useState(0);

  const [showLegend, setShowLegend] = useState(false);

  const statsSeeded = useRef(false);

  useEffect(() => {
    const enabledScales = [];
    if (includeMajor) enabledScales.push(MAJOR_SCALE);
    if (includeMinor) enabledScales.push(NATURAL_MINOR_SCALE);

    if (enabledScales.length === 0) {
      enabledScales.push(MAJOR_SCALE, NATURAL_MINOR_SCALE);
    }

    const question = generateScaleDegreeQuestion(
      enabledScales,
      standardKeyMode,
      selectedRoots
    );
    setCurrentQuestion(question);
    setShowAnswer(false);

    if (!statsSeeded.current) {
      statsSeeded.current = true;
      setTotalQuestions((c) => c + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [standardKeyMode, selectedRoots]);

  const generateNewQuestion = () => {
    const enabledScales = [];
    if (includeMajor) enabledScales.push(MAJOR_SCALE);
    if (includeMinor) enabledScales.push(NATURAL_MINOR_SCALE);

    if (enabledScales.length === 0) {
      enabledScales.push(MAJOR_SCALE, NATURAL_MINOR_SCALE);
    }

    const question = generateScaleDegreeQuestion(
      enabledScales,
      standardKeyMode,
      selectedRoots
    );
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

  const handleMajorToggle = (enabled: boolean) => {
    if (!enabled && !includeMinor) return;
    setIncludeMajor(enabled);
    setTimeout(() => generateNewQuestion(), 0);
  };

  const handleMinorToggle = (enabled: boolean) => {
    if (!enabled && !includeMajor) return;
    setIncludeMinor(enabled);
    setTimeout(() => generateNewQuestion(), 0);
  };

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <StartingNotesFilter />

      <div className="scale-controls">
        <div className="scale-toggles">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={includeMajor}
              onChange={(e) => handleMajorToggle(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>Major Scales</span>
          </label>
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={includeMinor}
              onChange={(e) => handleMinorToggle(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>Minor Scales</span>
          </label>
        </div>
      </div>

      <div className="question-card">
        <div className="question-label">Key:</div>
        <div className="scale-key">
          {currentQuestion.rootNote} {currentQuestion.scaleType.name}
        </div>

        <div className="question-label scale-degree-question-label">
          Find the:
        </div>
        <div className="scale-degree-display">
          {SCALE_DEGREE_NAMES[currentQuestion.degree]}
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
          {showLegend ? '▼' : '▶'} Scale Reference
        </button>

        {showLegend && (
          <div className="formula-content">
            <div className="scale-reference-section">
              <strong>Major Scale Pattern:</strong> W-W-H-W-W-W-H
              <br />
              <span className="scale-example">
                Example: C Major = C D E F G A B C
              </span>
            </div>
            <div className="scale-reference-section">
              <strong>Minor Scale Pattern:</strong> W-H-W-W-H-W-W
              <br />
              <span className="scale-example">
                Example: A Minor = A B C D E F G A
              </span>
            </div>
            <div className="step-example">
              <strong>Scale Degrees:</strong>
              <br />
              1 = Tonic, 2 = Supertonic, 3 = Mediant, 4 = Subdominant
              <br />
              5 = Dominant, 6 = Submediant, 7 = Leading Tone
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
