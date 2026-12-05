export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function promiseAll(values) {
  return new Promise((resolve, reject) => {
    const results = new Array(values.length)
    let remaining = values.length
    if (remaining === 0) {
      resolve(results)
      return
    }

    values.forEach((value, index) => {
      // Promise.resolve turns plain values into resolved promises.
      Promise.resolve(value).then((result) => {
        results[index] = result // store by index, not with push, to keep the order
        remaining--
        if (remaining === 0) resolve(results)
      }, reject) // a promise only settles once, so later rejections are ignored
    })
  })
}

export function withTimeout(promise, ms) {
  let timeoutId
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error('Timeout')), ms)
  })
  // Whichever settles first wins; finally() clears the timer either way.
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId))
}

export async function retry(fn, { retries, delay }) {
  let lastError
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn() // `return await` so a rejection is caught here, not by the caller
    } catch (error) {
      lastError = error
      if (attempt < retries) await sleep(delay)
    }
  }
  throw lastError
}

export async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length)
  let nextIndex = 0

  // Each worker takes the next unclaimed item until none are left. JavaScript
  // is single-threaded, so `nextIndex++` can't be claimed twice.
  const worker = async () => {
    while (nextIndex < items.length) {
      const index = nextIndex++
      results[index] = await fn(items[index], index)
    }
  }

  const workers = Array.from({ length: Math.min(limit, items.length) }, worker)
  await Promise.all(workers) // rejects as soon as any worker's fn rejects
  return results
}
