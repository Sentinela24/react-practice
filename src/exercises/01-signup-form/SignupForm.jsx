import { useState } from 'react'

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

export default function SignupForm({ onSubmit }) {
  // Your code here
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [touched, setTouched] = useState({
    email: false,
    password: false,
    confirmPassword: false,
  })

  const emailError = !EMAIL_PATTERN.test(email.trim())
  const passwordError = !(password.length >= 8)
  const confirmPasswordError = password !== confirmPassword

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!emailError && !passwordError && !confirmPasswordError) {
      onSubmit({ email: email.trim(), password })
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setTouched({
        email: false,
        password: false,
        confirmPassword: false,
      })
    }
  }

  const markFieldAsTouched = (field) => {
    setTouched((prevTouched) => ({
      ...prevTouched,
      [field]: true,
    }))
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="Email">Email</label>
        <input
          type="email"
          id="Email"
          name="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
          }}
          onBlur={() => markFieldAsTouched('email')}
        />
        {touched.email && emailError && <span style={{ color: 'red' }}>Enter a valid email</span>}
      </div>
      <div>
        <label htmlFor="Password">Password</label>
        <input
          type="password"
          id="Password"
          name="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
          }}
          onBlur={() => markFieldAsTouched('password')}
        />
        {touched.password && passwordError && (
          <span style={{ color: 'red' }}>Password must be at least 8 characters</span>
        )}
      </div>
      <div>
        <label htmlFor="ConfirmPassword">Confirm password</label>
        <input
          type="password"
          id="ConfirmPassword"
          name="confirmPassword"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          onBlur={() => markFieldAsTouched('confirmPassword')}
        />
        {touched.confirmPassword && confirmPasswordError && (
          <span style={{ color: 'red' }}>Passwords do not match</span>
        )}
      </div>
      <button type="submit" disabled={emailError || passwordError || confirmPasswordError}>
        Sign up
      </button>
    </form>
  )
}
