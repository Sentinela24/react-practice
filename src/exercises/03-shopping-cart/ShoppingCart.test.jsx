import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'

const { default: ShoppingCart, cartReducer } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/ShoppingCart.jsx')
    : await import('./ShoppingCart.jsx')

const APPLE = { id: 1, name: 'Apple', price: 0.5 }
const BREAD = { id: 2, name: 'Bread', price: 2.25 }

// Freezing deeply makes any mutation throw in strict mode (ES modules are strict).
const freeze = (items) => Object.freeze(items.map((item) => Object.freeze({ ...item })))

describe('cartReducer', () => {
  test('add appends a new product with quantity 1', () => {
    expect(cartReducer(freeze([]), { type: 'add', product: APPLE })).toEqual([
      { ...APPLE, quantity: 1 },
    ])
  })

  test('add increases quantity of an existing product without mutating', () => {
    const state = freeze([
      { ...APPLE, quantity: 1 },
      { ...BREAD, quantity: 1 },
    ])
    expect(cartReducer(state, { type: 'add', product: APPLE })).toEqual([
      { ...APPLE, quantity: 2 },
      { ...BREAD, quantity: 1 },
    ])
  })

  test('increment and decrement change quantity', () => {
    const state = freeze([{ ...APPLE, quantity: 2 }])
    expect(cartReducer(state, { type: 'increment', id: 1 })[0].quantity).toBe(3)
    expect(cartReducer(state, { type: 'decrement', id: 1 })[0].quantity).toBe(1)
  })

  test('decrement at quantity 1 removes the item', () => {
    const state = freeze([
      { ...APPLE, quantity: 1 },
      { ...BREAD, quantity: 3 },
    ])
    expect(cartReducer(state, { type: 'decrement', id: 1 })).toEqual([{ ...BREAD, quantity: 3 }])
  })

  test('remove and clear', () => {
    const state = freeze([
      { ...APPLE, quantity: 4 },
      { ...BREAD, quantity: 1 },
    ])
    expect(cartReducer(state, { type: 'remove', id: 1 })).toEqual([{ ...BREAD, quantity: 1 }])
    expect(cartReducer(state, { type: 'clear' })).toEqual([])
  })

  test('unknown actions return the same state object', () => {
    const state = freeze([{ ...APPLE, quantity: 1 }])
    expect(cartReducer(state, { type: 'nope' })).toBe(state)
  })
})

describe('ShoppingCart', () => {
  const setup = () => {
    render(<ShoppingCart products={[APPLE, BREAD]} />)
    return { user: userEvent.setup() }
  }
  const cart = () => screen.getByRole('list', { name: 'Cart' })

  test('starts empty with a zero total', () => {
    setup()
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'Cart' })).not.toBeInTheDocument()
    expect(screen.getByText('Total: $0.00')).toBeInTheDocument()
  })

  test('adding products updates the cart and total', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: 'Add Apple' }))
    await user.click(screen.getByRole('button', { name: 'Add Apple' }))
    await user.click(screen.getByRole('button', { name: 'Add Bread' }))

    expect(within(cart()).getByText('Apple x 2')).toBeInTheDocument()
    expect(within(cart()).getByText('Bread x 1')).toBeInTheDocument()
    expect(within(cart()).getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('Total: $3.25')).toBeInTheDocument()
    expect(screen.queryByText('Your cart is empty')).not.toBeInTheDocument()
  })

  test('increase, decrease and remove buttons', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: 'Add Apple' }))
    await user.click(screen.getByRole('button', { name: 'Add Bread' }))

    await user.click(screen.getByRole('button', { name: 'Increase Apple' }))
    expect(within(cart()).getByText('Apple x 2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Decrease Apple' }))
    await user.click(screen.getByRole('button', { name: 'Decrease Apple' }))
    expect(within(cart()).queryByText(/Apple/)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Remove Bread' }))
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
    expect(screen.getByText('Total: $0.00')).toBeInTheDocument()
  })

  test('Clear cart empties everything', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: 'Add Apple' }))
    await user.click(screen.getByRole('button', { name: 'Add Bread' }))
    await user.click(screen.getByRole('button', { name: 'Clear cart' }))
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
  })
})
