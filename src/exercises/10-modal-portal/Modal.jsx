import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export function Modal({ isOpen, onClose, title, children }) {
  // Your code here
  const closeButtonRef = useRef(null)
  const previousActiveElementRef = useRef(null)
  const dialogRef = useRef(null)

  const modalId = useId()

  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement
      document.addEventListener('keydown', handleKeyDown)
      closeButtonRef.current?.focus()
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousActiveElementRef.current?.focus()
    }
  }, [isOpen])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      onClose()
    }
    if (event.key === 'Tab') {
      const focusableElements = Array.from(
        dialogRef.current?.querySelectorAll('button, [href], input, select, textarea') || [],
      ).filter((el) => !el.hasAttribute('disabled'))

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          event.preventDefault()
          lastElement?.focus()
        }
      } else {
        if (document.activeElement === lastElement) {
          event.preventDefault()
          firstElement?.focus()
        }
      }
    }
  }

  return (
    isOpen &&
    createPortal(
      <div data-testid="modal-backdrop" onClick={onClose} style={{ position: 'fixed', inset: 0 }}>
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${modalId}`}
          ref={dialogRef}
          onClick={(e) => e.stopPropagation()}
        >
          <button ref={closeButtonRef} aria-label="Close" onClick={onClose}>
            Close
          </button>
          <h2 id={`modal-title-${modalId}`}>{title}</h2>
          {children}
        </div>
      </div>,
      document.body,
    )
  )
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
