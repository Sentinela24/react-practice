# 05 · Stopwatch

**Topics:** `setInterval` in `useEffect`, effect cleanup, stale closures, `useRef` · **Time:** 20 min

Complete the `Stopwatch` component in `Stopwatch.jsx`.

## Requirements

1. Show the elapsed time in `<span role="timer">` as `mm:ss`, starting at `00:00`. For example, 65 seconds is `01:05`.
2. A single button toggles between `Start` and `Stop`. While running, the time goes up by 1 every second.
3. Stopping pauses the time. Starting again continues from where it stopped.
4. `Reset` stops the stopwatch, sets the time back to `00:00` and clears the laps.
5. `Lap` adds the current time to an `<ol>` of laps, in order. `Lap` is disabled while stopped.
6. There must never be more than one interval running: not after starting and stopping repeatedly, and none left over after the component unmounts.

> Tip: the tests use fake timers. Check your work in the browser too (`npm run dev`); the app runs in `StrictMode`, which runs effects twice in development to catch missing cleanups.

Run the tests with `npm test 05-stopwatch`.
