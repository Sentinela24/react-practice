import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

const { default: TodoList } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/TodoList.jsx')
    : await import('./TodoList.jsx')

const TODOS = [
  { id: 1, text: 'Buy milk', done: true },
  { id: 2, text: 'Walk dog', done: false },
  { id: 3, text: 'Read book', done: false },
]

const setup = () => {
  // Fresh copies, so a buggy version that mutates todos can't affect other tests.
  render(<TodoList initialTodos={TODOS.map((t) => ({ ...t }))} />)
  return { user: userEvent.setup() }
}

test('renders the initial todos with the right checkboxes and counter', () => {
  setup()
  expect(screen.getByRole('checkbox', { name: 'Buy milk' })).toBeChecked()
  expect(screen.getByRole('checkbox', { name: 'Walk dog' })).not.toBeChecked()
  expect(screen.getByText('2 items left')).toBeInTheDocument()
})

test('adding a todo shows it immediately and clears the input', async () => {
  const { user } = setup()
  const input = screen.getByLabelText('New todo')
  await user.type(input, '  Call mum  ')
  await user.click(screen.getByRole('button', { name: 'Add' }))
  expect(screen.getByRole('checkbox', { name: 'Call mum' })).not.toBeChecked()
  expect(input).toHaveValue('')
})

test('adding a todo does not change the array passed in as initialTodos', async () => {
  const user = userEvent.setup()
  const initialTodos = TODOS.map((t) => ({ ...t }))
  render(<TodoList initialTodos={initialTodos} />)
  await user.type(screen.getByLabelText('New todo'), 'Call mum{Enter}')
  expect(initialTodos).toHaveLength(3)
})

test('pressing Enter adds; empty text is ignored', async () => {
  const { user } = setup()
  const input = screen.getByLabelText('New todo')
  await user.type(input, '   {Enter}')
  expect(screen.getAllByRole('checkbox')).toHaveLength(3)
  await user.type(input, 'Cook dinner{Enter}')
  expect(screen.getAllByRole('checkbox')).toHaveLength(4)
})

test('the counter stays correct after toggling, adding and deleting', async () => {
  const { user } = setup()
  await user.click(screen.getByRole('checkbox', { name: 'Walk dog' }))
  expect(screen.getByText('1 item left')).toBeInTheDocument()

  await user.type(screen.getByLabelText('New todo'), 'Cook dinner{Enter}')
  expect(screen.getByText('2 items left')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Delete Read book' }))
  expect(screen.getByText('1 item left')).toBeInTheDocument()
})

test('deleting a todo does not move checkbox state to another todo', async () => {
  const { user } = setup()
  await user.click(screen.getByRole('button', { name: 'Delete Buy milk' }))
  expect(screen.getByRole('checkbox', { name: 'Walk dog' })).not.toBeChecked()
  expect(screen.getByRole('checkbox', { name: 'Read book' })).not.toBeChecked()
})

test('filters show the right todos without changing them', async () => {
  const { user } = setup()
  await user.click(screen.getByRole('button', { name: 'Completed' }))
  expect(screen.getAllByRole('checkbox').map((c) => c.getAttribute('aria-label'))).toEqual([
    'Buy milk',
  ])

  await user.click(screen.getByRole('button', { name: 'Active' }))
  expect(screen.getAllByRole('checkbox').map((c) => c.getAttribute('aria-label'))).toEqual([
    'Walk dog',
    'Read book',
  ])

  await user.click(screen.getByRole('button', { name: 'All' }))
  expect(screen.getByRole('checkbox', { name: 'Walk dog' })).not.toBeChecked()
  expect(screen.getByRole('checkbox', { name: 'Read book' })).not.toBeChecked()
  expect(screen.getByText('2 items left')).toBeInTheDocument()
})

test('toggling still works after filtering', async () => {
  const { user } = setup()
  await user.click(screen.getByRole('button', { name: 'Active' }))
  await user.click(screen.getByRole('checkbox', { name: 'Read book' }))
  expect(screen.queryByRole('checkbox', { name: 'Read book' })).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'All' }))
  expect(screen.getByRole('checkbox', { name: 'Read book' })).toBeChecked()
})
