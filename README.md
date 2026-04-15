# ⏳ TimeTravel Task Manager

A collaborative task manager with **time-travel undo/redo** and **parent-child dependency handling**, built as a technical assessment for AI-first development.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Task CRUD** — Create, rename (double-click), update status, and delete tasks
- **Parent-Child Relationships** — Nest tasks under any existing task; unlimited depth
- **Time-Travel State** — Full undo/redo with a scrubbing slider to jump to any history step
- **Cascade Delete** — Deleting a parent removes all descendants, keeping state consistent
- **Keyboard Shortcuts** — `Ctrl+Z` to undo, `Ctrl+Shift+Z` to redo

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Architecture

### State Model — Immutable Snapshot History

```
history = [ { snapshot₀, action₀ }, { snapshot₁, action₁ }, … ]
cursor  = index into history (points to "present")
```

Every user action (create, rename, status change, delete) deep-clones the current snapshot, applies the mutation, and appends it to `history`. Undo/redo simply moves the `cursor`. The slider allows jumping to any arbitrary step.

This trades memory for **simplicity and correctness**: no inverse-action computation, no partial patches, no conflict resolution. Every snapshot is self-contained and correct by construction.

### Dependency Strategy — Cascade Delete

When a parent task is deleted (or its creation is undone via time-travel), **all descendant tasks are removed** from the snapshot. This guarantees:

- No orphaned tasks with invalid `parentId` references
- No phantom children pointing to non-existent parents
- Deterministic, inspectable state at every history step

**Alternatives considered:**

| Strategy | Pros | Cons |
|----------|------|------|
| **Cascade delete** ✅ | Simple, deterministic, no orphans | Destructive — children are lost |
| Detach (promote to root) | Preserves child data | Lossy on redo; can't restore hierarchy |
| Mark invalid | Preserves everything | UI complexity for "ghost" tasks |

### Project Structure

```
src/
├── App.jsx                    # Root — wires state + components
├── hooks/
│   └── useHistory.js          # Time-travel hook (core logic)
├── components/
│   ├── TimeTravelControls.jsx # Slider, undo/redo, step chips
│   ├── TaskForm.jsx           # New task input + parent selector
│   ├── TaskList.jsx           # Recursive tree renderer
│   ├── TaskItem.jsx           # Individual task row
│   └── StatsBar.jsx           # Status counts
├── utils/
│   └── constants.js           # Helpers, status config, tree utils
└── index.css                  # Design tokens & global styles
```

## AI Usage Transparency

This project was built using AI-assisted development ("vibe coding"). Here's how AI was used:

| Area | AI-generated | Human-refined |
|------|-------------|---------------|
| CRUD operations | ✅ Scaffolded | Reviewed & simplified |
| UI components | ✅ Initial layout | Styled & polished |
| **State model** | ❌ | ✅ Designed from scratch |
| **Cascade strategy** | ❌ | ✅ Designed & edge-case tested |
| **useHistory hook** | ❌ | ✅ Architecture decision |
| README | ✅ Drafted | Reviewed & edited |

## What I'd Improve Next

1. **Real-time collaboration** — CRDT-based sync for multi-user editing
2. **Structural sharing** — Replace deep cloning with immutable data structures (Immer) for memory efficiency
3. **Drag-and-drop** — Re-parent tasks via DnD
4. **Persistence** — Save history to localStorage or a backend
5. **Tests** — Unit tests for `useHistory` and cascade logic

## License

MIT
