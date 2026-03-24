/**
 * Accidental Drill Data Models
 *
 * Data structures for identifying accidentals in major keys.
 *
 * Future enhancements:
 * - Minor keys
 * - Harmonic/melodic minor variations
 * - Modal key signatures
 * - Reverse drill (identify the key from accidentals)
 */

// =============================================================================
// TYPES
// =============================================================================

/**
 * Represents an accidental type
 */
export type AccidentalType = 'natural' | 'sharp' | 'flat';

/**
 * Represents a major key signature
 */
export interface KeySignature {
  root: string;
  sharps: string[]; // Note letters that are sharped (e.g., ['F', 'C'])
  flats: string[]; // Note letters that are flatted (e.g., ['B', 'E'])
}

/**
 * Represents an accidental drill question
 */
export interface AccidentalQuestion {
  key: KeySignature;
  noteLetter: string; // The note letter being asked about (C, D, E, F, G, A, or B)
  correctAccidental: AccidentalType;
  correctNoteName: string; // e.g., "F#", "Bb", "C"
}

// =============================================================================
// CONSTANTS
// =============================================================================

/**
 * The 7 note letters in Western music
 */
export const NOTE_LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

/**
 * Order of sharps (as they appear in key signatures)
 */
export const ORDER_OF_SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];

/**
 * Order of flats (as they appear in key signatures)
 */
export const ORDER_OF_FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];

// =============================================================================
// KEY SIGNATURES
// =============================================================================

/**
 * All major key signatures with their sharps and flats.
 * Covers all 15 major keys (including enharmonic equivalents).
 */
export const MAJOR_KEY_SIGNATURES: KeySignature[] = [
  // Keys with sharps
  { root: 'C', sharps: [], flats: [] },
  { root: 'G', sharps: ['F'], flats: [] },
  { root: 'D', sharps: ['F', 'C'], flats: [] },
  { root: 'A', sharps: ['F', 'C', 'G'], flats: [] },
  { root: 'E', sharps: ['F', 'C', 'G', 'D'], flats: [] },
  { root: 'B', sharps: ['F', 'C', 'G', 'D', 'A'], flats: [] },
  { root: 'F#', sharps: ['F', 'C', 'G', 'D', 'A', 'E'], flats: [] },
  { root: 'C#', sharps: ['F', 'C', 'G', 'D', 'A', 'E', 'B'], flats: [] },

  // Keys with flats
  { root: 'F', sharps: [], flats: ['B'] },
  { root: 'Bb', sharps: [], flats: ['B', 'E'] },
  { root: 'Eb', sharps: [], flats: ['B', 'E', 'A'] },
  { root: 'Ab', sharps: [], flats: ['B', 'E', 'A', 'D'] },
  { root: 'Db', sharps: [], flats: ['B', 'E', 'A', 'D', 'G'] },
  { root: 'Gb', sharps: [], flats: ['B', 'E', 'A', 'D', 'G', 'C'] },
  { root: 'Cb', sharps: [], flats: ['B', 'E', 'A', 'D', 'G', 'C', 'F'] },
];

/**
 * Standard 12 musician-friendly major keys (excludes C#, Gb, Cb)
 */
export const STANDARD_12_MAJOR_KEYS = MAJOR_KEY_SIGNATURES.filter(
  (key) => !['C#', 'Gb', 'Cb'].includes(key.root)
);

/**
 * Common major keys for beginners (excluding theoretical keys like C#, F#, Cb, Gb)
 */
export const COMMON_MAJOR_KEYS = MAJOR_KEY_SIGNATURES.filter(
  (key) => !['C#', 'F#', 'Cb', 'Gb'].includes(key.root)
);

/**
 * Circle of Fifths progression (clockwise = sharps, counterclockwise = flats)
 * Full 15-key version including theoretical keys (C#, Gb, Cb)
 */
export const CIRCLE_OF_FIFTHS_SHARP_SIDE_FULL = [
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
  'C#',
];

export const CIRCLE_OF_FIFTHS_FLAT_SIDE_FULL = [
  'C',
  'F',
  'Bb',
  'Eb',
  'Ab',
  'Db',
  'Gb',
  'Cb',
];

/**
 * Circle of Fifths - Standard 12 keys (musician-friendly, excludes C#, Gb, Cb)
 */
export const CIRCLE_OF_FIFTHS_SHARP_SIDE = [
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
];

export const CIRCLE_OF_FIFTHS_FLAT_SIDE = [
  'C',
  'F',
  'Bb',
  'Eb',
  'Ab',
  'Db',
];
