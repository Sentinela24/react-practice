export const answers = {
  // Synchronous code runs first (A, E). Then ALL microtasks, in the order they
  // were queued (C from .then, D from queueMicrotask). Only then the next
  // macrotask: the setTimeout callback (B), even with a 0 ms delay.
  q1: ['A', 'E', 'C', 'D', 'B'],

  // '3' logs first. run() starts synchronously and logs '1'. `await` pauses run
  // and queues the rest of it as a microtask. The .then() callback is queued
  // after it. '5' is still synchronous. Then the microtasks run in order: '2', '4'.
  q2: ['3', '1', '5', '2', '4'],

  // `var` is function-scoped: there's ONE `i`, already 3 when the timers fire.
  // `let` creates a new `j` for every iteration, so each callback has its own.
  q3: ['3', '3', '3', '0', '1', '2'],

  // regular(): called as user.regular(), so `this` is user.
  // arrow: arrow functions don't have their own `this`; they use the one where
  //   they were defined, which is the module's top level, so undefined.
  // delayed(): the arrow inside map uses delayed's `this`, which is user.
  // detached(): called without an object, so in strict mode `this` is undefined.
  q4: ['Ana', 'undefined', 'Ana', 'undefined'],

  // Each makeCounter() call creates a separate `count` in its own closure.
  q5: ['2 1'],

  // Function declarations are hoisted with their body. `var` is hoisted but
  // initialised to undefined. `let`/`const` are hoisted too, but reading them
  // before their declaration throws a ReferenceError (the temporal dead zone).
  q6: ['function', 'undefined', 'ReferenceError'],

  // [] + []: both become '' and are concatenated. 1 + '2': + with a string
  // concatenates. '5' - 2: - only works on numbers, so '5' becomes 5.
  // null == undefined is a special case that's true; === compares types too.
  // NaN is never equal to anything, itself included (use Number.isNaN).
  // 0.1 + 0.2 is 0.30000000000000004 in floating point.
  // typeof null is 'object': a famous historical bug kept for compatibility.
  q7: ['', '12', '3', 'true', 'false', 'false', 'false', 'object'],

  // Objects are copied by reference: a and b are the same object.
  // Primitives are copied by value: changing d doesn't change c.
  // sort() sorts IN PLACE and returns the same array (toSorted() returns a copy).
  q8: ['2 1', 'true 1,2,3'],
}
