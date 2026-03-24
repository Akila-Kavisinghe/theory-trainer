/**
 * Step Game Data Models
 *
 * Data structures for the whole-step / half-step practice mode.
 *
 * Future enhancements:
 * - Ascending vs descending patterns
 * - Interval naming
 * - Key-aware enharmonic spelling
 * - Multiple choice options
 */

// =============================================================================
// TYPES
// =============================================================================

/**
 * Represents a step type (whole or half)
 */
export type StepType = 'W' | 'H';

/**
 * Configuration for pattern generation
 */
export interface PatternConfig {
  minLength: number;
  maxLength: number;
}

/**
 * Represents a step game question
 */
export interface StepQuestion {
  startNote: string;
  pattern: StepType[];
  answer: string;
}

// =============================================================================
// CONSTANTS
// =============================================================================

/**
 * Semitone values for each step type
 */
export const STEP_SEMITONES: Record<StepType, number> = {
  W: 2, // Whole step = 2 semitones
  H: 1, // Half step = 1 semitone
};

/**
 * Default pattern configuration
 */
export const DEFAULT_PATTERN_CONFIG: PatternConfig = {
  minLength: 1,
  maxLength: 5,
};

/**
 * Step type options for random generation
 */
export const STEP_TYPES: StepType[] = ['W', 'H'];
