export function debounce(fn, wait) {
  // The closure keeps one timer id shared by every call to the returned function.
  let timeoutId = null

  // A regular function, not an arrow, so `this` is whatever the caller used.
  function debounced(...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      timeoutId = null
      fn.apply(this, args) // arrow function: `this` here is debounced's `this`
    }, wait)
  }

  debounced.cancel = () => {
    clearTimeout(timeoutId)
    timeoutId = null
  }

  return debounced
}

export function throttle(fn, wait) {
  // Time of the last call that actually ran fn.
  let lastRun = -Infinity

  return function (...args) {
    const now = Date.now()
    if (now - lastRun < wait) return
    lastRun = now
    fn.apply(this, args)
  }
}
