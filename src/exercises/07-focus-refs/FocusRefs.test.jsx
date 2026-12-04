import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'

const { FocusableInput, PinInput } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/FocusRefs.jsx')
    : await import('./FocusRefs.jsx')

describe('FocusableInput', () => {
  test('focuses on mount when shouldFocus is true', () => {
    render(<FocusableInput shouldFocus={true} />)
    expect(screen.getByLabelText('Focusable input')).toHaveFocus()
  })

  test('does not focus when shouldFocus is false', () => {
    render(<FocusableInput shouldFocus={false} />)
    expect(screen.getByLabelText('Focusable input')).not.toHaveFocus()
  })

  test('focuses when shouldFocus changes to true', () => {
    const { rerender } = render(<FocusableInput shouldFocus={false} />)
    rerender(<FocusableInput shouldFocus={true} />)
    expect(screen.getByLabelText('Focusable input')).toHaveFocus()
  })
})

describe('PinInput', () => {
  const setup = (length = 4) => {
    const onComplete = vi.fn()
    render(<PinInput length={length} onComplete={onComplete} />)
    const digit = (n) => screen.getByLabelText(`Digit ${n}`)
    return { user: userEvent.setup(), onComplete, digit }
  }

  test('renders one box per digit', () => {
    const { digit } = setup(6)
    expect(screen.getAllByRole('textbox')).toHaveLength(6)
    expect(digit(1)).toHaveAttribute('maxLength', '1')
  })

  test('typing a digit moves focus to the next box', async () => {
    const { user, digit } = setup()
    await user.click(digit(1))
    await user.keyboard('7')
    expect(digit(1)).toHaveValue('7')
    expect(digit(2)).toHaveFocus()
  })

  test('non-digits are ignored', async () => {
    const { user, digit } = setup()
    await user.click(digit(1))
    await user.keyboard('a')
    expect(digit(1)).toHaveValue('')
    expect(digit(1)).toHaveFocus()
  })

  test('filling every box calls onComplete with the code', async () => {
    const { user, digit, onComplete } = setup()
    await user.click(digit(1))
    await user.keyboard('4821')
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(onComplete).toHaveBeenCalledWith('4821')
    expect(digit(4)).toHaveFocus()
  })

  test('backspace clears a filled box, then moves back from an empty one', async () => {
    const { user, digit } = setup()
    await user.click(digit(1))
    await user.keyboard('12')
    expect(digit(3)).toHaveFocus()

    await user.keyboard('{Backspace}') // box 3 is empty: go back to 2 and clear it
    expect(digit(2)).toHaveFocus()
    expect(digit(2)).toHaveValue('')
    expect(digit(1)).toHaveValue('1')

    await user.click(digit(1))
    await user.keyboard('{Backspace}') // box 1 is filled: clear it, stay
    expect(digit(1)).toHaveValue('')
    expect(digit(1)).toHaveFocus()
  })

  test('Clear empties every box and focuses the first one', async () => {
    const { user, digit } = setup()
    await user.click(digit(1))
    await user.keyboard('123')
    await user.click(screen.getByRole('button', { name: 'Clear' }))
    for (const n of [1, 2, 3, 4]) expect(digit(n)).toHaveValue('')
    expect(digit(1)).toHaveFocus()
  })

  test('completing again after editing calls onComplete again', async () => {
    const { user, digit, onComplete } = setup()
    await user.click(digit(1))
    await user.keyboard('1234')
    await user.click(digit(4))
    await user.keyboard('{Backspace}9')
    expect(onComplete).toHaveBeenLastCalledWith('1239')
    expect(onComplete).toHaveBeenCalledTimes(2)
  })
})
