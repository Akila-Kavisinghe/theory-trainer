/**
 * Root Note Selection Helpers
 *
 * Centralized helper functions for selecting random root notes based on user's
 * selected starting notes filter and key filter (sharp/flat/all).
 *
 * Design decisions:
 * - All interval-based modes use these helpers for consistency
 * - Respects both the starting notes filter AND sharp/flat key filter
 * - Prevents empty pools by providing sensible fallbacks
 * - Extensible for future features (minor keys, modes, etc.)
 */

import { SHARP_SIDE_KEY_ROOTS, FLAT_SIDE_KEY_ROOTS } from '../data/standardKeys';

/**
 * Get a random root note from the selected roots, respecting key filter.
 *
 * @param selectedRoots - Array of user-selected root notes (from context)
 * @param keyFilter - Filter for 'sharp' keys, 'flat' keys, or 'all'
 * @returns A random root note from the filtered pool
 *
 * Example:
 *   getRandomRoot(['C', 'G', 'D'], 'sharp') → 'G' or 'D'
 *   getRandomRoot(['F', 'Bb'], 'all') → 'F' or 'Bb'
 */
export function getRandomRoot(
  selectedRoots: string[],
  keyFilter: 'all' | 'sharp' | 'flat' = 'all'
): string {
  let pool = [...selectedRoots];

  // Apply key filter
  if (keyFilter === 'sharp') {
    pool = pool.filter((root) => SHARP_SIDE_KEY_ROOTS.includes(root as any));
  } else if (keyFilter === 'flat') {
    pool = pool.filter((root) => FLAT_SIDE_KEY_ROOTS.includes(root as any));
  }

  // Fallback: if filter eliminates all roots, use original selected roots
  if (pool.length === 0) {
    pool = [...selectedRoots];
  }

  // Final fallback: if somehow still empty, return 'C'
  if (pool.length === 0) {
    return 'C';
  }

  return pool[Math.floor(Math.random() * pool.length)]!;
}

/**
 * Check if the selected roots pool is empty (error state).
 */
export function hasSelectedRoots(selectedRoots: string[]): boolean {
  return selectedRoots.length > 0;
}

/**
 * Get the effective pool of roots after applying filters.
 * Useful for UI feedback or validation.
 */
export function getFilteredRootPool(
  selectedRoots: string[],
  keyFilter: 'all' | 'sharp' | 'flat' = 'all'
): string[] {
  let pool = [...selectedRoots];

  if (keyFilter === 'sharp') {
    pool = pool.filter((root) => SHARP_SIDE_KEY_ROOTS.includes(root as any));
  } else if (keyFilter === 'flat') {
    pool = pool.filter((root) => FLAT_SIDE_KEY_ROOTS.includes(root as any));
  }

  return pool.length > 0 ? pool : selectedRoots;
}
