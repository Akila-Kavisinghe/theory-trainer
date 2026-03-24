/**
 * Interval Game Data Models
 *
 * Data structures for interval identification practice mode.
 *
 * Future enhancements:
 * - Descending intervals
 * - Compound intervals (beyond octave)
 * - Interval ear training
 * - Multiple choice mode
 */

// =============================================================================
// TYPES
// =============================================================================

/**
 * Represents a musical interval
 */
export interface Interval {
  name: string;
  semitones: number;
  category?: 'major' | 'minor' | 'perfect' | 'diminished' | 'augmented';
}

/**
 * Represents an interval game question
 */
export interface IntervalQuestion {
  startNote: string;
  interval: Interval;
  answer: string;
}

// =============================================================================
// INTERVALS
// =============================================================================

/**
 * Common musical intervals with their semitone distances.
 * Organized by practical importance for beginners.
 */
export const INTERVALS: Interval[] = [
  // Perfect intervals
  { name: 'Perfect 4th', semitones: 5, category: 'perfect' },
  { name: 'Perfect 5th', semitones: 7, category: 'perfect' },
  { name: 'Octave', semitones: 12, category: 'perfect' },

  // Major/Minor 3rds (very common in chords)
  { name: 'Major 3rd', semitones: 4, category: 'major' },
  { name: 'Minor 3rd', semitones: 3, category: 'minor' },

  // Major/Minor 2nds
  { name: 'Major 2nd', semitones: 2, category: 'major' },
  { name: 'Minor 2nd', semitones: 1, category: 'minor' },

  // Major/Minor 6ths
  { name: 'Major 6th', semitones: 9, category: 'major' },
  { name: 'Minor 6th', semitones: 8, category: 'minor' },

  // Major/Minor 7ths
  { name: 'Major 7th', semitones: 11, category: 'major' },
  { name: 'Minor 7th', semitones: 10, category: 'minor' },

  // Diminished/Augmented (advanced)
  { name: 'Tritone (Aug 4th/Dim 5th)', semitones: 6, category: 'augmented' },
];

/**
 * Default enabled intervals for beginners
 */
export const DEFAULT_INTERVALS = [
  'Perfect 4th',
  'Perfect 5th',
  'Major 3rd',
  'Minor 3rd',
];
