import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'todo-items-v1'
const THEME_KEY = 'todo-theme-v1'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })
  const [task, setTask] = useState('')
  const [filter, setFilter] = useState('all')
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.done)
    if (filter === 'completed') return todos.filter((todo) => todo.done)
    return todos
  }, [filter, todos])

  const remainingCount = todos.filter((todo) => !todo.done).length

  function addTodo(event) {
    event.preventDefault()
    const title = task.trim()
    if (!title) return

    setTodos((current) => [
      { id: crypto.randomUUID(), title, done: false, createdAt: Date.now() },
      ...current,
    ])
    setTask('')
  }

  function toggleTodo(id) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  function removeTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
    setTodos((current) => current.filter((todo) => !todo.done))
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 py-8 sm:px-6 sm:py-10">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              My Tasks
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Stay focused with a clean todo list
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </header>

        <form
          onSubmit={addTodo}
          className="mb-5 flex gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <input
            type="text"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Add a new task..."
            className="w-full rounded-xl border border-transparent bg-transparent px-3 py-2 outline-none placeholder:text-slate-400 focus:border-indigo-500 dark:placeholder:text-slate-500"
          />
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Add
          </button>
        </form>

        <section className="mb-4 flex flex-wrap items-center gap-2">
          {['all', 'active', 'completed'].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-full px-3 py-1.5 text-sm capitalize transition ${
                filter === value
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {value}
            </button>
          ))}
        </section>

        <section className="flex-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          {filteredTodos.length === 0 ? (
            <div className="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
              No tasks here yet. Add one above.
            </div>
          ) : (
            <ul className="space-y-1">
              {filteredTodos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span
                    className={`flex-1 text-sm sm:text-base ${
                      todo.done
                        ? 'text-slate-400 line-through dark:text-slate-500'
                        : ''
                    }`}
                  >
                    {todo.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeTodo(todo.id)}
                    className="rounded-lg px-2 py-1 text-xs font-medium text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/40"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="mt-4 flex items-center justify-between px-1 text-sm text-slate-500 dark:text-slate-400">
          <span>{remainingCount} remaining</span>
          <button
            type="button"
            onClick={clearCompleted}
            className="rounded-lg px-2 py-1 transition hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            Clear completed
          </button>
        </footer>
      </div>
    </main>
  )
}

export default App
