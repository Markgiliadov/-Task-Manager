import { describeAction } from '../utils/constants';

export default function TimeTravelControls({ history, cursor, canUndo, canRedo, undo, redo, jumpTo }) {
  return (
    <div className="card" style={{ marginBottom: 20 }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>
          🕰 History — Step {cursor} of {history.length - 1}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="btn-secondary" disabled={!canUndo} onClick={undo}>← Undo</button>
          <button className="btn-secondary" disabled={!canRedo} onClick={redo}>Redo →</button>
        </div>
      </div>

      {/* Slider */}
      <input
        type="range"
        min={0}
        max={history.length - 1}
        value={cursor}
        onChange={(e) => jumpTo(Number(e.target.value))}
      />

      {/* Step chips */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
        {history.map((h, i) => (
          <button
            key={i}
            onClick={() => jumpTo(i)}
            title={describeAction(h.action)}
            style={{
              padding: '3px 10px',
              borderRadius: 6,
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              border: i === cursor ? '2px solid var(--accent)' : '1px solid var(--border)',
              background: i === cursor ? 'var(--accent-soft)' : 'var(--card)',
              color: i === cursor ? 'var(--accent)' : 'var(--muted)',
              fontWeight: i === cursor ? 600 : 400,
              cursor: 'pointer',
              transition: 'all .15s',
            }}
          >
            {i}
          </button>
        ))}
      </div>

      {/* Current action label */}
      <p style={{ marginTop: 8, fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>
        {describeAction(history[cursor].action)}
      </p>
    </div>
  );
}
