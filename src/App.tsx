/**
 * Main App Component - Music Theory Trainer
 *
 * A multi-mode practice tool for music theory concepts.
 *
 * Modes:
 * 1. Chord Quiz - Practice recalling chord tones
 * 2. Step Game - Practice whole-step / half-step navigation
 * 3. Interval Game - Practice identifying intervals from root notes
 * 4. Scale Degree Game - Practice identifying scale degrees in keys
 * 5. Accidental Drill - Practice identifying accidentals in major keys
 * 6. Key Signature Count - Memorize sharp/flat counts for major keys
 *
 * Future enhancements planned:
 * - 7th chords, extended chords
 * - User input validation
 * - Timed quizzes
 * - Inversion practice
 * - Audio playback
 * - Key-based enharmonic spelling
 */

import { useState } from 'react';
import { ChordQuiz } from './components/ChordQuiz';
import { StepGame } from './components/StepGame';
import { IntervalGame } from './components/IntervalGame';
import { ScaleDegreeGame } from './components/ScaleDegreeGame';
import { AccidentalDrill } from './components/AccidentalDrill';
import { KeySignatureCountDrill } from './components/KeySignatureCountDrill';
import { StandardKeyModeProvider, useStandardKeyMode } from './context/StandardKeyModeContext';
import './App.css';

type GameMode =
  | 'chord'
  | 'step'
  | 'interval'
  | 'scale'
  | 'accidental'
  | 'keysig';

function AppShell() {
  const [mode, setMode] = useState<GameMode>('chord');
  const { standardKeyMode, setStandardKeyMode } = useStandardKeyMode();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Music Theory Trainer</h1>
        <p className="app-description">
          Practice music theory concepts with interactive quizzes.
        </p>

        <div className="standard-key-mode-bar">
          <label className="standard-key-mode-label">
            <input
              type="checkbox"
              checked={standardKeyMode}
              onChange={(e) => setStandardKeyMode(e.target.checked)}
              className="toggle-checkbox"
            />
            <span>Standard Key Mode (musician-preferred keys)</span>
          </label>
          <p className="standard-key-mode-hint">
            {standardKeyMode
              ? 'Circle-of-fifths key names only; sharps in sharp keys, flats in flat keys.'
              : 'All spellings allowed (e.g. G#, D#, A# as roots).'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="mode-switcher mode-switcher-wrap">
          <button
            className={`mode-btn ${mode === 'chord' ? 'active' : ''}`}
            onClick={() => setMode('chord')}
          >
            Chord Quiz
          </button>
          <button
            className={`mode-btn ${mode === 'step' ? 'active' : ''}`}
            onClick={() => setMode('step')}
          >
            Step Game
          </button>
          <button
            className={`mode-btn ${mode === 'interval' ? 'active' : ''}`}
            onClick={() => setMode('interval')}
          >
            Interval Game
          </button>
          <button
            className={`mode-btn ${mode === 'scale' ? 'active' : ''}`}
            onClick={() => setMode('scale')}
          >
            Scale Degree
          </button>
          <button
            className={`mode-btn ${mode === 'accidental' ? 'active' : ''}`}
            onClick={() => setMode('accidental')}
          >
            Accidental Drill
          </button>
          <button
            className={`mode-btn ${mode === 'keysig' ? 'active' : ''}`}
            onClick={() => setMode('keysig')}
          >
            Key Sig. Count
          </button>
        </div>
      </header>

      <main className="app-main">
        {/* Render the appropriate mode */}
        {mode === 'chord' && <ChordQuiz />}
        {mode === 'step' && <StepGame />}
        {mode === 'interval' && <IntervalGame />}
        {mode === 'scale' && <ScaleDegreeGame />}
        {mode === 'accidental' && <AccidentalDrill />}
        {mode === 'keysig' && <KeySignatureCountDrill />}
      </main>

      <footer className="app-footer">
        <p>
          {mode === 'chord' && 'Chord Quiz - Basic Triads'}
          {mode === 'step' && 'Step Game - Chromatic Navigation'}
          {mode === 'interval' && 'Interval Game - Find Intervals'}
          {mode === 'scale' && 'Scale Degree - Major & Minor Keys'}
          {mode === 'accidental' && 'Accidental Drill - Sharps & Flats in Keys'}
          {mode === 'keysig' &&
            'Key Signature Count - Major Key Sharps & Flats'}
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <StandardKeyModeProvider>
      <AppShell />
    </StandardKeyModeProvider>
  );
}
