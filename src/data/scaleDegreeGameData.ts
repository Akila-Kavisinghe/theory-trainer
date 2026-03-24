/**
 * Scale Degree Game Data Models
 *
 * Data structures for scale degree identification practice mode.
 *
 * Future enhancements:
 * - Harmonic minor, melodic minor
 * - Modes (Dorian, Phrygian, etc.)
 * - Multiple choice mode
 * - Reverse mode (given note, find degree)
 */

// =============================================================================
// TYPES
// =============================================================================

/**
 * Represents a musical scale type
 */
export interface ScaleType {
  name: string;
  intervals: number[]; // Semitones from root for each degree (1-7)
}

/**
 * Represents a scale degree game question
 */
export interface ScaleDegreeQuestion {
  rootNote: string;
  scaleType: ScaleType;
  degree: number; // 1-7
  answer: string;
}

// =============================================================================
// SCALE TYPES
// =============================================================================

/**
 * Major scale intervals (Ionian mode)
 * Pattern: W-W-H-W-W-W-H (2-2-1-2-2-2-1 semitones)
 */
export const MAJOR_SCALE: ScaleType = {
  name: 'Major',
  intervals: [0, 2, 4, 5, 7, 9, 11], // 1, 2, 3, 4, 5, 6, 7
};

/**
 * Natural minor scale intervals (Aeolian mode)
 * Pattern: W-H-W-W-H-W-W (2-1-2-2-1-2-2 semitones)
 */
export const NATURAL_MINOR_SCALE: ScaleType = {
  name: 'Minor',
  intervals: [0, 2, 3, 5, 7, 8, 10], // 1, 2, b3, 4, 5, b6, b7
};

/**
 * Available scale types for practice
 */
export const SCALE_TYPES: ScaleType[] = [MAJOR_SCALE, NATURAL_MINOR_SCALE];

/**
 * Scale degrees (1-7)
 */
export const SCALE_DEGREES = [1, 2, 3, 4, 5, 6, 7];

/**
 * Scale degree names for display
 */
export const SCALE_DEGREE_NAMES: Record<number, string> = {
  1: '1st (Tonic)',
  2: '2nd (Supertonic)',
  3: '3rd (Mediant)',
  4: '4th (Subdominant)',
  5: '5th (Dominant)',
  6: '6th (Submediant)',
  7: '7th (Leading Tone)',
};
