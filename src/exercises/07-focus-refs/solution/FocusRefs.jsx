import { useEffect, useRef, useState } from 'react'

export function FocusableInput({ shouldFocus }) {
  const inputRef = useRef(null)

  // Runs after the DOM exists, on mount and whenever shouldFocus changes.
  useEffect(() => {
    if (shouldFocus) inputRef.current.focus()
  }, [shouldFocus])

  return <input ref={inputRef} aria-label="Focusable input" />
}

export function PinInput({ length = 4, onComplete }) {
  const [digits, setDigits] = useState(() => Array(length).fill(''))
  // One ref holding an array of DOM nodes, filled in by ref callbacks.
  const inputsRef = useRef([])

  const focusBox = (index) => inputsRef.current[index]?.focus()

  const updateDigit = (index, value) => {
    const next = digits.map((d, i) => (i === index ? value : d))
    setDigits(next)
    // Called from the event handler, not an effect, so it fires exactly
    // once per keystroke that completes the code.
    if (next.every((d) => d !== '')) onComplete?.(next.join(''))
  }

  const handleChange = (index, e) => {
    const char = e.target.value.slice(-1)
    if (!/^[0-9]$/.test(char)) return // ignore anything that isn't a digit
    updateDigit(index, char)
    if (index < length - 1) focusBox(index + 1)
  }

  const handleKeyDown = (index, e) => {
    if (e.key !== 'Backspace') return
    e.preventDefault() // we handle clearing ourselves
    if (digits[index] !== '') {
      updateDigit(index, '')
    } else if (index > 0) {
      updateDigit(index - 1, '')
      focusBox(index - 1)
    }
  }

  const clear = () => {
    setDigits(Array(length).fill(''))
    focusBox(0)
  }

  return (
    <div>
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            inputsRef.current[i] = el
          }}
          aria-label={`Digit ${i + 1}`}
          maxLength={1}
          inputMode="numeric"
          value={digit}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          style={{ width: '2em', textAlign: 'center' }}
        />
      ))}
      <button onClick={clear}>Clear</button>
    </div>
  )
}
