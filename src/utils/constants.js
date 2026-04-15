// ── Unique ID generator ──────────────────────────────────────
export const uid = () => Math.random().toString(36).slice(2, 9);

// ── Deep clone (simple & safe for JSON-serializable state) ───
export const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

// ── Status definitions ──────────────────────────────────────
export const STATUSES = ['todo', 'in_progress', 'done'];

export const STATUS_META = {
  todo:        { label: 'To Do',        bg: 'var(--status-todo-bg)', fg: 'var(--status-todo-fg)', dot: 'var(--status-todo-dot)' },
  in_progress: { label: 'In Progress',  bg: 'var(--status-wip-bg)',  fg: 'var(--status-wip-fg)',  dot: 'var(--status-wip-dot)' },
  done:        { label: 'Done',         bg: 'var(--status-done-bg)', fg: 'var(--status-done-fg)', dot: 'var(--status-done-dot)' },
};

// ── Empty application state ──────────────────────────────────
export const INITIAL_STATE = Object.freeze({ tasks: {}, order: [] });

// ── Human-readable action label ──────────────────────────────
export function describeAction(action) {
  if (!action) return 'Initial state';
  switch (action.type) {
    case 'CREATE':        return `Created "${action.title}"`;
    case 'UPDATE_STATUS': return `${action.title} → ${STATUS_META[action.status]?.label ?? action.status}`;
    case 'UPDATE_TITLE':  return `Renamed to "${action.title}"`;
    case 'DELETE':        return `Deleted "${action.title}"`;
    default:              return 'Unknown action';
  }
}

// ── Collect a task and all its descendants ────────────────────
export function collectDescendants(tasks, rootId) {
  const ids = new Set();
  const walk = (id) => {
    ids.add(id);
    (tasks[id]?.children || []).forEach(walk);
  };
  walk(rootId);
  return ids;
}
