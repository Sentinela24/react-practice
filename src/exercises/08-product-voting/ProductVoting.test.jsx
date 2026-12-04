import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

const { default: ProductList } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/ProductVoting.jsx')
    : await import('./ProductVoting.jsx')

const PRODUCTS = Object.freeze([
  Object.freeze({ id: 1, name: 'Apple', votes: 2 }),
  Object.freeze({ id: 2, name: 'Bread', votes: 5 }),
  Object.freeze({ id: 3, name: 'Coffee', votes: 2 }),
])

const setup = () => {
  const onProductRender = vi.fn()
  render(<ProductList products={PRODUCTS} onProductRender={onProductRender} />)
  return { user: userEvent.setup(), onProductRender }
}

const names = () =>
  screen.getAllByRole('listitem').map((li) => li.textContent.match(/Apple|Bread|Coffee/)[0])
const votesOf = (name) => {
  const item = screen.getAllByRole('listitem').find((li) => li.textContent.includes(name))
  return within(item).getByText(/^\d+$/).textContent
}
const click = (user, label) => user.click(screen.getByRole('button', { name: label }))

test('renders products sorted by votes, ties in original order', () => {
  setup()
  expect(names()).toEqual(['Bread', 'Apple', 'Coffee'])
  expect(votesOf('Bread')).toBe('5')
  expect(screen.getByText('Total votes: 9')).toBeInTheDocument()
})

test('upvote and downvote update the count and total', async () => {
  const { user } = setup()
  await click(user, 'Upvote Apple')
  expect(votesOf('Apple')).toBe('3')
  await click(user, 'Downvote Bread')
  expect(votesOf('Bread')).toBe('4')
  expect(screen.getByText('Total votes: 9')).toBeInTheDocument()
})

test('re-sorts as votes change', async () => {
  const { user } = setup()
  await click(user, 'Upvote Coffee')
  expect(names()).toEqual(['Bread', 'Coffee', 'Apple'])
  for (let i = 0; i < 4; i++) await click(user, 'Upvote Coffee')
  expect(names()).toEqual(['Coffee', 'Bread', 'Apple'])
})

test('votes never go below 0', async () => {
  const { user } = setup()
  for (let i = 0; i < 4; i++) await click(user, 'Downvote Apple')
  expect(votesOf('Apple')).toBe('0')
  expect(screen.getByText('Total votes: 7')).toBeInTheDocument()
})

test('every product reports its renders', () => {
  const { onProductRender } = setup()
  const rendered = onProductRender.mock.calls.map(([id]) => id)
  expect(new Set(rendered)).toEqual(new Set([1, 2, 3]))
})

test('voting re-renders only the product that changed', async () => {
  const { user, onProductRender } = setup()
  onProductRender.mockClear()
  await click(user, 'Upvote Coffee') // also moves Coffee above Apple
  const rendered = onProductRender.mock.calls.map(([id]) => id)
  expect(rendered.length).toBeGreaterThan(0)
  expect(rendered.every((id) => id === 3)).toBe(true)
})
