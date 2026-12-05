import { expect, test } from 'vitest'

const { answers } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/answers.js')
    : await import('./answers.js')

// These were checked by running each snippet in Node as an ES module.
const expected = {
  q1: ['A', 'E', 'C', 'D', 'B'],
  q2: ['3', '1', '5', '2', '4'],
  q3: ['3', '3', '3', '0', '1', '2'],
  q4: ['Ana', 'undefined', 'Ana', 'undefined'],
  q5: ['2 1'],
  q6: ['function', 'undefined', 'ReferenceError'],
  q7: ['', '12', '3', 'true', 'false', 'false', 'false', 'object'],
  q8: ['2 1', 'true 1,2,3'],
}

test.each(Object.keys(expected))('%s', (question) => {
  expect(answers[question]).toEqual(expected[question])
})
