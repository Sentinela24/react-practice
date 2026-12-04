import { useReducer } from 'react'

export function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const exists = state.some((item) => item.id === action.product.id)
      if (exists) {
        return state.map((item) =>
          item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...state, { ...action.product, quantity: 1 }]
    }
    case 'increment':
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    case 'decrement':
      return state
        .map((item) => (item.id === action.id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    case 'remove':
      return state.filter((item) => item.id !== action.id)
    case 'clear':
      return []
    default:
      return state
  }
}

export default function ShoppingCart({ products }) {
  const [cart, dispatch] = useReducer(cartReducer, [])

  // Derived from the cart on every render, so it can't drift out of sync.
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div>
      <h3>Products</h3>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} (${product.price.toFixed(2)})
            <button
              aria-label={`Add ${product.name}`}
              onClick={() => dispatch({ type: 'add', product })}
            >
              Add
            </button>
          </li>
        ))}
      </ul>

      <h3>Cart</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul aria-label="Cart">
          {cart.map((item) => (
            <li key={item.id}>
              <span>
                {item.name} x {item.quantity}
              </span>
              <button
                aria-label={`Increase ${item.name}`}
                onClick={() => dispatch({ type: 'increment', id: item.id })}
              >
                +
              </button>
              <button
                aria-label={`Decrease ${item.name}`}
                onClick={() => dispatch({ type: 'decrement', id: item.id })}
              >
                -
              </button>
              <button
                aria-label={`Remove ${item.name}`}
                onClick={() => dispatch({ type: 'remove', id: item.id })}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>Total: ${total.toFixed(2)}</p>
      <button onClick={() => dispatch({ type: 'clear' })}>Clear cart</button>
    </div>
  )
}
