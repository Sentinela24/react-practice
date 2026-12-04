import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

const { default: App, Modal } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/Modal.jsx')
    : await import('./Modal.jsx')

const setup = (isOpen = true) => {
  const onClose = vi.fn()
  const ui = (open) => (
    <div data-testid="parent">
      <button>Outside</button>
      <Modal isOpen={open} onClose={onClose} title="Delete file">
        <p>Are you sure?</p>
        <button>Cancel</button>
        <button>Delete</button>
      </Modal>
    </div>
  )
  const { rerender } = render(ui(isOpen))
  return { user: userEvent.setup(), onClose, setOpen: (open) => rerender(ui(open)) }
}

test('renders nothing when closed', () => {
  setup(false)
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(screen.queryByTestId('modal-backdrop')).not.toBeInTheDocument()
})

test('renders an accessible dialog into document.body via a portal', () => {
  setup()
  const dialog = screen.getByRole('dialog', { name: 'Delete file' })
  expect(dialog).toHaveAttribute('aria-modal', 'true')
  expect(screen.getByRole('heading', { level: 2, name: 'Delete file' })).toBeInTheDocument()
  expect(screen.getByText('Are you sure?')).toBeInTheDocument()
  expect(screen.getByTestId('parent')).not.toContainElement(dialog)
  expect(screen.getByTestId('modal-backdrop').parentElement).toBe(document.body)
})

test('Close button calls onClose', async () => {
  const { user, onClose } = setup()
  await user.click(screen.getByRole('button', { name: 'Close' }))
  expect(onClose).toHaveBeenCalledTimes(1)
})

test('backdrop click closes, clicks inside the dialog do not', async () => {
  const { user, onClose } = setup()
  await user.click(screen.getByText('Are you sure?'))
  await user.click(screen.getByRole('dialog'))
  expect(onClose).not.toHaveBeenCalled()
  await user.click(screen.getByTestId('modal-backdrop'))
  expect(onClose).toHaveBeenCalledTimes(1)
})

test('Escape closes only while open', async () => {
  const { user, onClose, setOpen } = setup(false)
  await user.keyboard('{Escape}')
  expect(onClose).not.toHaveBeenCalled()

  setOpen(true)
  await user.keyboard('{Escape}')
  expect(onClose).toHaveBeenCalledTimes(1)

  setOpen(false)
  await user.keyboard('{Escape}')
  expect(onClose).toHaveBeenCalledTimes(1)
})

test('Escape listener is removed on unmount', async () => {
  const onClose = vi.fn()
  const { unmount } = render(<Modal isOpen onClose={onClose} title="T" />)
  unmount()
  await userEvent.keyboard('{Escape}')
  expect(onClose).not.toHaveBeenCalled()
})

test('focuses Close on open and restores focus on close', async () => {
  const user = userEvent.setup()
  render(<App />)
  const trigger = screen.getByRole('button', { name: 'Open settings' })
  await user.click(trigger)
  expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
  await user.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(trigger).toHaveFocus()
})

test('Tab and Shift+Tab are trapped inside the dialog', async () => {
  const { user } = setup()
  const close = screen.getByRole('button', { name: 'Close' })
  const cancel = screen.getByRole('button', { name: 'Cancel' })
  const del = screen.getByRole('button', { name: 'Delete' })
  expect(close).toHaveFocus()

  await user.tab()
  expect(cancel).toHaveFocus()
  await user.tab()
  expect(del).toHaveFocus()
  await user.tab() // wraps to the start
  expect(close).toHaveFocus()
  await user.tab({ shift: true }) // wraps to the end
  expect(del).toHaveFocus()
})
