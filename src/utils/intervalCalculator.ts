/**
 * Interval Calculation Utilities
 *
 * Functions for computing musical intervals from root notes.
 *
 * Future enhancements:
 * - Descending intervals
 * - Compound intervals (beyond octave)
 * - Interval recognition (given two notes, identify the interval)
 */

import { Interval, IntervalQuestion } from '../data/intervalGameData';
import {
  getPreferSharpsForPractice,
  pickRandomStartNote,
} from '../data/standardKeys';
import { noteNameToPitchClass, pitchClassToNoteName } from './pitchClassUtils';
import { getRandomRoot } from './rootNoteHelpers';

// =============================================================================
// INTERVAL CALCULATION
// =============================================================================

/**
 * Calculates the note at a given interval from a root note.
 */
export function calculateInterval(
  rootNote: string,
  interval: Interval,
  preferSharps: boolean
): string {
  const rootIndex = noteNameToPitchClass(rootNote);
  const resultPc = (rootIndex + interval.semitones + 12) % 12;
  return pitchClassToNoteName(resultPc, preferSharps);
}

// =============================================================================
// QUESTION GENERATION
// =============================================================================

/**
 * Generates a random starting note for the interval game.
 *
 * @param keyFilter - Filter for 'sharp' keys, 'flat' keys, or 'all'
 * @param standardKeyMode - If true, only circle-of-fifths spellings
 */
export function generateRandomNote(
  keyFilter: 'all' | 'sharp' | 'flat' = 'all',
  standardKeyMode: boolean = true
): string {
  return pickRandomStartNote(keyFilter, standardKeyMode);
}

/**
 * Generates a random interval from a list of intervals.
 */
export function generateRandomInterval(intervals: Interval[]): Interval {
  if (intervals.length === 0) {
    throw new Error('No intervals provided');
  }
  return intervals[Math.floor(Math.random() * intervals.length)]!;
}

/**
 * Generates a new random interval game question.
 *
 * @param enabledIntervals - List of intervals to practice
 * @param keyFilter - Filter for 'sharp' keys, 'flat' keys, or 'all'
 * @param standardKeyMode - If true, use standard key spelling preferences
 * @param selectedRoots - Optional array of user-selected starting notes (if provided, uses this instead of default pool)
 */
export function generateIntervalQuestion(
  enabledIntervals: Interval[],
  keyFilter: 'all' | 'sharp' | 'flat' = 'all',
  standardKeyMode: boolean = true,
  selectedRoots?: string[]
): IntervalQuestion {
  // Use selectedRoots filter if provided, otherwise fall back to default behavior
  const startNote = selectedRoots
    ? getRandomRoot(selectedRoots, keyFilter)
    : generateRandomNote(keyFilter, standardKeyMode);

  const interval = generateRandomInterval(enabledIntervals);
  const preferSharps = getPreferSharpsForPractice(startNote, standardKeyMode);
  const answer = calculateInterval(startNote, interval, preferSharps);

  return { startNote, interval, answer };
}
