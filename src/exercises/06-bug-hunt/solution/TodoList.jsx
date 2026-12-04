import { useState } from 'react'

// Fixed version. Each fix is marked with BUG 1-4.
export default function TodoList({ initialTodos = [] }) {
  const [todos, setTodos] = useState(initialTodos)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  // BUG 2 (duplicated state): itemsLeft was its own state and only updated on
  // toggle, so add/delete left it wrong. Derive it from todos instead.
  const itemsLeft = todos.filter((t) => !t.done).length

  const addTodo = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    // BUG 1 (mutation): todos.push() changed the existing array, which on the
    // first add is the parent's initialTodos. setTodos(sameArray) is ignored
    // because React sees the same reference; the new todo only showed up
    // because setText('') happened to trigger a re-render.
    setTodos((prev) => [...prev, { id: Date.now(), text: value, done: false }])
    setText('')
  }

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.done
    // BUG 4 (assignment instead of comparison): `todo.done = true` set every
    // todo to done, mutating state during render. Just return the value.
    if (filter === 'completed') return todo.done
    return true
  })

  return (
    <div>
      <form onSubmit={addTodo}>
        <label htmlFor="new-todo">New todo</label>
        <input id="new-todo" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      <ul>
        {visibleTodos.map((todo) => (
          // BUG 3 (index keys + uncontrolled checkbox): with key={index}, deleting
          // or filtering made React reuse the DOM checkbox of a different todo, and
          // defaultChecked only applies on first mount, so the tick "jumped".
          // Use a stable key AND a controlled `checked` prop.
          <li key={todo.id}>
            <input
              type="checkbox"
              aria-label={todo.text}
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
            />
            {todo.text}
            <button aria-label={`Delete ${todo.text}`} onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p>
        {itemsLeft} {itemsLeft === 1 ? 'item' : 'items'} left
      </p>

      <div>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('active')}>Active</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
      </div>
    </div>
  )
}
