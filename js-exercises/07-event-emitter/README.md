# 07 · Event emitter

**Topics:** classes, `Map`, closures, the observer pattern · **Time:** 20 min

Implement the `EventEmitter` class in `EventEmitter.js`.

## Methods

- **`on(event, listener)`** adds a listener and returns an **unsubscribe function** that removes exactly that listener.
- **`off(event, listener)`** removes that listener. If it was added more than once, remove one copy. Removing something that isn't there does nothing.
- **`once(event, listener)`** adds a listener that runs on the next `emit` only, then removes itself. It also returns an unsubscribe function, and `off(event, listener)` with the original listener must remove it before it runs.
- **`emit(event, ...args)`** calls every listener for `event` with `args`, in the order they were added. It returns `true` if there were any listeners, otherwise `false`.
- **`listenerCount(event)`** returns how many listeners `event` currently has.

## Rules

1. Events are independent: emitting `'a'` never calls `'b'` listeners.
2. The same function can be added more than once, and then runs once per time it was added.
3. Adding or removing listeners **while an emit is running** doesn't change which listeners that emit calls. The change applies from the next emit.
4. If a listener throws, the error propagates out of `emit` (don't swallow it).

Run the tests with `npm test 07-event`.
