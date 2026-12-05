# 05 · Array utilities and data transformation

**Topics:** `reduce`, `map`/`filter`, `Map`/`Set`, sorting, not mutating inputs · **Time:** 25 min

Implement the functions in `arrayUtils.js`. None of them may mutate their input.

## `groupBy(items, keyOrFn)`

Returns an object whose keys are group names and whose values are arrays of the items in that group, in their original order. `keyOrFn` is either a property name (`'role'`) or a function that returns the group (`user => user.age >= 18 ? 'adult' : 'minor'`).

## `countBy(items, keyOrFn)`

Like `groupBy`, but each value is the number of items in the group.

## `uniqBy(items, keyOrFn)`

Returns the items with duplicates removed, where two items are duplicates if they have the same key. The **first** item for each key is kept, and the original order is kept.

## `chunk(items, size)`

Splits `items` into arrays of `size` items. The last chunk holds whatever is left. `chunk([1, 2, 3, 4, 5], 2)` is `[[1, 2], [3, 4], [5]]`.

## `summarizeOrders(orders)`

`orders` is an array of `{ customer, items: [{ price, quantity }], status }`.

Return one summary per customer, `{ customer, orders, total }`, where:

- only orders with `status: 'paid'` count
- `orders` is how many paid orders the customer has
- `total` is the sum of `price * quantity` across their paid orders, rounded to 2 decimals (a number, not a string)
- customers with no paid orders are left out
- the result is sorted by `total`, highest first. Ties are sorted by customer name A–Z.

Run the tests with `npm test 05-array`.
