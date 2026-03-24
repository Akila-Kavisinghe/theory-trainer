/**
 * Global "Standard Key Mode" (musician-preferred circle-of-fifths keys).
 * Also manages selected starting notes filter for interval-based practice modes.
 * All quiz modes read this so spelling and root pools stay consistent.
 */

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
  type ReactNode,
} from 'react';
import { STANDARD_MUSICIAN_ROOT_NAMES } from '../data/standardKeys';

export interface StandardKeyModeContextValue {
  standardKeyMode: boolean;
  setStandardKeyMode: (value: boolean) => void;
  selectedRoots: string[];
  setSelectedRoots: (roots: string[]) => void;
}

const StandardKeyModeContext = createContext<
  StandardKeyModeContextValue | undefined
>(undefined);

const STORAGE_KEY = 'musicTrainer.selectedRoots';

export function StandardKeyModeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [standardKeyMode, setStandardKeyMode] = useState(true);

  // Load selected roots from localStorage or default to all roots
  const [selectedRoots, setSelectedRootsState] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (error) {
      console.warn('Failed to load selectedRoots from localStorage:', error);
    }
    return [...STANDARD_MUSICIAN_ROOT_NAMES];
  });

  // Persist selected roots to localStorage whenever they change
  const setSelectedRoots = (roots: string[]) => {
    setSelectedRootsState(roots);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(roots));
    } catch (error) {
      console.warn('Failed to save selectedRoots to localStorage:', error);
    }
  };

  const value = useMemo(
    () => ({ standardKeyMode, setStandardKeyMode, selectedRoots, setSelectedRoots }),
    [standardKeyMode, selectedRoots]
  );

  return (
    <StandardKeyModeContext.Provider value={value}>
      {children}
    </StandardKeyModeContext.Provider>
  );
}

export function useStandardKeyMode(): StandardKeyModeContextValue {
  const ctx = useContext(StandardKeyModeContext);
  if (!ctx) {
    throw new Error(
      'useStandardKeyMode must be used within StandardKeyModeProvider'
    );
  }
  return ctx;
}
