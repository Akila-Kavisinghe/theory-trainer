/**
 * Scale Degree Calculation Utilities
 *
 * Functions for computing scale degrees in major and minor keys.
 *
 * Future enhancements:
 * - Harmonic and melodic minor
 * - Modal scales
 * - Reverse calculation (note to degree)
 */

import {
  getPreferSharpsForPractice,
  pickRandomStartNote,
} from '../data/standardKeys';
import { noteNameToPitchClass, pitchClassToNoteName } from './pitchClassUtils';
import {
  ScaleType,
  ScaleDegreeQuestion,
  SCALE_DEGREES,
} from '../data/scaleDegreeGameData';
import { getRandomRoot } from './rootNoteHelpers';

// =============================================================================
// SCALE DEGREE CALCULATION
// =============================================================================

/**
 * Calculates the note at a given scale degree in a key.
 */
export function calculateScaleDegree(
  rootNote: string,
  scaleType: ScaleType,
  degree: number,
  preferSharps: boolean
): string {
  if (degree < 1 || degree > 7) {
    throw new Error(`Invalid scale degree: ${degree}`);
  }

  if (degree === 1) {
    return rootNote;
  }

  const rootIndex = noteNameToPitchClass(rootNote);
  const semitones = scaleType.intervals[degree - 1]!;
  const resultPc = (rootIndex + semitones + 12) % 12;
  return pitchClassToNoteName(resultPc, preferSharps);
}

// =============================================================================
// QUESTION GENERATION
// =============================================================================

/**
 * Random key root for scale-degree questions.
 */
export function generateRandomNote(standardKeyMode: boolean = true): string {
  return pickRandomStartNote('all', standardKeyMode);
}

export function generateRandomScale(scaleTypes: ScaleType[]): ScaleType {
  if (scaleTypes.length === 0) {
    throw new Error('No scale types provided');
  }
  return scaleTypes[Math.floor(Math.random() * scaleTypes.length)]!;
}

export function generateRandomDegree(): number {
  return SCALE_DEGREES[Math.floor(Math.random() * SCALE_DEGREES.length)]!;
}

/**
 * Generates a new random scale degree game question.
 *
 * @param enabledScales - List of scale types to practice (major, minor)
 * @param standardKeyMode - If true, use standard key spelling preferences
 * @param selectedRoots - Optional array of user-selected starting notes
 */
export function generateScaleDegreeQuestion(
  enabledScales: ScaleType[],
  standardKeyMode: boolean = true,
  selectedRoots?: string[]
): ScaleDegreeQuestion {
  // Use selectedRoots filter if provided, otherwise fall back to default behavior
  const rootNote = selectedRoots
    ? getRandomRoot(selectedRoots, 'all')
    : generateRandomNote(standardKeyMode);

  const scaleType = generateRandomScale(enabledScales);
  const degree = generateRandomDegree();
  const preferSharps = getPreferSharpsForPractice(rootNote, standardKeyMode);
  const answer = calculateScaleDegree(rootNote, scaleType, degree, preferSharps);

  return { rootNote, scaleType, degree, answer };
}
