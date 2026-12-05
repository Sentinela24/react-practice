import { memo, useCallback, useState } from 'react'

export const Product = memo(({ id, name, votes, onVote, onRender }) => {
  // Your code here

  onRender?.(id)

  return (
    <li>
      {name}
      <span>{votes}</span>
      <button onClick={() => onVote(id, 1)}>Upvote {name}</button>
      <button onClick={() => onVote(id, -1)}>Downvote {name}</button>
    </li>
  )
})

export default function ProductList({ products, onProductRender }) {
  // Your code here
  const [productList, setProductList] = useState(products)
  const sortedProducts = [...productList].sort((a, b) => b.votes - a.votes)

  const handleVote = useCallback((id, delta) => {
    setProductList((prevProducts) =>
      prevProducts.map((product) => {
        if (product.id === id) {
          const updatedVotes = product.votes + delta
          if (updatedVotes < 0) {
            return { ...product, votes: 0 }
          }
          return { ...product, votes: updatedVotes }
        }
        return product
      }),
    )
  }, [])

  return (
    <div>
      <ul>
        {sortedProducts.map((product) => (
          <Product key={product.id} {...product} onVote={handleVote} onRender={onProductRender} />
        ))}
      </ul>
      <span>Total votes: {sortedProducts.reduce((sum, product) => sum + product.votes, 0)}</span>
    </div>
  )
}
