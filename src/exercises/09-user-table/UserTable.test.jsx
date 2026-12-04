import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

const { default: UserTable } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/UserTable.jsx')
    : await import('./UserTable.jsx')

const raw = [
  ['Lucas Pereira', 'lucas@corp.pt', 'Viewer'],
  ['Ana Silva', 'ana@corp.pt', 'Admin'],
  ['Joana Ferreira', 'joana@corp.pt', 'Editor'],
  ['Bruno Costa', 'bruno@corp.pt', 'Viewer'],
  ['Hugo Martins', 'hugo@corp.pt', 'Editor'],
  ['Carla Sousa', 'carla@corp.pt', 'Viewer'],
  ['Inês Rocha', 'ines@corp.pt', 'Admin'],
  ['Diogo Santos', 'diogo@mail.com', 'Viewer'],
  ['Kevin Lopes', 'kevin@corp.pt', 'Viewer'],
  ['Eva Gomes', 'eva@corp.pt', 'Editor'],
  ['Gonçalo Dias', 'goncalo@corp.pt', 'Viewer'],
  ['Filipa Nunes', 'filipa@corp.pt', 'Viewer'],
]
// Frozen, so any attempt to sort the prop in place throws.
const USERS = Object.freeze(
  raw.map(([name, email, role], i) => Object.freeze({ id: i + 1, name, email, role })),
)

const setup = (props = {}) => {
  render(<UserTable users={USERS} {...props} />)
  return { user: userEvent.setup() }
}

// First cell of every body row.
const visibleNames = () => {
  const [, ...rows] = screen.getAllByRole('row') // skip the header row
  return rows.map((row) => within(row).getAllByRole('cell')[0].textContent)
}
const button = (name) => screen.getByRole('button', { name })

test('first page shows 5 users sorted by name', () => {
  setup()
  expect(visibleNames()).toEqual([
    'Ana Silva',
    'Bruno Costa',
    'Carla Sousa',
    'Diogo Santos',
    'Eva Gomes',
  ])
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument()
  expect(screen.getByText('Showing 1-5 of 12 users')).toBeInTheDocument()
  expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
})

test('rows show name, email and role', () => {
  setup()
  const [, firstRow] = screen.getAllByRole('row')
  expect(
    within(firstRow)
      .getAllByRole('cell')
      .map((c) => c.textContent),
  ).toEqual(['Ana Silva', 'ana@corp.pt', 'Admin'])
})

test('pagination buttons move between pages and disable at the ends', async () => {
  const { user } = setup()
  expect(button('Previous')).toBeDisabled()
  await user.click(button('Next'))
  expect(visibleNames()[0]).toBe('Filipa Nunes')
  expect(screen.getByText('Showing 6-10 of 12 users')).toBeInTheDocument()
  await user.click(button('Next'))
  expect(visibleNames()).toEqual(['Kevin Lopes', 'Lucas Pereira'])
  expect(screen.getByText('Page 3 of 3')).toBeInTheDocument()
  expect(screen.getByText('Showing 11-12 of 12 users')).toBeInTheDocument()
  expect(button('Next')).toBeDisabled()
  await user.click(button('Previous'))
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument()
})

test('respects pageSize', () => {
  setup({ pageSize: 10 })
  expect(visibleNames()).toHaveLength(10)
  expect(screen.getByText('Page 1 of 2')).toBeInTheDocument()
})

test('clicking Name flips the sort direction', async () => {
  const { user } = setup()
  await user.click(button('Name'))
  expect(visibleNames()[0]).toBe('Lucas Pereira')
  expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
    'aria-sort',
    'descending',
  )
  await user.click(button('Name'))
  expect(visibleNames()[0]).toBe('Ana Silva')
})

test('search matches name or email, ignoring case and spaces', async () => {
  const { user } = setup()
  await user.type(screen.getByLabelText('Search'), '  SANTOS ')
  expect(visibleNames()).toEqual(['Diogo Santos'])
  await user.clear(screen.getByLabelText('Search'))
  await user.type(screen.getByLabelText('Search'), 'mail.com')
  expect(visibleNames()).toEqual(['Diogo Santos'])
  expect(screen.getByText('Showing 1-1 of 1 users')).toBeInTheDocument()
})

test('role options are derived and sorted, and the filter combines with search', async () => {
  const { user } = setup()
  const select = screen.getByLabelText('Role')
  expect(
    within(select)
      .getAllByRole('option')
      .map((o) => o.textContent),
  ).toEqual(['All', 'Admin', 'Editor', 'Viewer'])
  await user.selectOptions(select, 'Editor')
  expect(visibleNames()).toEqual(['Eva Gomes', 'Hugo Martins', 'Joana Ferreira'])
  await user.type(screen.getByLabelText('Search'), 'hugo')
  expect(visibleNames()).toEqual(['Hugo Martins'])
})

test('changing filters goes back to page 1', async () => {
  const { user } = setup()
  await user.click(button('Next'))
  await user.click(button('Next'))
  await user.selectOptions(screen.getByLabelText('Role'), 'Viewer')
  expect(screen.getByText('Page 1 of 2')).toBeInTheDocument()
  await user.click(button('Next'))
  await user.type(screen.getByLabelText('Search'), 'a')
  expect(screen.getByText(/^Page 1 of/)).toBeInTheDocument()
})

test('shows an empty state when nothing matches', async () => {
  const { user } = setup()
  await user.type(screen.getByLabelText('Search'), 'zzz')
  expect(screen.getByText('No users found')).toBeInTheDocument()
  expect(screen.getByText('Showing 0 of 0 users')).toBeInTheDocument()
  expect(screen.getByText('Page 1 of 1')).toBeInTheDocument()
  expect(button('Previous')).toBeDisabled()
  expect(button('Next')).toBeDisabled()
})
