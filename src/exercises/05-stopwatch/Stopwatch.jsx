import { useEffect, useRef, useState } from 'react'

export default function Stopwatch() {
  // Your code here

  return (
    <div>
      <span role="timer">00:00</span>
      <button>Start</button>
      <button>Lap</button>
      <button>Reset</button>
    </div>
  )
}
