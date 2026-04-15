import { STATUSES, STATUS_META } from '../utils/constants';

export default function StatsBar({ tasks }) {
  const all = Object.values(tasks);
  if (all.length === 0) return null;

  return (
    <div style={{ display: 'flex', gap: 16, justifyContent: 'center', fontSize: 12, color: 'var(--muted)', marginBottom: 20 }}>
      {STATUSES.map((s) => (
        <span key={s} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: STATUS_META[s].dot }} />
          {STATUS_META[s].label}: {all.filter((t) => t.status === s).length}
        </span>
      ))}
    </div>
  );
}
