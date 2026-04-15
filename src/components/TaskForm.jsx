import { useState, useRef } from 'react';

export default function TaskForm({ tasks, order, onCreateTask }) {
  const [title, setTitle] = useState('');
  const [parentId, setParentId] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onCreateTask(trimmed, parentId || null);
    setTitle('');
    setParentId('');
    inputRef.current?.focus();
  };

  return (
    <div className="card" style={{ marginBottom: 20, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
      <input
        ref={inputRef}
        className="input"
        style={{ flex: '1 1 180px' }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        placeholder="New task title…"
      />
      <select
        className="select"
        style={{ minWidth: 140 }}
        value={parentId}
        onChange={(e) => setParentId(e.target.value)}
      >
        <option value="">No parent (root)</option>
        {order.map((id) => (
          <option key={id} value={id}>↳ {tasks[id]?.title}</option>
        ))}
      </select>
      <button className="btn-primary" onClick={handleSubmit}>+ Add Task</button>
    </div>
  );
}
