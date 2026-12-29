---
title: Python any(), all() and the Empty List
tags: [Python, Grasshopper]
summary: "What happens when an empty list, None or [None] goes into any() or an if statement, tested in GhPython."
---

Notes from trying things out in GhPython, with some explanation added.

## What if you loop over an empty list?

It passes without an error. There is nothing to repeat, so the body never runs.

```python
for i in []:
    print(i)      # prints nothing
```

## any() and all() only take iterables

- `any()`: `True` if at least one item is truthy
- `all()`: `True` if every item is truthy

`None` can't be iterated, so passing it to `any()` raises an error. An `if` statement accepts `None` directly and treats it as false.

```python
any(None)         # TypeError: NoneType is not iterable

if None:
    print("Hello")
else:
    print("Bye")  # Bye
```

## Are [ ] and [None] the same?

They look the same to `any()`, which returns `False` for both. But **they are not the same list**: `[None]` holds one value, `None`.

| | `[]` | `[None]` |
|---|---|---|
| `any()` | `False` | `False` |
| `all()` | `True` | `False` |
| `len()` | 0 | 1 |
| in an `if` | false | true |

To check for an empty list, use `if not my_list:` instead of `any()`.

## One-line lists inside any()

```python
numbers = [1, 2, 3, 4, 5]
j = 3

(n for n in numbers if j + n != 6)   # parentheses: a generator
[n for n in numbers if j + n != 6]   # brackets: a list, [1, 2, 4, 5]
```

Parentheses give you a **generator**, which hands out values one at a time, rather than a list. `any()` accepts both.

## any() looks at truthiness, not at your condition

To ask "does the list contain an even number?", put a **condition** inside `any()`.

```python
my_list = [1, 2, 3, 4, 5]

any([i % 2 == 0 for i in my_list])   # [False, True, False, True, False] → True
any([i * 2 for i in my_list])        # [2, 4, 6, 8, 10] → True
any([i * 0 for i in my_list])        # [0, 0, 0, 0, 0] → False
```

The last two lines don't test for even numbers. They come out that way because **0 is false and any other number is true**.
