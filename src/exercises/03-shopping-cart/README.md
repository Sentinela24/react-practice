# 03 · Shopping cart

**Topics:** `useReducer`, immutable updates, derived values, list keys · **Time:** 25 min

`ShoppingCart.jsx` exports two things you need to complete:

## Part 1: `cartReducer(state, action)`

`state` is an array of cart items: `{ id, name, price, quantity }`. Handle these actions:

| Action                      | Effect                                                                                                                       |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `{ type: 'add', product }`  | `product` is `{ id, name, price }`. If it's already in the cart, add 1 to its quantity. Otherwise append it with quantity 1. |
| `{ type: 'increment', id }` | Add 1 to that item's quantity.                                                                                               |
| `{ type: 'decrement', id }` | Subtract 1 from that item's quantity. If it reaches 0, remove the item.                                                      |
| `{ type: 'remove', id }`    | Remove the item.                                                                                                             |
| `{ type: 'clear' }`         | Empty the cart.                                                                                                              |

The reducer must be **pure**: never mutate `state` or the items inside it. Unknown actions return `state` unchanged.

## Part 2: `ShoppingCart({ products })` (default export)

1. Render each product in `products` with an `Add` button whose accessible name is `Add <name>`, e.g. `aria-label="Add Apple"`.
2. Render the cart as `<ul aria-label="Cart">`. Each item is an `<li>` containing:
   - a `<span>` with the text `<name> x <quantity>`, e.g. `Apple x 2`
   - buttons labelled `Increase <name>`, `Decrease <name>` and `Remove <name>`
3. When the cart is empty, render `<p>Your cart is empty</p>` instead of the list.
4. Show the total as `Total: $<amount>` with 2 decimals, e.g. `Total: $3.50`. Show `Total: $0.00` when empty.
5. A `Clear cart` button empties the cart.

Run the tests with `npm test 03-shopping`.
