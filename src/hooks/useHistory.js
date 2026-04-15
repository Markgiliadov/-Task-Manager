import { useState, useCallback, useEffect } from 'react';
import { deepClone, INITIAL_STATE } from '../utils/constants';

/**
 * useHistory — Immutable-snapshot time-travel hook
 *
 * State model:
 *   history  = [ { snapshot, action }, … ]   (array of full state clones)
 *   cursor   = index into history             (points to "present")
 *
 * Undo  → cursor - 1
 * Redo  → cursor + 1
 * Commit → append new snapshot after cursor, discard future (branch)
 *
 * This approach trades memory for simplicity: no inverse-action
 * computation, no partial patches, no conflict resolution.
 * Every snapshot is self-contained and correct by construction.
 */
export function useHistory() {
  const [history, setHistory] = useState([
    { snapshot: deepClone(INITIAL_STATE), action: null },
  ]);
  const [cursor, setCursor] = useState(0);

  const present  = history[cursor].snapshot;
  const canUndo  = cursor > 0;
  const canRedo  = cursor < history.length - 1;

  /** Append a new snapshot, discarding any redo future. */
  const commit = useCallback(
    (nextSnapshot, action) => {
      setHistory((h) => [...h.slice(0, cursor + 1), { snapshot: nextSnapshot, action }]);
      setCursor((c) => c + 1);
    },
    [cursor],
  );

  const undo = useCallback(() => canUndo && setCursor((c) => c - 1), [canUndo]);
  const redo = useCallback(() => canRedo && setCursor((c) => c + 1), [canRedo]);
  const jumpTo = useCallback((i) => setCursor(i), []);

  // ── Keyboard shortcuts: Ctrl+Z / Ctrl+Shift+Z ──────────────
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        e.shiftKey ? redo() : undo();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, redo]);

  return { history, cursor, present, canUndo, canRedo, commit, undo, redo, jumpTo };
}
