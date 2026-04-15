import { useCallback } from 'react';
import { useHistory } from './hooks/useHistory';
import { uid, deepClone, collectDescendants } from './utils/constants';
import TimeTravelControls from './components/TimeTravelControls';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import StatsBar from './components/StatsBar';

/**
 * App — Collaborative Task Manager with Time-Travel State
 *
 * Architecture overview (for the interview walkthrough):
 *
 *  1. State is managed via useHistory(), a custom hook that stores
 *     an array of immutable snapshots.  A cursor index = "present".
 *
 *  2. Every mutation (create / rename / status change / delete) deep-clones
 *     the current snapshot, applies the change, and commits it.
 *
 *  3. Undo/redo simply move the cursor; the slider jumps to any step.
 *
 *  4. Dependency strategy: CASCADE DELETE.
 *     When a task is deleted, all its descendants are removed too.
 *     This guarantees no orphaned children and no corrupt parentId refs.
 *
 *     Alternatives considered:
 *       - Detach (promote to root): simpler UX but lossy on redo
 *       - Mark invalid: preserves data but adds ghost-task complexity
 */
export default function App() {
  const { history, cursor, present, canUndo, canRedo, commit, undo, redo, jumpTo } = useHistory();

  // ── Create ──────────────────────────────────────────────────
  const handleCreate = useCallback((title, parentId) => {
    const next = deepClone(present);
    const id = uid();
    next.tasks[id] = { id, title, status: 'todo', parentId, children: [], createdAt: Date.now() };
    next.order.push(id);
    if (parentId && next.tasks[parentId]) {
      next.tasks[parentId].children.push(id);
    }
    commit(next, { type: 'CREATE', title });
  }, [present, commit]);

  // ── Update status ───────────────────────────────────────────
  const handleUpdateStatus = useCallback((id, status) => {
    const next = deepClone(present);
    next.tasks[id].status = status;
    commit(next, { type: 'UPDATE_STATUS', title: next.tasks[id].title, status });
  }, [present, commit]);

  // ── Rename ──────────────────────────────────────────────────
  const handleUpdateTitle = useCallback((id, newTitle) => {
    const next = deepClone(present);
    next.tasks[id].title = newTitle;
    commit(next, { type: 'UPDATE_TITLE', title: newTitle });
  }, [present, commit]);

  // ── Delete (cascade) ────────────────────────────────────────
  const handleDelete = useCallback((id) => {
    const next = deepClone(present);
    const toRemove = collectDescendants(next.tasks, id);

    // Detach from parent
    const parentId = next.tasks[id]?.parentId;
    if (parentId && next.tasks[parentId]) {
      next.tasks[parentId].children = next.tasks[parentId].children.filter((c) => c !== id);
    }

    const deletedTitle = next.tasks[id]?.title ?? 'task';
    toRemove.forEach((tid) => delete next.tasks[tid]);
    next.order = next.order.filter((tid) => !toRemove.has(tid));

    commit(next, { type: 'DELETE', title: deletedTitle });
  }, [present, commit]);

  // ── Render ──────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '24px 16px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <span style={{ fontSize: 22 }}>⏳</span>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
            TimeTravel Task Manager
          </h1>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>
          Collaborative tasks with undo/redo history &amp; parent-child dependencies
        </p>
      </div>

      <TimeTravelControls
        history={history} cursor={cursor}
        canUndo={canUndo} canRedo={canRedo}
        undo={undo} redo={redo} jumpTo={jumpTo}
      />

      <TaskForm
        tasks={present.tasks} order={present.order}
        onCreateTask={handleCreate}
      />

      <TaskList
        tasks={present.tasks} order={present.order}
        onUpdateStatus={handleUpdateStatus}
        onUpdateTitle={handleUpdateTitle}
        onDelete={handleDelete}
      />

      <StatsBar tasks={present.tasks} />

      {/* Keyboard hint */}
      <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>
        <kbd style={{ padding: '2px 6px', borderRadius: 4, background: 'var(--border)', fontSize: 10 }}>Ctrl+Z</kbd> Undo
        {' · '}
        <kbd style={{ padding: '2px 6px', borderRadius: 4, background: 'var(--border)', fontSize: 10 }}>Ctrl+Shift+Z</kbd> Redo
        {' · '}
        Double-click a task to rename
      </p>
    </div>
  );
}
