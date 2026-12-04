import { useState } from 'react'

function CharacterPoints({ totalPoints }) {
  // Both stats live in one object, so one pair of handlers serves every stat.
  const [stats, setStats] = useState({ strength: 0, speed: 0 })

  // Derived, not stored: free points can never get out of sync with the stats.
  const currentPoints = totalPoints - stats.strength - stats.speed

  const decrease = (stat) => {
    setStats((prev) => {
      if (prev[stat] > 0) {
        return { ...prev, [stat]: prev[stat] - 1 }
      }
      return prev
    })
  }

  // With no free points left, take one from the other stat (same rule as before).
  const increase = (stat, other) => {
    setStats((prev) => {
      const freePoints = totalPoints - prev.strength - prev.speed
      if (freePoints > 0) {
        return { ...prev, [stat]: prev[stat] + 1 }
      }
      if (prev[other] > 0) {
        return { ...prev, [stat]: prev[stat] + 1, [other]: prev[other] - 1 }
      }
      return prev
    })
  }

  return (
    <div>
      Character stats: <span>{currentPoints}</span> points
      <div>
        <button onClick={() => decrease('strength')}>-</button>
        <input
          type="number"
          step="1"
          style={{ width: '50px', textAlign: 'center' }}
          readOnly
          value={stats.strength}
        />
        <button onClick={() => increase('strength', 'speed')}>+</button>
        Strength
      </div>
      <div>
        <button onClick={() => decrease('speed')}>-</button>
        <input
          type="number"
          step="1"
          style={{ width: '50px', textAlign: 'center' }}
          readOnly
          value={stats.speed}
        />
        <button onClick={() => increase('speed', 'strength')}>+</button>
        Speed
      </div>
    </div>
  )
}

const App = () => {
  return <CharacterPoints totalPoints={5} />
}

export default App
