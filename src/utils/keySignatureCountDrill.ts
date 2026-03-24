/**
 * Key Signature Count Drill — major key sharp/flat counts and circle-of-fifths explanations.
 *
 * Extend later with: minor keys, reverse drill (count → key), relative keys, timed mode.
 */

import type { KeySignature } from '../data/accidentalDrillData';
import {
  MAJOR_KEY_SIGNATURES,
  STANDARD_12_MAJOR_KEYS,
  CIRCLE_OF_FIFTHS_SHARP_SIDE,
  CIRCLE_OF_FIFTHS_FLAT_SIDE,
} from '../data/accidentalDrillData';

/** Whether the key uses sharps, flats, or neither (C major). */
export type MajorSignatureAccidentalKind = 'sharp' | 'flat' | 'none';

/**
 * Number of sharps or flats in the key signature (0 for C major).
 */
export function getMajorKeySignatureCount(key: KeySignature): number {
  if (key.sharps.length > 0) return key.sharps.length;
  if (key.flats.length > 0) return key.flats.length;
  return 0;
}

/**
 * Sharp keys use sharps array; flat keys use flats; C major is neither.
 */
export function getMajorKeySignatureType(
  key: KeySignature
): MajorSignatureAccidentalKind {
  if (key.sharps.length > 0) return 'sharp';
  if (key.flats.length > 0) return 'flat';
  return 'none';
}

/**
 * Human-readable correct answer line, e.g. "2 sharps", "0 accidentals".
 */
export function formatMajorKeySignatureAnswer(key: KeySignature): string {
  const n = getMajorKeySignatureCount(key);
  const t = getMajorKeySignatureType(key);
  if (t === 'none') {
    return n === 0 ? '0 accidentals (neither sharps nor flats)' : `${n} accidentals`;
  }
  if (t === 'sharp') {
    return `${n} sharp${n === 1 ? '' : 's'}`;
  }
  return `${n} flat${n === 1 ? '' : 's'}`;
}

/**
 * Circle-of-fifths explanation for memorization.
 */
export function getMajorKeyExplanation(key: KeySignature): string {
  const root = key.root;
  const count = getMajorKeySignatureCount(key);
  const type = getMajorKeySignatureType(key);

  if (type === 'none') {
    return `${root} major is at the top of the circle of fifths and has no sharps or flats.`;
  }

  const sharpIdx = CIRCLE_OF_FIFTHS_SHARP_SIDE.indexOf(
    root as (typeof CIRCLE_OF_FIFTHS_SHARP_SIDE)[number]
  );
  const flatIdx = CIRCLE_OF_FIFTHS_FLAT_SIDE.indexOf(
    root as (typeof CIRCLE_OF_FIFTHS_FLAT_SIDE)[number]
  );

  if (type === 'sharp' && sharpIdx >= 0 && sharpIdx > 0) {
    const stepWord = count === 1 ? 'step' : 'steps';
    return `${root} major is ${count} ${stepWord} clockwise from C on the circle of fifths, so it has ${count} sharp${count === 1 ? '' : 's'}.`;
  }

  if (type === 'flat' && flatIdx >= 0 && flatIdx > 0) {
    const stepWord = count === 1 ? 'step' : 'steps';
    return `${root} major is ${count} ${stepWord} counterclockwise from C on the circle of fifths, so it has ${count} flat${count === 1 ? '' : 's'}.`;
  }

  return `${root} major has ${formatMajorKeySignatureAnswer(key)}.`;
}

/**
 * Look up a major key by root name (must exist in MAJOR_KEY_SIGNATURES).
 */
export function getMajorKeyByRoot(root: string): KeySignature | undefined {
  return MAJOR_KEY_SIGNATURES.find((k) => k.root === root);
}

/**
 * Whether the user's count and accidental kind match the key.
 */
export function isKeySignatureAnswerCorrect(
  key: KeySignature,
  userCount: number,
  userKind: MajorSignatureAccidentalKind
): boolean {
  const count = getMajorKeySignatureCount(key);
  const kind = getMajorKeySignatureType(key);
  return count === userCount && kind === userKind;
}

/**
 * Random major key.
 * @param standardKeyMode - If true, use 12 standard keys (excludes C#, Gb, Cb); if false, use all 15
 */
export function randomMajorKey(standardKeyMode: boolean = true): KeySignature {
  const keys = standardKeyMode ? STANDARD_12_MAJOR_KEYS : MAJOR_KEY_SIGNATURES;
  const i = Math.floor(Math.random() * keys.length);
  return keys[i]!;
}
