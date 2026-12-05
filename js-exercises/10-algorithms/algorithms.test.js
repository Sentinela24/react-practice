import { describe, expect, test } from 'vitest'

const { isBalanced, twoSum, isAnagram, firstUniqueChar, longestUniqueSubstring, mergeIntervals } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/algorithms.js')
    : await import('./algorithms.js')

describe('isBalanced', () => {
  test.each([
    ['', true],
    ['()', true],
    ['{[a](b)}', true],
    ['fn(a[0], { b: 1 })', true],
    ['([)]', false],
    ['((', false],
    ['())', false],
    [']', false],
  ])('%j -> %s', (input, expected) => {
    expect(isBalanced(input)).toBe(expected)
  })
})

describe('twoSum', () => {
  test('finds the pair', () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1])
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2])
    expect(twoSum([3, 3], 6)).toEqual([0, 1])
  })

  test('returns the pair with the smallest second index', () => {
    expect(twoSum([1, 5, 4, 2, 3], 6)).toEqual([0, 1])
    expect(twoSum([4, 1, 2, 5, 2], 4)).toEqual([2, 4])
  })

  test('returns null when there is no pair', () => {
    expect(twoSum([1, 2, 3], 100)).toBeNull()
    expect(twoSum([], 0)).toBeNull()
  })

  test('is fast on large input', () => {
    // Non-negative evens can't add up to -4, so the only pair is the last two.
    const nums = Array.from({ length: 100_000 }, (_, i) => i * 2)
    nums.push(-1, -3)
    expect(twoSum(nums, -4)).toEqual([nums.length - 2, nums.length - 1])
  }, 1000)
})

describe('isAnagram', () => {
  test.each([
    ['listen', 'silent', true],
    ['Dormitory', 'Dirty room!', true],
    ['abc', 'abd', false],
    ['aab', 'abb', false],
    ['', '', true],
  ])('%j, %j -> %s', (a, b, expected) => {
    expect(isAnagram(a, b)).toBe(expected)
  })
})

describe('firstUniqueChar', () => {
  test.each([
    ['swiss', 'w'],
    ['aabbc', 'c'],
    ['aA', 'a'],
    ['aabb', null],
    ['', null],
  ])('%j -> %j', (input, expected) => {
    expect(firstUniqueChar(input)).toBe(expected)
  })
})

describe('longestUniqueSubstring', () => {
  test.each([
    ['abcabcbb', 3],
    ['bbbbb', 1],
    ['pwwkew', 3],
    ['', 0],
    ['abba', 2],
    ['dvdf', 3],
  ])('%j -> %i', (input, expected) => {
    expect(longestUniqueSubstring(input)).toBe(expected)
  })

  test('is fast on large input', () => {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'
    const str = alphabet.repeat(40_000)
    expect(longestUniqueSubstring(str)).toBe(26)
  }, 1000)
})

describe('mergeIntervals', () => {
  test('merges overlapping and touching intervals, sorted by start', () => {
    expect(
      mergeIntervals([
        [8, 10],
        [1, 3],
        [2, 6],
        [15, 18],
        [10, 12],
      ]),
    ).toEqual([
      [1, 6],
      [8, 12],
      [15, 18],
    ])
  })

  test('contained intervals and edge cases', () => {
    expect(
      mergeIntervals([
        [1, 10],
        [2, 3],
        [4, 5],
      ]),
    ).toEqual([[1, 10]])
    expect(mergeIntervals([])).toEqual([])
    expect(mergeIntervals([[5, 5]])).toEqual([[5, 5]])
  })

  test('does not mutate the input', () => {
    const input = Object.freeze([Object.freeze([3, 4]), Object.freeze([1, 3])])
    expect(mergeIntervals(input)).toEqual([[1, 4]])
  })
})
