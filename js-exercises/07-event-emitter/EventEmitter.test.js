import { expect, test, vi } from 'vitest'

const { EventEmitter } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/EventEmitter.js')
    : await import('./EventEmitter.js')

test('emit calls listeners in order with the arguments', () => {
  const emitter = new EventEmitter()
  const calls = []
  emitter.on('save', (a, b) => calls.push(['first', a, b]))
  emitter.on('save', (a, b) => calls.push(['second', a, b]))
  expect(emitter.emit('save', 1, 2)).toBe(true)
  expect(calls).toEqual([
    ['first', 1, 2],
    ['second', 1, 2],
  ])
})

test('emit returns false with no listeners; events are independent', () => {
  const emitter = new EventEmitter()
  const listener = vi.fn()
  emitter.on('a', listener)
  expect(emitter.emit('b')).toBe(false)
  expect(listener).not.toHaveBeenCalled()
})

test('on returns an unsubscribe function', () => {
  const emitter = new EventEmitter()
  const listener = vi.fn()
  const unsubscribe = emitter.on('tick', listener)
  unsubscribe()
  emitter.emit('tick')
  expect(listener).not.toHaveBeenCalled()
  expect(emitter.listenerCount('tick')).toBe(0)
})

test('the same listener can be added twice; off removes one copy', () => {
  const emitter = new EventEmitter()
  const listener = vi.fn()
  emitter.on('x', listener)
  emitter.on('x', listener)
  emitter.emit('x')
  expect(listener).toHaveBeenCalledTimes(2)
  emitter.off('x', listener)
  expect(emitter.listenerCount('x')).toBe(1)
  emitter.off('x', () => {}) // not registered: no effect
  emitter.off('nope', listener)
  expect(emitter.listenerCount('x')).toBe(1)
})

test('once runs a single time', () => {
  const emitter = new EventEmitter()
  const listener = vi.fn()
  emitter.once('ready', listener)
  emitter.emit('ready', 'a')
  emitter.emit('ready', 'b')
  expect(listener).toHaveBeenCalledTimes(1)
  expect(listener).toHaveBeenCalledWith('a')
  expect(emitter.listenerCount('ready')).toBe(0)
})

test('a once listener can be removed with off or its unsubscribe function', () => {
  const emitter = new EventEmitter()
  const a = vi.fn()
  const b = vi.fn()
  emitter.once('go', a)
  const unsubscribeB = emitter.once('go', b)
  emitter.off('go', a)
  unsubscribeB()
  expect(emitter.emit('go')).toBe(false)
  expect(a).not.toHaveBeenCalled()
  expect(b).not.toHaveBeenCalled()
})

test('changes during an emit apply from the next emit', () => {
  const emitter = new EventEmitter()
  const calls = []
  const late = () => calls.push('late')
  const second = () => calls.push('second')
  emitter.on('e', () => {
    calls.push('first')
    emitter.off('e', second) // removed during emit: still runs this time
    emitter.on('e', late) // added during emit: doesn't run this time
  })
  emitter.on('e', second)
  emitter.emit('e')
  expect(calls).toEqual(['first', 'second'])
})

test('errors in listeners propagate', () => {
  const emitter = new EventEmitter()
  emitter.on('boom', () => {
    throw new Error('listener failed')
  })
  expect(() => emitter.emit('boom')).toThrow('listener failed')
})
