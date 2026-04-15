import TaskItem from './TaskItem';

export default function TaskList({ tasks, order, onUpdateStatus, onUpdateTitle, onDelete }) {
  const rootIds = order.filter((id) => !tasks[id]?.parentId);

  const renderTree = (id, depth = 0) => {
    const task = tasks[id];
    if (!task) return null;

    return (
      <TaskItem
        key={id}
        task={task}
        depth={depth}
        onUpdateStatus={onUpdateStatus}
        onUpdateTitle={onUpdateTitle}
        onDelete={onDelete}
      >
        {task.children.map((cid) => renderTree(cid, depth + 1))}
      </TaskItem>
    );
  };

  if (rootIds.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: 48, color: 'var(--muted)', fontSize: 14 }}>
        No tasks yet. Create one above to get started.
      </div>
    );
  }

  return <div style={{ marginBottom: 20 }}>{rootIds.map((id) => renderTree(id))}</div>;
}
