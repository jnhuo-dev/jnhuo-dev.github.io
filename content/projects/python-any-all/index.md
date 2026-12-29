---
title: Python any()와 all(), 빈 리스트에서 헷갈리는 것들
category: notes
date: 2023-09-02
tags: [Python, Grasshopper]
summary: "빈 리스트, None, [None]을 any()와 조건문에 넣으면 어떻게 되는지 GhPython에서 확인한 노트."
---

GhPython에서 실행해 본 내용에 설명을 보태 정리했다.

## 빈 리스트로 for문을 돌리면?

오류 없이 그냥 지나간다. 반복할 것이 없으니 한 번도 실행되지 않는다.

```python
for i in []:
    print(i)      # 아무것도 출력되지 않음
```

## any()와 all()에는 반복 가능한 객체만 넣을 수 있다

- `any()`: 하나라도 참이면 `True`
- `all()`: 모두 참이면 `True`

`None`은 반복할 수 없어서 `any()`에 넣으면 오류가 난다. 반면 `if`문에는 `None`을 바로 써도 되고, 거짓으로 처리된다.

```python
any(None)         # TypeError: NoneType is not iterable

if None:
    print("Hello")
else:
    print("Bye")  # Bye
```

## [ ]와 [None]은 같을까?

`any()`에 넣으면 둘 다 `False`라서 같아 보인다. 하지만 **같은 리스트는 아니다.** `[None]`에는 `None`이라는 값이 하나 들어 있다.

| | `[]` | `[None]` |
|---|---|---|
| `any()` | `False` | `False` |
| `all()` | `True` | `False` |
| `len()` | 0 | 1 |
| `if`문에서 | 거짓 | 참 |

빈 리스트인지 확인하려면 `any()` 대신 `if not my_list:`를 쓴다.

## 리스트를 한 줄로 만들어 any()에 넣기

```python
numbers = [1, 2, 3, 4, 5]
j = 3

(n for n in numbers if j + n != 6)   # 소괄호: 제너레이터
[n for n in numbers if j + n != 6]   # 대괄호: 리스트 [1, 2, 4, 5]
```

소괄호로 쓰면 리스트가 아니라 값을 하나씩 꺼내 주는 **제너레이터**가 된다. `any()`에는 둘 다 넣을 수 있다.

## any()는 조건이 아니라 값의 참·거짓을 본다

"리스트에 짝수가 있는가?"를 확인하려면 `any()` 안에 **조건식**을 넣어야 한다.

```python
my_list = [1, 2, 3, 4, 5]

any([i % 2 == 0 for i in my_list])   # [False, True, False, True, False] → True
any([i * 2 for i in my_list])        # [2, 4, 6, 8, 10] → True
any([i * 0 for i in my_list])        # [0, 0, 0, 0, 0] → False
```

아래 두 줄은 짝수를 검사한 것이 아니다. 숫자는 **0이면 거짓, 0이 아니면 참**이라서 나온 결과다.
