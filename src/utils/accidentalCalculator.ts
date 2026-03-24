/**
 * Accidental Calculation Utilities
 *
 * Functions for determining accidentals in major keys.
 *
 * Future enhancements:
 * - Minor key support
 * - Modal key signatures
 * - Reverse lookup (find key from accidentals)
 */

import {
  KeySignature,
  AccidentalType,
  AccidentalQuestion,
  NOTE_LETTERS,
  MAJOR_KEY_SIGNATURES,
  STANDARD_12_MAJOR_KEYS,
  COMMON_MAJOR_KEYS,
} from '../data/accidentalDrillData';

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Gets the sharps for a given major key.
 *
 * @param root - The root note of the major key
 * @returns Array of note letters that are sharped in this key
 */
export function getSharpsForKey(root: string): string[] {
  const key = MAJOR_KEY_SIGNATURES.find((k) => k.root === root);
  return key ? key.sharps : [];
}

/**
 * Gets the flats for a given major key.
 *
 * @param root - The root note of the major key
 * @returns Array of note letters that are flatted in this key
 */
export function getFlatsForKey(root: string): string[] {
  const key = MAJOR_KEY_SIGNATURES.find((k) => k.root === root);
  return key ? key.flats : [];
}

/**
 * Determines what accidental a note letter has in a specific major key.
 *
 * @param root - The root note of the major key
 * @param noteLetter - The note letter to check (C, D, E, F, G, A, or B)
 * @returns Object with accidental type and full note name
 *
 * Example: getAccidentalForNoteInKey('B', 'F') returns { accidental: 'sharp', noteName: 'F#' }
 */
export function getAccidentalForNoteInKey(
  root: string,
  noteLetter: string
): { accidental: AccidentalType; noteName: string } {
  const key = MAJOR_KEY_SIGNATURES.find((k) => k.root === root);

  if (!key) {
    throw new Error(`Invalid key: ${root}`);
  }

  // Check if this note letter is sharped in the key
  if (key.sharps.includes(noteLetter)) {
    return { accidental: 'sharp', noteName: `${noteLetter}#` };
  }

  // Check if this note letter is flatted in the key
  if (key.flats.includes(noteLetter)) {
    return { accidental: 'flat', noteName: `${noteLetter}b` };
  }

  // Otherwise, it's natural
  return { accidental: 'natural', noteName: noteLetter };
}

/**
 * Generates an explanation for why a note has a certain accidental in a key.
 *
 * @param key - The key signature
 * @param noteLetter - The note letter being explained
 * @param accidental - The accidental type
 * @returns Human-readable explanation string
 */
export function generateExplanation(
  key: KeySignature,
  noteLetter: string,
  accidental: AccidentalType
): string {
  if (key.sharps.length > 0) {
    const sharpList = key.sharps.map((n) => `${n}#`).join(', ');
    if (accidental === 'sharp') {
      return `${key.root} major contains ${sharpList} (${key.sharps.length} sharp${key.sharps.length > 1 ? 's' : ''})`;
    } else {
      return `${key.root} major contains ${sharpList}. ${noteLetter} is natural in this key.`;
    }
  } else if (key.flats.length > 0) {
    const flatList = key.flats.map((n) => `${n}b`).join(', ');
    if (accidental === 'flat') {
      return `${key.root} major contains ${flatList} (${key.flats.length} flat${key.flats.length > 1 ? 's' : ''})`;
    } else {
      return `${key.root} major contains ${flatList}. ${noteLetter} is natural in this key.`;
    }
  } else {
    // C major
    return `${key.root} major has no sharps or flats. All notes are natural.`;
  }
}

// =============================================================================
// QUESTION GENERATION
// =============================================================================

/**
 * Generates a random note letter (C, D, E, F, G, A, or B).
 */
function generateRandomNoteLetter(): string {
  return NOTE_LETTERS[Math.floor(Math.random() * NOTE_LETTERS.length)];
}

/**
 * Generates a random major key signature.
 *
 * @param standardKeyMode - If true, use 12 standard musician-friendly keys (excludes C#, Gb, Cb)
 * @param useCommonKeysOnly - When standardKeyMode is false, narrow to beginner-friendly keys
 * @param keyFilter - Filter for 'sharp' keys, 'flat' keys, or 'all'
 */
function generateRandomKey(
  standardKeyMode: boolean,
  useCommonKeysOnly: boolean,
  keyFilter: 'all' | 'sharp' | 'flat' = 'all'
): KeySignature {
  let keys: KeySignature[];
  if (standardKeyMode) {
    keys = [...STANDARD_12_MAJOR_KEYS];
  } else {
    keys = useCommonKeysOnly ? [...COMMON_MAJOR_KEYS] : [...MAJOR_KEY_SIGNATURES];
  }

  if (keyFilter === 'sharp') {
    keys = keys.filter((k) => k.sharps.length > 0 || k.root === 'C');
  } else if (keyFilter === 'flat') {
    keys = keys.filter((k) => k.flats.length > 0 || k.root === 'C');
  }

  if (keys.length === 0) {
    keys = [MAJOR_KEY_SIGNATURES[0]!];
  }

  return keys[Math.floor(Math.random() * keys.length)]!;
}

/**
 * Generates a new random accidental drill question.
 *
 * @param standardKeyMode - If true, only musician-preferred major keys (full circle of fifths)
 * @param useCommonKeysOnly - When standardKeyMode is false, optionally limit to common keys
 * @param keyFilter - Filter for 'sharp' keys, 'flat' keys, or 'all'
 */
export function generateAccidentalQuestion(
  standardKeyMode: boolean = true,
  useCommonKeysOnly: boolean = true,
  keyFilter: 'all' | 'sharp' | 'flat' = 'all'
): AccidentalQuestion {
  const key = generateRandomKey(standardKeyMode, useCommonKeysOnly, keyFilter);
  const noteLetter = generateRandomNoteLetter();
  const { accidental, noteName } = getAccidentalForNoteInKey(
    key.root,
    noteLetter
  );

  return {
    key,
    noteLetter,
    correctAccidental: accidental,
    correctNoteName: noteName,
  };
}
