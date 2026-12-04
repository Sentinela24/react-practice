import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

const { default: UserProfile } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/UserProfile.jsx')
    : await import('./UserProfile.jsx')

// A promise the test can resolve or reject whenever it wants.
const deferred = () => {
  let resolve, reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

const ANA = { name: 'Ana Silva', email: 'ana@example.com' }
const BRUNO = { name: 'Bruno Costa', email: 'bruno@example.com' }

test('shows Loading... then the user', async () => {
  const request = deferred()
  const fetchUser = vi.fn(() => request.promise)
  render(<UserProfile userId={1} fetchUser={fetchUser} />)

  expect(screen.getByText('Loading...')).toBeInTheDocument()
  expect(fetchUser).toHaveBeenCalledWith(1)

  await act(async () => request.resolve(ANA))
  expect(screen.getByRole('heading', { name: 'Ana Silva' })).toBeInTheDocument()
  expect(screen.getByText('ana@example.com')).toBeInTheDocument()
  expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
})

test('fetches only once per userId', async () => {
  const fetchUser = vi.fn(() => Promise.resolve(ANA))
  const { rerender } = render(<UserProfile userId={1} fetchUser={fetchUser} />)
  await screen.findByRole('heading', { name: 'Ana Silva' })
  rerender(<UserProfile userId={1} fetchUser={fetchUser} />)
  expect(fetchUser).toHaveBeenCalledTimes(1)
})

test('refetches when userId changes', async () => {
  const fetchUser = vi.fn((id) => Promise.resolve(id === 1 ? ANA : BRUNO))
  const { rerender } = render(<UserProfile userId={1} fetchUser={fetchUser} />)
  await screen.findByRole('heading', { name: 'Ana Silva' })

  rerender(<UserProfile userId={2} fetchUser={fetchUser} />)
  expect(await screen.findByRole('heading', { name: 'Bruno Costa' })).toBeInTheDocument()
  expect(fetchUser).toHaveBeenLastCalledWith(2)
})

test('shows an error with a working Retry button', async () => {
  const user = userEvent.setup()
  const fetchUser = vi
    .fn()
    .mockRejectedValueOnce(new Error('network down'))
    .mockResolvedValueOnce(ANA)
  render(<UserProfile userId={1} fetchUser={fetchUser} />)

  expect(await screen.findByText('Failed to load user')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Retry' }))

  expect(await screen.findByRole('heading', { name: 'Ana Silva' })).toBeInTheDocument()
  expect(screen.queryByText('Failed to load user')).not.toBeInTheDocument()
  expect(fetchUser).toHaveBeenCalledTimes(2)
})

test('ignores a slow response for a previous userId', async () => {
  const first = deferred()
  const second = deferred()
  const fetchUser = vi.fn((id) => (id === 1 ? first.promise : second.promise))
  const { rerender } = render(<UserProfile userId={1} fetchUser={fetchUser} />)

  rerender(<UserProfile userId={2} fetchUser={fetchUser} />)
  await act(async () => second.resolve(BRUNO))
  await act(async () => first.resolve(ANA)) // the old request finishes last

  expect(screen.getByRole('heading', { name: 'Bruno Costa' })).toBeInTheDocument()
  expect(screen.queryByText('Ana Silva')).not.toBeInTheDocument()
})
