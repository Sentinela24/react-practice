# 09 · Predict the output

**Topics:** event loop, microtasks vs macrotasks, `async`/`await`, scope, closures, `this`, hoisting, coercion, references · **Time:** 20 min

Multiple-choice tests love "what does this log?" questions. For each snippet below, **work out the answer without running it**, then write it in `answers.js`.

Each answer is an array with **one string per `console.log` call**, written exactly as it would print. A `console.log` with several arguments prints them separated by a space, so `console.log(2, 1)` is `'2 1'`. An empty string prints as `''`. Assume every snippet runs on its own **inside an ES module**, which means strict mode and a top-level `this` of `undefined`.

## q1: event loop

```js
console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve().then(() => console.log('C'))
queueMicrotask(() => console.log('D'))
console.log('E')
```

## q2: async/await order

```js
async function run() {
  console.log('1')
  await null
  console.log('2')
}
console.log('3')
run()
Promise.resolve().then(() => console.log('4'))
console.log('5')
```

## q3: var vs let in loops

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j))
```

## q4: this

```js
const user = {
  name: 'Ana',
  regular() {
    return this?.name
  },
  arrow: () => this?.name,
  delayed() {
    return [1].map(() => this.name)[0]
  },
}
const detached = user.regular
console.log(user.regular())
console.log(user.arrow())
console.log(user.delayed())
console.log(detached())
```

## q5: closures

```js
function makeCounter() {
  let count = 0
  return { inc: () => ++count, get: () => count }
}
const a = makeCounter()
const b = makeCounter()
a.inc()
a.inc()
b.inc()
console.log(a.get(), b.get())
```

## q6: hoisting and the temporal dead zone

```js
console.log(typeof hoisted)
console.log(typeof notYet)
function hoisted() {}
var notYet = 1
try {
  console.log(blocked)
} catch (e) {
  console.log(e.name)
}
let blocked = 2
```

## q7: coercion and equality

```js
console.log([] + [])
console.log(1 + '2')
console.log('5' - 2)
console.log(null == undefined)
console.log(null === undefined)
console.log(NaN === NaN)
console.log(0.1 + 0.2 === 0.3)
console.log(typeof null)
```

## q8: references

```js
const a = { n: 1 }
const b = a
b.n = 2
let c = 1
let d = c
d = 2
const arr = [3, 1, 2]
const sorted = arr.sort()
console.log(a.n, c)
console.log(arr === sorted, arr.join())
```

Run the tests with `npm test 09-predict`. Don't open `answers.test.js` before you're done: it contains the expected answers. The solution file explains every answer.
