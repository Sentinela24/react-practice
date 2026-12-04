import { useEffect, useRef, useState } from 'react'

export function FocusableInput({ shouldFocus }) {
  // Your code here
  return <input aria-label="Focusable input" />
}

export function PinInput({ length = 4, onComplete }) {
  // Your code here
  return (
    <div>
      <input aria-label="Digit 1" maxLength={1} />
      <button>Clear</button>
    </div>
  )
}
