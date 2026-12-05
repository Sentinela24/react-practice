# 10 · Algorithm warm-ups

**Topics:** hash maps, stacks, two pointers, sliding window, Big-O · **Time:** 35 min

These are the kind of tasks in TestGorilla's language-agnostic coding tests. Implement each function in `algorithms.js`. Some tests use large inputs, so an O(n²) solution may time out where O(n) is expected.

## `isBalanced(str)`

Returns `true` if every bracket `()`, `[]`, `{}` in `str` is closed by the matching type, in the right order. Other characters are ignored.
`isBalanced('{[a](b)}')` is `true`, `isBalanced('([)]')` is `false`.

## `twoSum(nums, target)`

Returns the indexes `[i, j]` (with `i < j`) of the two numbers that add up to `target`. If there are several pairs, return the one whose **second** index `j` is smallest. If there's none, return `null`. Must be **O(n)**.

## `isAnagram(a, b)`

Returns `true` if `a` and `b` contain the same letters the same number of times, ignoring case, spaces and punctuation (only `a`–`z` and digits count).
`isAnagram('Dormitory', 'Dirty room!')` is `true`.

## `firstUniqueChar(str)`

Returns the first character that appears exactly once in `str`, or `null` if there isn't one. Case-sensitive. `firstUniqueChar('swiss')` is `'w'`.

## `longestUniqueSubstring(str)`

Returns the **length** of the longest substring without repeated characters. `longestUniqueSubstring('abcabcbb')` is `3` (`'abc'`). Must be **O(n)**.

## `mergeIntervals(intervals)`

`intervals` is an array of `[start, end]` pairs in any order. Merge every pair that overlaps or touches (`[1, 3]` and `[3, 5]` become `[1, 5]`) and return the result sorted by start. Don't mutate the input.

Run the tests with `npm test 10-algorithms`.
