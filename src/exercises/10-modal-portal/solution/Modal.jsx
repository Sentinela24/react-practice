import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const FOCUSABLE =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])'

export function Modal({ isOpen, onClose, title, children }) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  // Focus: remember what was focused, move focus in, give it back on close.
  // Depends only on isOpen, so a new onClose function each render doesn't
  // re-run it and steal focus back to the Close button.
  useEffect(() => {
    if (!isOpen) return
    const previouslyFocused = document.activeElement
    closeButtonRef.current.focus()
    return () => previouslyFocused?.focus?.()
  }, [isOpen])

  // Escape: a document-level listener that only exists while open. The
  // cleanup removes it on close and on unmount.
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const trapFocus = (e) => {
    if (e.key !== 'Tab') return
    const focusable = dialogRef.current.querySelectorAll(FOCUSABLE)
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <div
      data-testid="modal-backdrop"
      // Only a click that started on the backdrop itself closes the modal.
      // Clicks inside the dialog bubble up here too, with a different target.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.4)',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={trapFocus}
        style={{ background: 'white', padding: '1rem', minWidth: '16rem' }}
      >
        <button ref={closeButtonRef} aria-label="Close" onClick={onClose}>
          ×
        </button>
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </div>,
    document.body,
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
