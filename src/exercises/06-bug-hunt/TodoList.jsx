import { useState } from 'react'

// This component has 4 bugs. Find and fix them without rewriting it from scratch.
export default function TodoList({ initialTodos = [] }) {
  const [todos, setTodos] = useState(initialTodos)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  //const [itemsLeft, setItemsLeft] = useState(initialTodos.filter((t) => !t.done).length)
  let itemsLeft = todos.filter((t) => !t.done).length

  const addTodo = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    //todos.push({ id: Date.now(), text: value, done: false })
    //setTodos(todos)
    setTodos([...todos, { id: Date.now(), text: value, done: false }])
    setText('')
  }

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((t) => {
        if (t.id === id) {
          const updatedTodo = { ...t, done: !t.done }

          return updatedTodo
        }
        return t
      }),
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.done
    if (filter === 'completed') return todo.done === true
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
