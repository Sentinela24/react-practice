import { useEffect, useState } from 'react'

export default function UserProfile({ userId, fetchUser }) {
  // One state object, so status and data always change together.
  const [state, setState] = useState({ status: 'loading', user: null })
  // Bumping this number re-runs the effect, which is how Retry works.
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Each run of the effect gets its own flag. The cleanup flips it when
    // userId changes or the component unmounts, so a stale response is ignored.
    let ignore = false
    setState({ status: 'loading', user: null })

    fetchUser(userId)
      .then((user) => {
        if (!ignore) setState({ status: 'success', user })
      })
      .catch(() => {
        if (!ignore) setState({ status: 'error', user: null })
      })

    return () => {
      ignore = true
    }
  }, [userId, fetchUser, attempt])

  if (state.status === 'loading') return <p>Loading...</p>

  if (state.status === 'error') {
    return (
      <div>
        <p>Failed to load user</p>
        <button onClick={() => setAttempt((n) => n + 1)}>Retry</button>
      </div>
    )
  }

  return (
    <div>
      <h2>{state.user.name}</h2>
      <p>{state.user.email}</p>
    </div>
  )
}
