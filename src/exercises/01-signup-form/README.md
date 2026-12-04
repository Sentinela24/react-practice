# 01 · Signup form

**Topics:** controlled inputs, form submit, validation, derived state · **Time:** 20 min

Complete the `SignupForm` component in `SignupForm.jsx`. It receives an `onSubmit` callback.

## Requirements

1. The form has three inputs, each with a `<label>` linked to it:
   - `Email`
   - `Password` (type `password`)
   - `Confirm password` (type `password`)
2. The submit button has the text `Sign up`. It stays **disabled** until all three are true:
   - the email (trimmed) matches `/^\S+@\S+\.\S+$/`
   - the password is at least 8 characters long
   - the confirm password equals the password
3. Show an error message under a field only **after that field has lost focus** (blur) at least once, and only while it's invalid:
   - Email: `Enter a valid email`
   - Password: `Password must be at least 8 characters`
   - Confirm password: `Passwords do not match`
4. Submitting the form (clicking the button or pressing Enter in a field) must:
   - not reload the page
   - call `onSubmit({ email, password })` exactly once, with the email trimmed
   - clear all three fields and hide all error messages

Run the tests with `npm test 01-signup`.
