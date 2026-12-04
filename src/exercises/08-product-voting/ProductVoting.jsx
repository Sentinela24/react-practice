import { memo, useCallback, useState } from 'react'

export function Product({ id, name, votes, onVote, onRender }) {
  // Your code here
  return <li>{name}</li>
}

export default function ProductList({ products, onProductRender }) {
  // Your code here
  return (
    <ul>
      {products.map((product) => (
        <Product key={product.id} {...product} />
      ))}
    </ul>
  )
}
