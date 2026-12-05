import { useEffect, useRef, useState } from 'react'

export function FocusableInput({ shouldFocus }) {
  // Your code here
  const inputRef = useRef(null)

  useEffect(() => {
    if (shouldFocus) {
      inputRef.current.focus()
    }
  }, [shouldFocus])

  return <input ref={inputRef} aria-label="Focusable input" />
}

export function PinInput({ length = 4, onComplete }) {
  // Your code here
  const inputsRef = useRef([])
  const [values, setValues] = useState(Array(length).fill(''))

  return (
    <div>
      {Array.from({ length }, (_, i) => (
        <input
          ref={(el) => (inputsRef.current[i] = el)}
          key={i}
          aria-label={`Digit ${i + 1}`}
          inputMode="numeric"
          maxLength={1}
          value={values[i]}
          onChange={(e) => {
            //only allow digits and backspace character removal
            if (!/^\d?$/.test(e.target.value)) {
              return
            }
            const newValues = [...values]
            newValues[i] = e.target.value
            setValues(newValues)

            if (newValues.every((v) => v !== '')) {
              onComplete(newValues.join(''))
            }
            if (e.target.value.length === 1 && i < length - 1) {
              inputsRef.current[i + 1].focus()
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && i > 0 && !e.target.value) {
              e.preventDefault()
              setValues((prevValues) => {
                const newValues = [...prevValues]
                newValues[i - 1] = ''
                return newValues
              })
              inputsRef.current[i - 1].focus()
            }
          }}
        />
      ))}
      <button
        onClick={() => {
          setValues(Array(length).fill(''))
          inputsRef.current[0].focus()
        }}
      >
        Clear
      </button>
    </div>
  )
}
