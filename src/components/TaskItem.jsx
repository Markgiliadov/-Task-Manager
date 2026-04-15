import { useState } from 'react';
import { STATUSES, STATUS_META } from '../utils/constants';

export default function TaskItem({ task, depth, onUpdateStatus, onUpdateTitle, onDelete, children }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const sc = STATUS_META[task.status];

  const startEdit = () => { setEditing(true); setDraft(task.title); };
  const commitEdit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) onUpdateTitle(task.id, trimmed);
    setEditing(false);
  };

  return (
    <div style={{ marginLeft: depth * 28 }}>
      <div
        style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 14px', marginBottom: 6,
          borderRadius: 'var(--radius)', background: 'var(--card)',
          border: '1px solid var(--border)', transition: 'box-shadow .15s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,.06)')}
        onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
      >
        {depth > 0 && <span style={{ color: 'var(--muted)', fontSize: 13, marginRight: -4 }}>↳</span>}

        {/* Status dot */}
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: sc.dot, flexShrink: 0 }} />

        {/* Title (double-click to edit) */}
        {editing ? (
          <input
            className="input"
            style={{ flex: 1, padding: '4px 8px', fontSize: 14 }}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && commitEdit()}
            onBlur={commitEdit}
            autoFocus
          />
        ) : (
          <span
            onDoubleClick={startEdit}
            title="Double-click to rename"
            style={{
              flex: 1, fontSize: 14, cursor: 'pointer',
              textDecoration: task.status === 'done' ? 'line-through' : 'none',
              opacity: task.status === 'done' ? 0.6 : 1,
            }}
          >
            {task.title}
          </span>
        )}

        {/* Status selector */}
        <select
          value={task.status}
          onChange={(e) => onUpdateStatus(task.id, e.target.value)}
          style={{
            padding: '3px 8px', borderRadius: 6, border: 'none',
            fontSize: 12, fontWeight: 600,
            background: sc.bg, color: sc.fg, cursor: 'pointer', outline: 'none',
          }}
        >
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_META[s].label}</option>)}
        </select>

        {/* Delete button */}
        <button
          onClick={() => onDelete(task.id)}
          title="Delete (cascades to children)"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--muted)', fontSize: 16, padding: '2px 6px',
            borderRadius: 6, transition: 'all .15s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#EF4444'; e.currentTarget.style.background = '#FEE2E2'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.background = 'none'; }}
        >
          ✕
        </button>
      </div>

      {/* Render child tasks recursively */}
      {children}
    </div>
  );
}
