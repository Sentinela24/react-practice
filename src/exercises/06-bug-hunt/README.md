# 06 · Bug hunt: todo list

**Topics:** debugging, state mutation, duplicated state, list keys, controlled vs uncontrolled inputs · **Time:** 20 min

`TodoList.jsx` is "finished", but users report problems. **There are 4 bugs.** Fix them by changing as little as possible. Don't rewrite the component.

## Expected behaviour

1. `TodoList` receives `initialTodos`: an array of `{ id, text, done }`.
2. Typing in the `New todo` input and clicking `Add` (or pressing Enter) adds a todo with the trimmed text and clears the input. Empty text is ignored.
3. Each todo shows a checkbox (its accessible name is the todo's text) that reflects whether it's done. Clicking it toggles done.
4. Each todo has a `Delete <text>` button that removes it.
5. The footer shows how many todos are not done: `1 item left` or `N items left`.
6. The `All` / `Active` / `Completed` buttons filter the list. Filtering never changes any todo.
7. The component never changes the `initialTodos` array it was given.

## Bug reports from users

- "After adding a todo, the array I passed in as `initialTodos` from the parent has changed too."
- "The counter is wrong after I add or delete things."
- "I deleted the first todo and the checkbox tick jumped onto the next one."
- "I clicked Completed to see what I'd finished, and now everything is marked as done!"

Run the tests with `npm test 06-bug`. Before you start, run them once to see which ones fail.
