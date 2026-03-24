/**
 * StartingNotesFilter Component
 *
 * Reusable UI for selecting which root notes (starting notes) are used in interval-based practice modes.
 * Supports quick presets (Common Keys, Sharp Keys, Flat Keys, Hard Keys) and individual selection.
 *
 * Design decisions:
 * - Uses global context to share selection across all interval-based modes
 * - Persists to localStorage for user convenience
 * - Provides quick presets for common practice scenarios
 * - Visually groups sharp/flat keys for easier selection
 */

import { useStandardKeyMode } from '../context/StandardKeyModeContext';
import {
  SHARP_SIDE_KEY_ROOTS,
  FLAT_SIDE_KEY_ROOTS,
  STANDARD_MUSICIAN_ROOT_NAMES,
} from '../data/standardKeys';

// Quick preset configurations
const PRESETS = {
  common: ['C', 'G', 'D', 'A', 'E'],
  sharp: ['G', 'D', 'A', 'E', 'B', 'F#'],
  flat: ['F', 'Bb', 'Eb', 'Ab', 'Db'],
  hard: ['B', 'F#', 'Db'],
};

export function StartingNotesFilter() {
  const { selectedRoots, setSelectedRoots } = useStandardKeyMode();

  const handleToggle = (root: string) => {
    if (selectedRoots.includes(root)) {
      // Don't allow deselecting if it's the last one
      if (selectedRoots.length === 1) return;
      setSelectedRoots(selectedRoots.filter((r) => r !== root));
    } else {
      setSelectedRoots([...selectedRoots, root]);
    }
  };

  const handleSelectAll = () => {
    setSelectedRoots([...STANDARD_MUSICIAN_ROOT_NAMES]);
  };

  const handleClearAll = () => {
    // Keep at least one note selected (pick C as default)
    setSelectedRoots(['C']);
  };

  const handlePreset = (presetName: keyof typeof PRESETS) => {
    setSelectedRoots(PRESETS[presetName]);
  };

  const sharpRoots = [...SHARP_SIDE_KEY_ROOTS].filter((r) => r !== 'C');
  const flatRoots = [...FLAT_SIDE_KEY_ROOTS];

  return (
    <div className="starting-notes-filter">
      <div className="starting-notes-header">
        <span className="filter-label">Starting Notes:</span>
        <div className="starting-notes-actions">
          <button
            className="btn-small btn-outline"
            onClick={handleSelectAll}
            type="button"
          >
            Select All
          </button>
          <button
            className="btn-small btn-outline"
            onClick={handleClearAll}
            type="button"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Quick Presets */}
      <div className="starting-notes-presets">
        <span className="preset-label">Quick Presets:</span>
        <div className="preset-buttons">
          <button
            className="btn-small btn-preset"
            onClick={() => handlePreset('common')}
            type="button"
          >
            Common Keys
          </button>
          <button
            className="btn-small btn-preset"
            onClick={() => handlePreset('sharp')}
            type="button"
          >
            Sharp Keys
          </button>
          <button
            className="btn-small btn-preset"
            onClick={() => handlePreset('flat')}
            type="button"
          >
            Flat Keys
          </button>
          <button
            className="btn-small btn-preset"
            onClick={() => handlePreset('hard')}
            type="button"
          >
            Hard Keys
          </button>
        </div>
      </div>

      {/* Note Selection Grid */}
      <div className="starting-notes-grid">
        {/* C (neutral) */}
        <div className="note-group">
          <div className="note-group-label">Neutral</div>
          <label className="note-checkbox-label">
            <input
              type="checkbox"
              checked={selectedRoots.includes('C')}
              onChange={() => handleToggle('C')}
              className="note-checkbox"
            />
            <span className="note-name">C</span>
          </label>
        </div>

        {/* Sharp Side */}
        <div className="note-group">
          <div className="note-group-label">Sharp Side</div>
          <div className="note-group-items">
            {sharpRoots.map((root) => (
              <label key={root} className="note-checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedRoots.includes(root)}
                  onChange={() => handleToggle(root)}
                  className="note-checkbox"
                />
                <span className="note-name">{root}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Flat Side */}
        <div className="note-group">
          <div className="note-group-label">Flat Side</div>
          <div className="note-group-items">
            {flatRoots.map((root) => (
              <label key={root} className="note-checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedRoots.includes(root)}
                  onChange={() => handleToggle(root)}
                  className="note-checkbox"
                />
                <span className="note-name">{root}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Selection summary */}
      <div className="starting-notes-summary">
        <span className="summary-text">
          {selectedRoots.length === STANDARD_MUSICIAN_ROOT_NAMES.length
            ? 'All notes selected'
            : `${selectedRoots.length} of ${STANDARD_MUSICIAN_ROOT_NAMES.length} notes selected`}
        </span>
      </div>
    </div>
  );
}
