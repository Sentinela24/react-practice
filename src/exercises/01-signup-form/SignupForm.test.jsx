import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

const { default: SignupForm } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/SignupForm.jsx')
    : await import('./SignupForm.jsx')

const setup = () => {
  const onSubmit = vi.fn()
  render(<SignupForm onSubmit={onSubmit} />)
  return {
    user: userEvent.setup(),
    onSubmit,
    email: screen.getByLabelText('Email'),
    password: screen.getByLabelText('Password'),
    confirm: screen.getByLabelText('Confirm password'),
    button: screen.getByRole('button', { name: 'Sign up' }),
  }
}

test('renders labelled inputs with the right types', () => {
  const { password, confirm } = setup()
  expect(password).toHaveAttribute('type', 'password')
  expect(confirm).toHaveAttribute('type', 'password')
})

test('button is disabled until every field is valid', async () => {
  const { user, email, password, confirm, button } = setup()
  expect(button).toBeDisabled()
  await user.type(email, 'ana@example.com')
  await user.type(password, 'secret12')
  expect(button).toBeDisabled()
  await user.type(confirm, 'secret1')
  expect(button).toBeDisabled()
  await user.type(confirm, '2')
  expect(button).toBeEnabled()
})

test('short password or invalid email keeps the button disabled', async () => {
  const { user, email, password, confirm, button } = setup()
  await user.type(email, 'not-an-email')
  await user.type(password, 'short')
  await user.type(confirm, 'short')
  expect(button).toBeDisabled()
})

test('errors only show after the field loses focus', async () => {
  const { user, email } = setup()
  await user.type(email, 'nope')
  expect(screen.queryByText('Enter a valid email')).not.toBeInTheDocument()
  await user.tab()
  expect(screen.getByText('Enter a valid email')).toBeInTheDocument()
  await user.clear(email)
  await user.type(email, 'ana@example.com')
  expect(screen.queryByText('Enter a valid email')).not.toBeInTheDocument()
})

test('shows password and confirm errors after blur', async () => {
  const { user, password, confirm } = setup()
  await user.type(password, 'abc')
  await user.type(confirm, 'abd')
  await user.tab()
  expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument()
  expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
})

test('untouched fields show no errors', () => {
  setup()
  expect(screen.queryByText('Enter a valid email')).not.toBeInTheDocument()
  expect(screen.queryByText('Password must be at least 8 characters')).not.toBeInTheDocument()
  expect(screen.queryByText('Passwords do not match')).not.toBeInTheDocument()
})

test('submitting calls onSubmit once with trimmed email, then resets the form', async () => {
  const { user, onSubmit, email, password, confirm, button } = setup()
  await user.type(email, '  ana@example.com ')
  await user.type(password, 'secret12')
  await user.type(confirm, 'secret12')
  await user.tab()
  await user.click(button)
  expect(onSubmit).toHaveBeenCalledTimes(1)
  expect(onSubmit).toHaveBeenCalledWith({ email: 'ana@example.com', password: 'secret12' })
  expect(email).toHaveValue('')
  expect(password).toHaveValue('')
  expect(confirm).toHaveValue('')
  expect(screen.queryByText('Enter a valid email')).not.toBeInTheDocument()
  expect(screen.queryByText('Passwords do not match')).not.toBeInTheDocument()
})

test('pressing Enter submits the form', async () => {
  const { user, onSubmit, email, password, confirm } = setup()
  await user.type(email, 'ana@example.com')
  await user.type(password, 'secret12')
  await user.type(confirm, 'secret12{Enter}')
  expect(onSubmit).toHaveBeenCalledTimes(1)
})
