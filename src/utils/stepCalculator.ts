/**
 * Step Calculation Utilities
 *
 * Functions for computing whole-step / half-step movements across chromatic notes.
 *
 * Future enhancements:
 * - Descending patterns (negative semitones)
 * - Key-aware enharmonic spelling
 * - Interval naming for the total distance
 * - Path visualization showing each intermediate note
 */

import {
  getPreferSharpsForPractice,
  pickRandomStartNote,
} from '../data/standardKeys';
import { noteNameToPitchClass, pitchClassToNoteName } from './pitchClassUtils';
import {
  StepType,
  StepQuestion,
  PatternConfig,
  STEP_SEMITONES,
  STEP_TYPES,
} from '../data/stepGameData';
import { getRandomRoot } from './rootNoteHelpers';

// =============================================================================
// STEP APPLICATION
// =============================================================================

/**
 * Applies a single step (W or H) to a note.
 * Uses one spelling preference for the whole path (from the starting note / mode).
 */
export function applyStep(
  noteName: string,
  step: StepType,
  preferSharps: boolean
): string {
  const startIndex = noteNameToPitchClass(noteName);
  const semitones = STEP_SEMITONES[step];
  const resultPc = (startIndex + semitones + 12) % 12;
  return pitchClassToNoteName(resultPc, preferSharps);
}

/**
 * Applies a pattern of steps to a starting note.
 */
export function applyPattern(
  startNote: string,
  pattern: StepType[],
  preferSharps: boolean
): string {
  let currentNote = startNote;

  for (const step of pattern) {
    currentNote = applyStep(currentNote, step, preferSharps);
  }

  return currentNote;
}

/**
 * Applies a pattern and returns all intermediate notes (for visualization).
 */
export function applyPatternWithSteps(
  startNote: string,
  pattern: StepType[],
  preferSharps: boolean
): string[] {
  const steps: string[] = [startNote];
  let currentNote = startNote;

  for (const step of pattern) {
    currentNote = applyStep(currentNote, step, preferSharps);
    steps.push(currentNote);
  }

  return steps;
}

// =============================================================================
// PATTERN GENERATION
// =============================================================================

function getRandomStepType(): StepType {
  return STEP_TYPES[Math.floor(Math.random() * STEP_TYPES.length)]!;
}

/**
 * Generates a random pattern of steps.
 */
export function generateRandomPattern(config: PatternConfig): StepType[] {
  const length =
    Math.floor(Math.random() * (config.maxLength - config.minLength + 1)) +
    config.minLength;

  const pattern: StepType[] = [];
  for (let i = 0; i < length; i++) {
    pattern.push(getRandomStepType());
  }

  return pattern;
}

/**
 * Random starting note; circle-of-fifths pool when standardKeyMode is on.
 */
export function generateRandomNote(standardKeyMode: boolean = true): string {
  return pickRandomStartNote('all', standardKeyMode);
}

// =============================================================================
// QUESTION GENERATION
// =============================================================================

/**
 * Generates a new random step game question.
 *
 * @param config - Pattern configuration (min/max length)
 * @param standardKeyMode - If true, use standard key spelling preferences
 * @param selectedRoots - Optional array of user-selected starting notes
 */
export function generateStepQuestion(
  config: PatternConfig,
  standardKeyMode: boolean = true,
  selectedRoots?: string[]
): StepQuestion {
  // Use selectedRoots filter if provided, otherwise fall back to default behavior
  const startNote = selectedRoots
    ? getRandomRoot(selectedRoots, 'all')
    : generateRandomNote(standardKeyMode);

  const pattern = generateRandomPattern(config);
  const preferSharps = getPreferSharpsForPractice(startNote, standardKeyMode);
  const answer = applyPattern(startNote, pattern, preferSharps);

  return { startNote, pattern, answer };
}

// =============================================================================
// FORMATTING UTILITIES
// =============================================================================

export function formatPattern(pattern: StepType[]): string {
  return pattern.join('');
}

export function formatPatternSpaced(pattern: StepType[]): string {
  return pattern.join(' ');
}
