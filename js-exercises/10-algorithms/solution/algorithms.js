// Stack: push opening brackets; each closing bracket must match the top.
// O(n) time, O(n) space.
export function isBalanced(str) {
  const pairs = { ')': '(', ']': '[', '}': '{' }
  const stack = []
  for (const char of str) {
    if (char === '(' || char === '[' || char === '{') {
      stack.push(char)
    } else if (char in pairs) {
      if (stack.pop() !== pairs[char]) return false
    }
  }
  return stack.length === 0 // leftovers mean something was never closed
}

// Hash map of value -> index seen so far. For each number, check whether its
// complement was already seen. One pass: O(n) instead of O(n²) nested loops.
// Scanning left to right naturally finds the smallest second index first.
export function twoSum(nums, target) {
  const seen = new Map()
  for (let j = 0; j < nums.length; j++) {
    const complement = target - nums[j]
    if (seen.has(complement)) return [seen.get(complement), j]
    if (!seen.has(nums[j])) seen.set(nums[j], j) // keep the earliest index
  }
  return null
}

// Count letters: +1 for each in a, -1 for each in b; anagrams cancel out.
// O(n), unlike sorting both strings, which is O(n log n).
export function isAnagram(a, b) {
  const clean = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
  const x = clean(a)
  const y = clean(b)
  if (x.length !== y.length) return false
  const counts = new Map()
  for (const char of x) counts.set(char, (counts.get(char) ?? 0) + 1)
  for (const char of y) {
    const count = counts.get(char)
    if (!count) return false
    counts.set(char, count - 1)
  }
  return true
}

// Two passes: count everything, then return the first char with count 1.
export function firstUniqueChar(str) {
  const counts = new Map()
  for (const char of str) counts.set(char, (counts.get(char) ?? 0) + 1)
  for (const char of str) if (counts.get(char) === 1) return char
  return null
}

// Sliding window: `start` is the left edge. `lastSeen` stores where each char
// last appeared. When a char repeats INSIDE the window, move start past it.
export function longestUniqueSubstring(str) {
  const lastSeen = new Map()
  let start = 0
  let best = 0
  for (let end = 0; end < str.length; end++) {
    const char = str[end]
    // The >= check matters: in 'abba', the second 'a' was last seen at 0,
    // which is already outside the window, so start must not move back.
    if (lastSeen.has(char) && lastSeen.get(char) >= start) start = lastSeen.get(char) + 1
    lastSeen.set(char, end)
    best = Math.max(best, end - start + 1)
  }
  return best
}

// Sort by start (on a copy), then extend the last merged interval or start a new one.
// O(n log n) because of the sort.
export function mergeIntervals(intervals) {
  const sorted = intervals.toSorted((a, b) => a[0] - b[0])
  const merged = []
  for (const [start, end] of sorted) {
    const last = merged.at(-1)
    if (last && start <= last[1]) {
      last[1] = Math.max(last[1], end) // `last` is our own new array, safe to change
    } else {
      merged.push([start, end])
    }
  }
  return merged
}
