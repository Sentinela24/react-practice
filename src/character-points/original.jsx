import React from 'react'

function CharacterPoints({ totalPoints }) {
  const [currentPoints, setCurrentPoints] = React.useState(totalPoints)
  const [strengthPoints, setStrengthPoints] = React.useState(0)
  const [speedPoints, setSpeedPoints] = React.useState(0)

  const decreaseStrengthPoints = () => {
    if (strengthPoints > 0) {
      setStrengthPoints(strengthPoints - 1)
      setCurrentPoints(currentPoints + 1)
    }
  }

  const increaseStrengthPoints = () => {
    if (currentPoints > 0) {
      setStrengthPoints(strengthPoints + 1)
      setCurrentPoints(currentPoints - 1)
    } else {
      if (speedPoints > 0) {
        setStrengthPoints(strengthPoints + 1)
        setSpeedPoints(speedPoints - 1)
      }
    }
  }

  const decreaseSpeedPoints = () => {
    if (speedPoints > 0) {
      setSpeedPoints(speedPoints - 1)
      setCurrentPoints(currentPoints + 1)
    }
  }

  const increaseSpeedPoints = () => {
    if (currentPoints > 0) {
      setSpeedPoints(speedPoints + 1)
      setCurrentPoints(currentPoints - 1)
    } else {
      if (strengthPoints > 0) {
        setSpeedPoints(speedPoints + 1)
        setStrengthPoints(strengthPoints - 1)
      }
    }
  }

  return (
    <div>
      Character stats: <span>{currentPoints}</span> points
      <div>
        <button onClick={() => decreaseStrengthPoints()}>-</button>
        <input
          type="number"
          step="1"
          style={{ width: '50px', textAlign: 'center' }}
          readOnly
          value={strengthPoints}
        />
        <button onClick={() => increaseStrengthPoints()}>+</button>
        Strength
      </div>
      <div>
        <button onClick={() => decreaseSpeedPoints()}>-</button>
        <input
          type="number"
          step="1"
          style={{ width: '50px', textAlign: 'center' }}
          readOnly
          value={speedPoints}
        />
        <button onClick={() => increaseSpeedPoints()}>+</button>
        Speed
      </div>
    </div>
  )
}

const App = () => {
  return <CharacterPoints totalPoints={5} />
}

export default App
