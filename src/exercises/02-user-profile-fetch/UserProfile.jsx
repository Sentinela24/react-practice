import { useEffect, useState } from 'react'

export default function UserProfile({ userId, fetchUser }) {
  // Your code here
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [retryAttempt, setRetryAttempt] = useState(0)

  useEffect(() => {
    let isCurrent = true
    const fetchUserData = async () => {
      try {
        setLoading(true)
        const user = await fetchUser(userId)
        if (isCurrent) {
          setUserData(user)
        }
      } catch (error) {
        if (isCurrent) {
          setUserData(null)
          console.error('Error fetching user data:', error)
        }
      } finally {
        if (isCurrent) {
          setLoading(false)
        }
      }
    }

    fetchUserData()

    return () => {
      isCurrent = false
    }
  }, [userId, fetchUser, retryAttempt])

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : userData ? (
        <div>
          <h2>{userData.name}</h2>
          <p>{userData.email}</p>
        </div>
      ) : (
        <div>
          <p>Failed to load user</p>
          <button onClick={() => setRetryAttempt((n) => n + 1)}>Retry</button>
        </div>
      )}
    </div>
  )
}
