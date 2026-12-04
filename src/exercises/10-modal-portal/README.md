# 10 · Modal with a portal

**Topics:** `createPortal`, global event listeners with cleanup, focus management, accessibility · **Time:** 30 min

Complete `Modal({ isOpen, onClose, title, children })` in `Modal.jsx`.

## Requirements

1. When `isOpen` is `false`, render nothing.
2. When open, render the modal **into `document.body`** with `createPortal`, not inside the parent component's DOM:
   - a backdrop `<div data-testid="modal-backdrop">` containing
   - a `<div role="dialog" aria-modal="true">` whose `aria-labelledby` points to an `<h2>` holding `title`
   - a close button with `aria-label="Close"` as the **first** element inside the dialog, then the `<h2>`, then `children`
3. Call `onClose` when:
   - the Close button is clicked
   - the Escape key is pressed anywhere on the page
   - the backdrop is clicked. Clicks **inside** the dialog must not close it.
4. The Escape listener only exists while the modal is open. After it closes or unmounts, Escape does nothing.
5. **Focus:**
   - when the modal opens, focus moves to the Close button
   - when it closes, focus goes back to whatever was focused before it opened
6. **Focus trap:** while open, Tab from the last focusable element in the dialog goes to the first, and Shift+Tab from the first goes to the last. (Focusable means buttons, links, inputs, selects and textareas that aren't disabled.)

`App` (default export) is already written so you can try it in the browser.

Run the tests with `npm test 10-modal`.
