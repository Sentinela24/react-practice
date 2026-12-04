import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export function Modal({ isOpen, onClose, title, children }) {
  // Your code here
  return null
}

// Already complete: don't change anything below this line.
export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button onClick={() => setOpen(true)}>Open settings</button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Settings">
        <label>
          Display name <input />
        </label>
        <button onClick={() => setOpen(false)}>Save</button>
      </Modal>
    </div>
  )
}
