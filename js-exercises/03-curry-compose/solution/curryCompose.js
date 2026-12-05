export function curry(fn) {
  // `collected` lives in the closure of each returned function. Every call
  // builds a NEW array, so partial applications never share or overwrite args.
  const next =
    (...collected) =>
    (...args) => {
      const all = [...collected, ...args]
      return all.length >= fn.length ? fn(...all) : next(...all)
    }
  return next()
}

export function pipe(...fns) {
  return (...args) => {
    if (fns.length === 0) return args[0]
    const [first, ...rest] = fns
    // Only the first function gets every argument; the rest get one value each.
    return rest.reduce((value, f) => f(value), first(...args))
  }
}

export function compose(...fns) {
  // compose is pipe with the functions in the opposite order.
  // toReversed() returns a copy instead of reversing fns in place.
  return pipe(...fns.toReversed())
}
