/**
 * FormulaSheet Component
 *
 * Displays a dropdown/collapsible reference showing chord formulas.
 * Helps users learn the interval patterns for each chord type.
 */

import { useState } from 'react';
import { ChordQuality, ScaleDegree } from '../data/musicData';

interface FormulaSheetProps {
  qualities: ChordQuality[];
}

/**
 * Formats a scale degree for display (e.g., "1", "b3", "#5")
 */
function formatScaleDegree(scaleDegree: ScaleDegree): string {
  return `${scaleDegree.modifier}${scaleDegree.degree}`;
}

/**
 * Formats a chord formula for display (e.g., "1 3 5", "1 b3 b5")
 */
function formatFormula(formula: ScaleDegree[]): string {
  return formula.map(formatScaleDegree).join(' ');
}

export function FormulaSheet({ qualities }: FormulaSheetProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="formula-sheet">
      <button
        className="formula-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {isOpen ? '▼' : '▶'} Formula Cheat Sheet
      </button>

      {isOpen && (
        <div className="formula-content">
          {qualities.map((quality) => (
            <div key={quality.name} className="formula-item">
              <span className="formula-name">{quality.name}</span>
              <span className="formula-arrow">→</span>
              <span className="formula-intervals">
                {formatFormula(quality.formula)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
