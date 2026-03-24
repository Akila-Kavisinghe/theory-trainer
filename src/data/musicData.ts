/**
 * Music Theory Data Models
 *
 * This file contains the core data structures for the music theory trainer.
 * It's designed to be easily extensible for future features like:
 * - 7th chords, extended chords, modes
 * - Interval training
 * - Key-based spelling logic
 * - Enharmonic preferences
 */

// =============================================================================
// TYPES
// =============================================================================

/**
 * Represents a musical interval modification (natural, flat, sharp)
 */
export type IntervalModifier = '' | 'b' | '#';

/**
 * Represents a scale degree (1-7) with possible modifications
 */
export interface ScaleDegree {
  degree: number;
  modifier: IntervalModifier;
}

/**
 * Defines a chord quality with its formula
 */
export interface ChordQuality {
  name: string;
  formula: ScaleDegree[];
  // Future extensions could add:
  // symbol?: string; // e.g., "maj", "min", "dim", "aug"
  // category?: 'triad' | 'seventh' | 'extended';
}

/**
 * Represents a musical root note
 */
export interface RootNote {
  name: string;
  // Future extensions could add:
  // enharmonicEquivalent?: string;
  // preferredInKeys?: string[];
}

// =============================================================================
// ROOT NOTES (all 12 chromatic notes)
// =============================================================================

/**
 * All chromatic root notes including both sharp and flat enharmonic spellings.
 * Treats D# and Eb as separate options, A# and Bb as separate options.
 */
export const ROOT_NOTES: RootNote[] = [
  { name: 'C' },
  { name: 'C#' },
  { name: 'Db' },
  { name: 'D' },
  { name: 'D#' },
  { name: 'Eb' },
  { name: 'E' },
  { name: 'F' },
  { name: 'F#' },
  { name: 'Gb' },
  { name: 'G' },
  { name: 'G#' },
  { name: 'Ab' },
  { name: 'A' },
  { name: 'A#' },
  { name: 'Bb' },
  { name: 'B' },
  { name: 'Cb' },
];

// =============================================================================
// CHORD QUALITIES (starting with 4 basic triads)
// =============================================================================

/**
 * Basic triad chord qualities.
 * Easily extensible - just add more chord types here for future features.
 */
export const CHORD_QUALITIES: ChordQuality[] = [
  {
    name: 'major',
    formula: [
      { degree: 1, modifier: '' },
      { degree: 3, modifier: '' },
      { degree: 5, modifier: '' },
    ],
  },
  {
    name: 'minor',
    formula: [
      { degree: 1, modifier: '' },
      { degree: 3, modifier: 'b' },
      { degree: 5, modifier: '' },
    ],
  },
  {
    name: 'diminished',
    formula: [
      { degree: 1, modifier: '' },
      { degree: 3, modifier: 'b' },
      { degree: 5, modifier: 'b' },
    ],
  },
  {
    name: 'augmented',
    formula: [
      { degree: 1, modifier: '' },
      { degree: 3, modifier: '' },
      { degree: 5, modifier: '#' },
    ],
  },
  // Future extensions: add 7th chords, sus chords, etc.
  // {
  //   name: 'dominant 7th',
  //   formula: [
  //     { degree: 1, modifier: '' },
  //     { degree: 3, modifier: '' },
  //     { degree: 5, modifier: '' },
  //     { degree: 7, modifier: 'b' },
  //   ],
  // },
];

// =============================================================================
// CHROMATIC SCALE (for interval calculation)
// =============================================================================

/**
 * Complete chromatic scale with all enharmonic spellings.
 * Used for calculating intervals and deriving chord tones.
 *
 * Future enhancement: improve enharmonic logic based on key context.
 */
export const CHROMATIC_SCALE = [
  'C',
  'C#/Db',
  'D',
  'D#/Eb',
  'E',
  'F',
  'F#/Gb',
  'G',
  'G#/Ab',
  'A',
  'A#/Bb',
  'B',
];

/**
 * Maps scale degrees to semitone offsets from the root.
 * This follows the major scale pattern.
 */
export const SCALE_DEGREE_SEMITONES: { [key: number]: number } = {
  1: 0,  // Root
  2: 2,  // Major 2nd
  3: 4,  // Major 3rd
  4: 5,  // Perfect 4th
  5: 7,  // Perfect 5th
  6: 9,  // Major 6th
  7: 11, // Major 7th
};
