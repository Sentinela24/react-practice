# 08 · Product voting

**Topics:** lifting state up, callback props, derived sorting, `React.memo`, `useCallback` · **Time:** 25 min

`ProductVoting.jsx` exports two components to complete.

## Part 1: behaviour

`ProductList({ products, onProductRender })` receives `products`: an array of `{ id, name, votes }`. `ProductList` keeps every product's vote count in its own state. `Product` has no state: it displays the `votes` it's given and calls `onVote` when a button is clicked, and `ProductList` updates the count.

1. Render the products in a `<ul>`, each as a `Product`.
2. `Product({ id, name, votes, onVote, onRender })` renders an `<li>` containing:
   - the name and a `<span>` with the vote count
   - a button labelled `Upvote <name>` that calls `onVote(id, 1)`
   - a button labelled `Downvote <name>` that calls `onVote(id, -1)`
3. Votes never go below 0.
4. The list is always sorted by votes, highest first. Products with equal votes keep their original order.
5. Show `Total votes: <n>` under the list.
6. Never mutate the `products` prop.

## Part 2: performance

7. `Product` must call `onRender?.(id)` every time it renders. (The tests use this to count renders, like a profiler.) `ProductList` passes its `onProductRender` prop down as `onRender`.
8. Voting on one product must re-render **only that product**, not every product in the list, even when the list re-sorts.

Run the tests with `npm test 08-product`.
