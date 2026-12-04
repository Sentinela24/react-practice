import { useEffect, useState } from 'react'

const format = (totalSeconds) => {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState([])

  // The interval exists only while `running` is true. The cleanup clears it
  // when running turns false, and on unmount, so there's never more than one.
  useEffect(() => {
    if (!running) return
    // Functional update: the interval callback is created once, so reading
    // `seconds` directly would always see the value from when it started.
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [running])

  const reset = () => {
    setRunning(false)
    setSeconds(0)
    setLaps([])
  }

  return (
    <div>
      <span role="timer">{format(seconds)}</span>
      <button onClick={() => setRunning((r) => !r)}>{running ? 'Stop' : 'Start'}</button>
      <button onClick={() => setLaps((prev) => [...prev, seconds])} disabled={!running}>
        Lap
      </button>
      <button onClick={reset}>Reset</button>
      <ol>
        {laps.map((lap, i) => (
          // Laps are only ever appended, never reordered or removed one by one,
          // so the index is a stable key here.
          <li key={i}>{format(lap)}</li>
        ))}
      </ol>
    </div>
  )
}
