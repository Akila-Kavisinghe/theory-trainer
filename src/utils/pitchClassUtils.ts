/**
 * Pitch-class ↔ note name helpers (single-accidental spellings).
 * Central place to extend for double sharps/flats and key-aware letter names.
 */

const NOTE_TO_PC: Record<string, number> = {
  Cb: 11,
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  'E#': 5,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
  'B#': 0,
};

const SHARP_SPELLING: readonly string[] = [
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

const FLAT_SPELLING: readonly string[] = [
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

export function noteNameToPitchClass(noteName: string): number {
  const pc = NOTE_TO_PC[noteName];
  if (pc === undefined) {
    throw new Error(`Unknown note name: ${noteName}`);
  }
  return pc;
}

export function pitchClassToNoteName(
  pitchClass: number,
  preferSharps: boolean
): string {
  const pc = ((pitchClass % 12) + 12) % 12;
  return preferSharps ? SHARP_SPELLING[pc]! : FLAT_SPELLING[pc]!;
}
