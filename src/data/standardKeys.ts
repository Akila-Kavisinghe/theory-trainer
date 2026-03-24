/**
 * Standard musician-friendly keys (12 most common major keys).
 *
 * Sharp side: C, G, D, A, E, B, F# (7 keys)
 * Flat side: F, Bb, Eb, Ab, Db (5 keys)
 * Total: 12 keys (excludes C#, Gb, Cb)
 *
 * When "Standard Key Mode" is on, quizzes only use these roots / key centers
 * and spell chromatic answers with sharps on the sharp side and flats on the flat side.
 *
 * Extend later with: user spelling prefs, modal keys, double accidentals, etc.
 */

import type { RootNote } from './musicData';

/** Sharp-side major key roots (includes C as the neutral center). */
export const SHARP_SIDE_KEY_ROOTS = [
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
] as const;

/** Flat-side major key roots (no duplicate C — C is only on the sharp-side list for pooling). */
export const FLAT_SIDE_KEY_ROOTS = [
  'F',
  'Bb',
  'Eb',
  'Ab',
  'Db',
] as const;

export type StandardKeySpelling = 'sharp' | 'flat';

const FLAT_ROOT_SPELLING = new Set<string>(FLAT_SIDE_KEY_ROOTS);
const SHARP_ROOT_SPELLING = new Set<string>(SHARP_SIDE_KEY_ROOTS);

/** All 12 standard roots as strings (C once). */
export const STANDARD_MUSICIAN_ROOT_NAMES: readonly string[] = [
  ...SHARP_SIDE_KEY_ROOTS,
  ...FLAT_SIDE_KEY_ROOTS,
];

/** RootNote list for chord quiz (and any mode that uses RootNote[]). */
export const ROOT_NOTES_STANDARD: RootNote[] = STANDARD_MUSICIAN_ROOT_NAMES.map(
  (name) => ({ name })
);

/**
 * Spelling preference for a root that appears in the standard circle lists.
 * C is treated as sharp-side for enharmonic pairs (common default).
 */
export function getStandardSpellingPreference(
  rootName: string
): StandardKeySpelling {
  if (FLAT_ROOT_SPELLING.has(rootName)) return 'flat';
  if (SHARP_ROOT_SPELLING.has(rootName)) return 'sharp';
  throw new Error(`Not a standard musician key root: ${rootName}`);
}

/**
 * Whether to prefer sharp spellings for chromatic notes (e.g. C# vs Db).
 */
export function preferSharpsFromStandardRoot(rootName: string): boolean {
  return getStandardSpellingPreference(rootName) === 'sharp';
}

/**
 * Heuristic when Standard Key Mode is off: follow accidentals on the root, else default sharp.
 */
export function preferSharpsHeuristic(rootName: string): boolean {
  if (rootName.includes('#')) return true;
  if (rootName.includes('b')) return false;
  return true;
}

/**
 * Effective spelling preference for practice modes.
 */
export function getPreferSharpsForPractice(
  rootName: string,
  standardKeyMode: boolean
): boolean {
  if (standardKeyMode) {
    if (STANDARD_MUSICIAN_ROOT_NAMES.includes(rootName)) {
      return preferSharpsFromStandardRoot(rootName);
    }
    return preferSharpsHeuristic(rootName);
  }
  return preferSharpsHeuristic(rootName);
}

/** Pool for interval / step / scale-degree starts when Standard Key Mode is on. */
export function getStandardStartNotePool(
  keyFilter: 'all' | 'sharp' | 'flat'
): string[] {
  if (keyFilter === 'sharp') return [...SHARP_SIDE_KEY_ROOTS];
  if (keyFilter === 'flat') return [...FLAT_SIDE_KEY_ROOTS];
  return [...STANDARD_MUSICIAN_ROOT_NAMES];
}

/** Pool when Standard Key Mode is off (matches previous interval game behavior). */
export function getTheoreticalStartNotePool(
  keyFilter: 'all' | 'sharp' | 'flat'
): string[] {
  if (keyFilter === 'sharp') {
    return [
      'C',
      'C#',
      'D',
      'D#',
      'E',
      'F',
      'F#',
      'G',
      'G#',
      'A',
      'A#',
      'B',
    ];
  }
  if (keyFilter === 'flat') {
    return [
      'C',
      'Db',
      'D',
      'Eb',
      'E',
      'F',
      'Gb',
      'G',
      'Ab',
      'A',
      'Bb',
      'B',
    ];
  }
  return [
    'C',
    'C#',
    'Db',
    'D',
    'D#',
    'Eb',
    'E',
    'F',
    'F#',
    'Gb',
    'G',
    'G#',
    'Ab',
    'A',
    'A#',
    'Bb',
    'B',
  ];
}

export function pickRandomStartNote(
  keyFilter: 'all' | 'sharp' | 'flat',
  standardKeyMode: boolean
): string {
  const pool = standardKeyMode
    ? getStandardStartNotePool(keyFilter)
    : getTheoreticalStartNotePool(keyFilter);
  return pool[Math.floor(Math.random() * pool.length)]!;
}

/**
 * Order of sharps as they appear in key signatures.
 */
const ORDER_OF_SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];

/**
 * Order of flats as they appear in key signatures.
 */
const ORDER_OF_FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];

/**
 * Key signature data for the 12 standard major keys.
 */
const KEY_SIGNATURE_MAP: Record<string, { sharps?: string[]; flats?: string[] }> = {
  'C': {},
  'G': { sharps: ['F'] },
  'D': { sharps: ['F', 'C'] },
  'A': { sharps: ['F', 'C', 'G'] },
  'E': { sharps: ['F', 'C', 'G', 'D'] },
  'B': { sharps: ['F', 'C', 'G', 'D', 'A'] },
  'F#': { sharps: ['F', 'C', 'G', 'D', 'A', 'E'] },
  'F': { flats: ['B'] },
  'Bb': { flats: ['B', 'E'] },
  'Eb': { flats: ['B', 'E', 'A'] },
  'Ab': { flats: ['B', 'E', 'A', 'D'] },
  'Db': { flats: ['B', 'E', 'A', 'D', 'G'] },
};

/**
 * Gets the accidentals (sharps or flats) for a given major key.
 * Returns an object with the accidental type and list of affected notes.
 *
 * @param keyName - The major key (e.g., 'D', 'Bb', 'F#')
 * @returns Object with type ('sharp' | 'flat' | 'none') and accidentals array
 */
export function getAccidentalsForKey(keyName: string): {
  type: 'sharp' | 'flat' | 'none';
  accidentals: string[];
  count: number;
} {
  const keyData = KEY_SIGNATURE_MAP[keyName];

  if (!keyData) {
    return { type: 'none', accidentals: [], count: 0 };
  }

  if (keyData.sharps) {
    return {
      type: 'sharp',
      accidentals: keyData.sharps,
      count: keyData.sharps.length,
    };
  }

  if (keyData.flats) {
    return {
      type: 'flat',
      accidentals: keyData.flats,
      count: keyData.flats.length,
    };
  }

  return { type: 'none', accidentals: [], count: 0 };
}
