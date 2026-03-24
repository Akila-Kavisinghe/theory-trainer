/**
 * Key Signature Count Drill — memorize how many sharps or flats each major key has.
 *
 * Uses only the 15 standard major keys from MAJOR_KEY_SIGNATURES (circle of fifths).
 */

import { useState, useEffect, useRef } from 'react';
import {
  ORDER_OF_SHARPS,
  ORDER_OF_FLATS,
  CIRCLE_OF_FIFTHS_SHARP_SIDE,
  CIRCLE_OF_FIFTHS_FLAT_SIDE,
} from '../data/accidentalDrillData';
import type { KeySignature } from '../data/accidentalDrillData';
import {
  randomMajorKey,
  formatMajorKeySignatureAnswer,
  getMajorKeyExplanation,
  isKeySignatureAnswerCorrect,
  type MajorSignatureAccidentalKind,
} from '../utils/keySignatureCountDrill';
import { useStandardKeyMode } from '../context/StandardKeyModeContext';
import { ScoreTracker } from './ScoreTracker';
import { CircleOfFifths } from './CircleOfFifths';

const COUNT_OPTIONS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

export function KeySignatureCountDrill() {
  const { standardKeyMode } = useStandardKeyMode();

  const [currentKey, setCurrentKey] = useState<KeySignature | null>(null);
  const [userCount, setUserCount] = useState<number>(0);
  const [userKind, setUserKind] = useState<MajorSignatureAccidentalKind>('none');
  const [showAnswer, setShowAnswer] = useState(false);

  const [totalQuestions, setTotalQuestions] = useState(0);
  const [answersRevealed, setAnswersRevealed] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);

  const [cheatOpen, setCheatOpen] = useState(false);

  const statsSeeded = useRef(false);

  const nextQuestion = (incrementTotal: boolean) => {
    setCurrentKey(randomMajorKey(standardKeyMode));
    setUserCount(0);
    setUserKind('none');
    setShowAnswer(false);
    if (incrementTotal) {
      setTotalQuestions((t) => t + 1);
    }
  };

  useEffect(() => {
    setCurrentKey(randomMajorKey(standardKeyMode));
    setShowAnswer(false);
    if (!statsSeeded.current) {
      statsSeeded.current = true;
      setTotalQuestions((c) => c + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [standardKeyMode]);

  const handleButtonClick = () => {
    if (!showAnswer) {
      if (!currentKey) return;
      setShowAnswer(true);
      setAnswersRevealed((a) => a + 1);
      if (isKeySignatureAnswerCorrect(currentKey, userCount, userKind)) {
        setCorrectCount((c) => c + 1);
      } else {
        setIncorrectCount((c) => c + 1);
      }
    } else {
      nextQuestion(true);
    }
  };

  if (!currentKey) {
    return <div>Loading...</div>;
  }

  const revealedCorrect =
    showAnswer &&
    isKeySignatureAnswerCorrect(currentKey, userCount, userKind);

  return (
    <>
      <div className="question-card key-sig-count-card">
        <div className="question-label">Key:</div>
        <div className="key-sig-count-key-name">{currentKey.root} major</div>

        <div className="question-label key-sig-count-prompt">
          How many sharps or flats are in this key?
        </div>

        <div className="key-sig-count-controls">
          <label className="key-sig-count-field">
            <span className="key-sig-count-field-label">Count</span>
            <select
              className="control-select key-sig-count-select"
              value={userCount}
              disabled={showAnswer}
              onChange={(e) => setUserCount(Number(e.target.value))}
              aria-label="Number of sharps or flats"
            >
              {COUNT_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>

          <fieldset
            className="key-sig-count-kind"
            disabled={showAnswer}
            aria-label="Sharp, flat, or neither"
          >
            <legend className="key-sig-count-field-label">Type</legend>
            <div className="key-sig-count-radio-row">
              <label className="toggle-label key-sig-count-radio">
                <input
                  type="radio"
                  name="sig-kind"
                  checked={userKind === 'sharp'}
                  onChange={() => setUserKind('sharp')}
                />
                <span>Sharps</span>
              </label>
              <label className="toggle-label key-sig-count-radio">
                <input
                  type="radio"
                  name="sig-kind"
                  checked={userKind === 'flat'}
                  onChange={() => setUserKind('flat')}
                />
                <span>Flats</span>
              </label>
              <label className="toggle-label key-sig-count-radio">
                <input
                  type="radio"
                  name="sig-kind"
                  checked={userKind === 'none'}
                  onChange={() => setUserKind('none')}
                />
                <span>Neither (0 accidentals)</span>
              </label>
            </div>
          </fieldset>
        </div>

        <div className="button-group key-sig-count-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleButtonClick}
          >
            {showAnswer ? 'Next Question' : 'Show Answer'}
          </button>
        </div>

        {showAnswer && (
          <div className="answer-section key-sig-count-reveal">
            <div
              className={`key-sig-count-result ${
                revealedCorrect ? 'key-sig-correct' : 'key-sig-incorrect'
              }`}
            >
              {revealedCorrect ? 'Correct.' : 'Not quite.'}
            </div>
            <div className="answer-label">Correct answer:</div>
            <div className="answer-notes">
              {formatMajorKeySignatureAnswer(currentKey)}
            </div>
            <div className="key-sig-count-explanation">
              {getMajorKeyExplanation(currentKey)}
            </div>
          </div>
        )}
      </div>

      <div className="formula-sheet">
        <button
          type="button"
          className="formula-toggle"
          onClick={() => setCheatOpen(!cheatOpen)}
          aria-expanded={cheatOpen}
        >
          {cheatOpen ? '▼' : '▶'} Key signature cheat sheet
        </button>
        {cheatOpen && (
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
              <CircleOfFifths currentKey={currentKey.root} />
              <span className="cheat-hint" style={{ textAlign: 'center', display: 'block', marginTop: '8px' }}>
                Moving clockwise adds sharps; counterclockwise adds flats
              </span>
            </div>
          </div>
        )}
      </div>

      <ScoreTracker
        totalQuestions={totalQuestions}
        answersRevealed={answersRevealed}
        correctCount={correctCount}
        incorrectCount={incorrectCount}
      />
    </>
  );
}
