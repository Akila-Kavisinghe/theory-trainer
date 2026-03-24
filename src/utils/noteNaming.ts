/**
 * Note Naming Utilities
 *
 * Helper functions for generating all possible note names including enharmonic equivalents.
 */

/**
 * All possible note names for the chromatic scale (sharps and flats).
 * Used for rapid-fire note selection buttons.
 */
export const ALL_NOTE_NAMES = [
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
] as const;

/**
 * Map note names to their pitch class (0-11) for comparison.
 */
export function normalizeToPitchClass(noteName: string): number {
  const normalized = noteName.toUpperCase();

  const pitchMap: Record<string, number> = {
    'C': 0,
    'C#': 1, 'DB': 1,
    'D': 2,
    'D#': 3, 'EB': 3,
    'E': 4,
    'F': 5,
    'F#': 6, 'GB': 6,
    'G': 7,
    'G#': 8, 'AB': 8,
    'A': 9,
    'A#': 10, 'BB': 10,
    'B': 11,
  };

  return pitchMap[normalized] ?? 0;
}

/**
 * Check if two note names are enharmonically equivalent.
 */
export function areEnharmonic(note1: string, note2: string): boolean {
  return normalizeToPitchClass(note1) === normalizeToPitchClass(note2);
}
