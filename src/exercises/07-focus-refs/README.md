# 07 · Focus and refs

**Topics:** `useRef` for DOM elements, focus management, ref callbacks, keyboard events · **Time:** 25 min

`FocusRefs.jsx` exports two components to complete.

## Part 1: `FocusableInput({ shouldFocus })`

1. Render a single `<input>` with `aria-label="Focusable input"`.
2. If `shouldFocus` is `true` when the component mounts, the input gets focus.
3. If `shouldFocus` later changes from `false` to `true`, the input gets focus at that point.

## Part 2: `PinInput({ length = 4, onComplete })`

A one-time-code input made of `length` boxes.

1. Render `length` inputs, each with `aria-label="Digit 1"`, `"Digit 2"`, … and `maxLength={1}`.
2. Typing a digit (0–9) into a box fills it and moves focus to the next box. On the last box, focus stays put.
3. Any other character is ignored: the box keeps its value.
4. Backspace:
   - in a filled box, clears it and keeps focus there
   - in an empty box, moves focus to the previous box and clears that one
5. Whenever every box is filled, call `onComplete(code)` with the digits joined as a string, e.g. `'4821'`.
6. A `Clear` button empties every box and moves focus to `Digit 1`.

Run the tests with `npm test 07-focus`.
