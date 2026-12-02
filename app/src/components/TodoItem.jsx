import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onSaveTitle }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [saving, setSaving] = useState(false)

  function startEditing() {
    setTitle(todo.title)
    setEditing(true)
  }

  function cancelEditing() {
    setTitle(todo.title)
    setEditing(false)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const next = title.trim()

    if (!next) return
    if (next === todo.title) {
      setEditing(false)
      return
    }

    setSaving(true)
    const saved = await onSaveTitle(todo, next)
    setSaving(false)
    if (saved) setEditing(false)
  }

  if (editing) {
    return (
      <li className="px-4 py-3">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && cancelEditing()}
            aria-label="Todo text"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-1.5 focus:border-indigo-500 focus:outline-none"
          />
          <button
            disabled={saving}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            type="button"
            onClick={cancelEditing}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
        className="size-5 accent-indigo-600"
      />
      <button
        onClick={startEditing}
        title="Click to change this todo"
        className={`flex-1 text-left hover:underline ${
          todo.done ? 'text-slate-400 line-through' : 'text-slate-800'
        }`}
      >
        {todo.title}
      </button>
      <button
        onClick={startEditing}
        className="text-sm text-slate-400 hover:text-indigo-600"
        aria-label={`Change ${todo.title}`}
      >
        Change
      </button>
      <button
        onClick={() => onDelete(todo)}
        className="text-sm text-slate-400 hover:text-red-600"
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  )
}
