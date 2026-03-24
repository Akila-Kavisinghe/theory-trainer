/**
 * Chord Calculation Utilities
 *
 * Functions for computing the actual notes in a chord given a root and quality.
 *
 * Future enhancements:
 * - Smarter enharmonic spelling based on key context
 * - Support for inversions
 * - Support for slash chords
 * - Validation and error handling
 */

import {
  ScaleDegree,
  ChordQuality,
  RootNote,
  SCALE_DEGREE_SEMITONES,
} from '../data/musicData';
import { getPreferSharpsForPractice } from '../data/standardKeys';
import { noteNameToPitchClass, pitchClassToNoteName } from './pitchClassUtils';

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Calculates the semitone offset for a scale degree with its modifier.
 *
 * @param scaleDegree - The scale degree (1-7) with optional modifier
 * @returns Semitone offset from the root
 */
function getSemitoneOffset(scaleDegree: ScaleDegree): number {
  const baseSemitones = SCALE_DEGREE_SEMITONES[scaleDegree.degree];

  if (baseSemitones === undefined) {
    throw new Error(`Invalid scale degree: ${scaleDegree.degree}`);
  }

  let offset = baseSemitones;

  if (scaleDegree.modifier === 'b') {
    offset -= 1;
  } else if (scaleDegree.modifier === '#') {
    offset += 1;
  }

  return offset;
}

/**
 * True when this formula step is the unaltered root (scale degree 1, no modifier).
 */
function isRootNatural(scaleDegree: ScaleDegree): boolean {
  return scaleDegree.degree === 1 && scaleDegree.modifier === '';
}

// =============================================================================
// MAIN CHORD CALCULATION FUNCTION
// =============================================================================

/**
 * Computes the notes in a chord given a root note and chord quality.
 * Keeps the root spelling exactly as given (e.g. Cb stays Cb); other chord tones
 * use the same sharp/flat preference for enharmonic pairs.
 */
export function computeChordNotes(
  root: RootNote,
  quality: ChordQuality,
  preferSharps: boolean
): string[] {
  const rootPc = noteNameToPitchClass(root.name);

  return quality.formula.map((scaleDegree) => {
    if (isRootNatural(scaleDegree)) {
      return root.name;
    }
    const semitoneOffset = getSemitoneOffset(scaleDegree);
    const targetPc = (rootPc + semitoneOffset + 12) % 12;
    return pitchClassToNoteName(targetPc, preferSharps);
  });
}

// =============================================================================
// QUIZ GENERATION UTILITIES
// =============================================================================

/**
 * Generates a random root note.
 */
export function getRandomRoot(rootNotes: RootNote[]): RootNote {
  const randomIndex = Math.floor(Math.random() * rootNotes.length);
  return rootNotes[randomIndex]!;
}

/**
 * Generates a random chord quality.
 */
export function getRandomQuality(qualities: ChordQuality[]): ChordQuality {
  const randomIndex = Math.floor(Math.random() * qualities.length);
  return qualities[randomIndex]!;
}

/**
 * Represents a quiz question with root, quality, and answer.
 */
export interface QuizQuestion {
  root: RootNote;
  quality: ChordQuality;
  answer: string[];
}

/**
 * Generates a new random quiz question.
 */
export function generateQuestion(
  rootNotes: RootNote[],
  qualities: ChordQuality[],
  standardKeyMode: boolean
): QuizQuestion {
  const root = getRandomRoot(rootNotes);
  const quality = getRandomQuality(qualities);
  const preferSharps = getPreferSharpsForPractice(root.name, standardKeyMode);
  const answer = computeChordNotes(root, quality, preferSharps);

  return { root, quality, answer };
}
