export class EventEmitter {
  // Private field: event name -> array of listeners, in the order they were added.
  #listeners = new Map()

  on(event, listener) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, [])
    this.#listeners.get(event).push(listener)
    return () => this.off(event, listener)
  }

  off(event, listener) {
    const list = this.#listeners.get(event)
    if (!list) return
    // A once-wrapper remembers the original, so off(event, original) finds it too.
    const index = list.findIndex((l) => l === listener || l.original === listener)
    if (index === -1) return
    list.splice(index, 1) // safe: emit loops over its own copy
    if (list.length === 0) this.#listeners.delete(event)
  }

  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper)
      listener(...args)
    }
    wrapper.original = listener
    return this.on(event, wrapper)
  }

  emit(event, ...args) {
    const list = this.#listeners.get(event)
    if (!list) return false
    // Loop over a snapshot: listeners added or removed during this emit
    // only take effect next time.
    for (const listener of [...list]) listener(...args)
    return true
  }

  listenerCount(event) {
    return this.#listeners.get(event)?.length ?? 0
  }
}
