import { useReducer } from 'react'

export function cartReducer(state, action) {
  // Your code here
  if (action.type === 'add') {
    const product = action.product
    const existingProduct = state.find((item) => item.id === product.id)

    if (existingProduct) {
      return state.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    } else {
      return [...state, { ...product, quantity: 1 }]
    }
  }

  if (action.type === 'increment') {
    return state.map((item) =>
      item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item,
    )
  }

  if (action.type === 'decrement') {
    return state
      .map((item) => {
        if (item.id === action.id) {
          const newQuantity = item.quantity - 1
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null
        }
        return item
      })
      .filter((item) => item !== null)
  }

  if (action.type === 'remove') {
    return state.filter((item) => item.id !== action.id)
  }

  if (action.type === 'clear') {
    return []
  }
  return state
}

export default function ShoppingCart({ products }) {
  // Your code here
  const [cart, dispatch] = useReducer(cartReducer, [])

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>${product.price.toFixed(2)}</p>
          <button
            aria-label={`Add ${product.name}`}
            onClick={() => dispatch({ type: 'add', product })}
          >
            Add
          </button>
        </div>
      ))}
      {cart.length === 0 && <p>Your cart is empty</p>}
      {cart.length > 0 && (
        <div>
          <h2>Shopping Cart</h2>
          <ul aria-label="Cart">
            {cart.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} x {item.quantity}
                </span>
                <button onClick={() => dispatch({ type: 'increment', id: item.id })}>
                  Increase {item.name}
                </button>
                <button onClick={() => dispatch({ type: 'decrement', id: item.id })}>
                  Decrease {item.name}
                </button>
                <button onClick={() => dispatch({ type: 'remove', id: item.id })}>
                  Remove {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <span>
        Total: ${cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
      </span>
      {cart.length > 0 && (
        <button aria-label="Clear cart" onClick={() => dispatch({ type: 'clear' })}>
          Clear cart
        </button>
      )}
    </div>
  )
}
