import { useEffect, useRef, useState } from 'react'

export default function Stopwatch() {
  // Your code here
  const [time, setTime] = useState(0)
  const [laps, setLaps] = useState([])
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => {
      setTime((prevTime) => prevTime + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning])

  const convertTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = time % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <>
      <div>
        <span role="timer">{convertTime(time)}</span>
        <button onClick={() => setIsRunning(!isRunning)}> {isRunning ? 'Stop' : 'Start'}</button>
        <button onClick={() => setLaps([...laps, time])} disabled={!isRunning}>
          Lap
        </button>
        <button
          onClick={() => {
            setTime(0)
            setLaps([])
            setIsRunning(false)
          }}
        >
          Reset
        </button>
      </div>
      <div>
        <h2>Laps</h2>
        <ol>
          {laps.map((lap, index) => (
            <li key={index}>{convertTime(lap)}</li>
          ))}
        </ol>
      </div>
    </>
  )
}
