import { useState } from 'react'

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/
const EMPTY = { email: '', password: '', confirm: '' }

export default function SignupForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})

  // Errors are derived from the values on every render, never stored.
  const errors = {
    email: EMAIL_PATTERN.test(values.email.trim()) ? '' : 'Enter a valid email',
    password: values.password.length >= 8 ? '' : 'Password must be at least 8 characters',
    confirm: values.confirm === values.password ? '' : 'Passwords do not match',
  }
  const isValid = !errors.email && !errors.password && !errors.confirm

  // One handler for every input, keyed by the input's name attribute.
  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return // Enter can submit even when the button is disabled in some browsers
    onSubmit({ email: values.email.trim(), password: values.password })
    setValues(EMPTY)
    setTouched({})
  }

  const showError = (field) => touched[field] && errors[field]

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {showError('email') && <p>{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="signup-password">Password</label>
        <input
          id="signup-password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {showError('password') && <p>{errors.password}</p>}
      </div>
      <div>
        <label htmlFor="signup-confirm">Confirm password</label>
        <input
          id="signup-confirm"
          name="confirm"
          type="password"
          value={values.confirm}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {showError('confirm') && <p>{errors.confirm}</p>}
      </div>
      <button type="submit" disabled={!isValid}>
        Sign up
      </button>
    </form>
  )
}
