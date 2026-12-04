import { memo, useCallback, useState } from 'react'

// memo: skip re-rendering when every prop is the same as last time.
// That only helps if the parent keeps onVote and onRender stable.
export const Product = memo(function Product({ id, name, votes, onVote, onRender }) {
  onRender?.(id)
  return (
    <li>
      {name} <span>{votes}</span>
      <button aria-label={`Upvote ${name}`} onClick={() => onVote(id, 1)}>
        +
      </button>
      <button aria-label={`Downvote ${name}`} onClick={() => onVote(id, -1)}>
        -
      </button>
    </li>
  )
})

export default function ProductList({ products, onProductRender }) {
  // Copy the prop into state once; votes change here, never in the prop.
  const [items, setItems] = useState(products)

  // Stable across renders thanks to useCallback with no dependencies, which
  // works because the functional update never reads `items` from the closure.
  const handleVote = useCallback((id, delta) => {
    setItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, votes: Math.max(0, p.votes + delta) } : p)),
    )
  }, [])

  // Sort a copy: Array.prototype.sort mutates. It's also stable, so ties
  // keep their original order. (toSorted() does the same without the copy.)
  const sorted = [...items].sort((a, b) => b.votes - a.votes)
  const total = items.reduce((sum, p) => sum + p.votes, 0)

  return (
    <div>
      <ul>
        {sorted.map((p) => (
          // Props are plain values plus two stable functions, so memo skips
          // unchanged products even when their position in the list moves.
          <Product
            key={p.id}
            id={p.id}
            name={p.name}
            votes={p.votes}
            onVote={handleVote}
            onRender={onProductRender}
          />
        ))}
      </ul>
      <p>Total votes: {total}</p>
    </div>
  )
}
