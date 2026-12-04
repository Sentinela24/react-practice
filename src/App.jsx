// Pick an exercise to try it in the browser (npm run dev).
// Each exercise renders YOUR version (not the solution).
import { useState } from 'react'
import Original from './character-points/original.jsx'
import Improved from './character-points/improved.jsx'
import SignupForm from './exercises/01-signup-form/SignupForm.jsx'
import UserProfile from './exercises/02-user-profile-fetch/UserProfile.jsx'
import ShoppingCart from './exercises/03-shopping-cart/ShoppingCart.jsx'
import ThemeApp from './exercises/04-theme-context/Theme.jsx'
import Stopwatch from './exercises/05-stopwatch/Stopwatch.jsx'
import TodoList from './exercises/06-bug-hunt/TodoList.jsx'
import { FocusableInput, PinInput } from './exercises/07-focus-refs/FocusRefs.jsx'
import ProductList from './exercises/08-product-voting/ProductVoting.jsx'
import UserTable from './exercises/09-user-table/UserTable.jsx'
import ModalApp from './exercises/10-modal-portal/Modal.jsx'

function CharacterPointsCompare() {
  return (
    <div style={{ display: 'flex', gap: '3rem' }}>
      <section>
        <h2>Original</h2>
        <Original />
      </section>
      <section>
        <h2>Improved</h2>
        <Improved />
      </section>
    </div>
  )
}

// Fake API for exercise 02: random delay (so you can see races), user 3 always fails.
const USERS = {
  1: { name: 'Ana Silva', email: 'ana@example.com' },
  2: { name: 'Bruno Costa', email: 'bruno@example.com' },
}
const fakeFetchUser = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(
      () => (USERS[id] ? resolve(USERS[id]) : reject(new Error('Not found'))),
      300 + Math.random() * 1200,
    )
  })

function UserProfileDemo() {
  const [userId, setUserId] = useState(1)
  return (
    <div>
      {[1, 2, 3].map((id) => (
        <button key={id} onClick={() => setUserId(id)} disabled={id === userId}>
          User {id}
        </button>
      ))}
      <UserProfile userId={userId} fetchUser={fakeFetchUser} />
    </div>
  )
}

const PRODUCTS = [
  { id: 1, name: 'Apple', price: 0.5 },
  { id: 2, name: 'Bread', price: 2.25 },
  { id: 3, name: 'Coffee', price: 7.9 },
]

const TODOS = [
  { id: 1, text: 'Buy milk', done: true },
  { id: 2, text: 'Walk dog', done: false },
  { id: 3, text: 'Read book', done: false },
]

function FocusRefsDemo() {
  const [shouldFocus, setShouldFocus] = useState(false)
  return (
    <div>
      <button onClick={() => setShouldFocus(true)}>Focus it</button>
      <FocusableInput shouldFocus={shouldFocus} />
      <hr />
      <PinInput length={4} onComplete={(code) => console.log('PIN complete:', code)} />
    </div>
  )
}

const VOTING_PRODUCTS = [
  { id: 1, name: 'Apple', votes: 2 },
  { id: 2, name: 'Bread', votes: 5 },
  { id: 3, name: 'Coffee', votes: 2 },
]

const TABLE_USERS = [
  ['Lucas Pereira', 'lucas@corp.pt', 'Viewer'],
  ['Ana Silva', 'ana@corp.pt', 'Admin'],
  ['Joana Ferreira', 'joana@corp.pt', 'Editor'],
  ['Bruno Costa', 'bruno@corp.pt', 'Viewer'],
  ['Hugo Martins', 'hugo@corp.pt', 'Editor'],
  ['Carla Sousa', 'carla@corp.pt', 'Viewer'],
  ['Inês Rocha', 'ines@corp.pt', 'Admin'],
  ['Diogo Santos', 'diogo@mail.com', 'Viewer'],
  ['Kevin Lopes', 'kevin@corp.pt', 'Viewer'],
  ['Eva Gomes', 'eva@corp.pt', 'Editor'],
  ['Gonçalo Dias', 'goncalo@corp.pt', 'Viewer'],
  ['Filipa Nunes', 'filipa@corp.pt', 'Viewer'],
].map(([name, email, role], i) => ({ id: i + 1, name, email, role }))

const EXERCISES = {
  'Character points': () => <CharacterPointsCompare />,
  '01 Signup form': () => <SignupForm onSubmit={(values) => alert(JSON.stringify(values))} />,
  '02 User profile': () => <UserProfileDemo />,
  '03 Shopping cart': () => <ShoppingCart products={PRODUCTS} />,
  '04 Theme context': () => <ThemeApp />,
  '05 Stopwatch': () => <Stopwatch />,
  '06 Bug hunt': () => <TodoList initialTodos={TODOS} />,
  '07 Focus and refs': () => <FocusRefsDemo />,
  '08 Product voting': () => <ProductList products={VOTING_PRODUCTS} />,
  '09 User table': () => <UserTable users={TABLE_USERS} />,
  '10 Modal portal': () => <ModalApp />,
}

export default function App() {
  const [current, setCurrent] = useState('Character points')
  const Exercise = EXERCISES[current]
  return (
    <div>
      <select value={current} onChange={(e) => setCurrent(e.target.value)}>
        {Object.keys(EXERCISES).map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
      <hr />
      {/* key resets the exercise's state when you switch */}
      <Exercise key={current} />
    </div>
  )
}
