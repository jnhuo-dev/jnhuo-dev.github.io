---
title: 이미지 픽셀을 읽을 때 마지막 좌표에서 나는 오류
category: notes
date: 2023-12-03
tags: [Python, Grasshopper, .NET]
summary: Bitmap.GetPixel의 좌표는 0부터 시작하므로 이미지의 너비와 높이 값을 그대로 넣으면 범위를 벗어난다.
links:
  Bitmap.GetPixel 문서: https://learn.microsoft.com/en-us/dotnet/api/system.drawing.bitmap.getpixel
---

GhPython에서 이미지를 불러와 일정한 간격으로 색을 읽으려다 만난 오류를 정리한 노트.

## 문제

300 × 198 이미지를 가로 3개, 세로 3개 지점으로 나눠 읽는다고 하자. 간격을 구하는 방법은 두 가지가 떠오른다.

```python
import System

readImage = System.Drawing.Bitmap.FromFile(x)
width = readImage.Width      # 300
height = readImage.Height    # 198
xNum = 3
yNum = 3
```

| 간격 | x좌표 | 결과 |
|---|---|---|
| `width / xNum` | 0, 100, 200 | 오류는 없지만 이미지 끝까지 가지 않는다 |
| `width / (xNum - 1)` | 0, 150, **300** | 끝까지 가지만 `GetPixel`에서 오류가 난다 |

## 이유

픽셀 번호는 **0부터** 시작한다. 너비가 300이면 쓸 수 있는 x좌표는 0~299이고, 300번 픽셀은 없다. Microsoft 문서에도 x가 0보다 작거나 `Width` 이상이면, 또는 y가 0보다 작거나 `Height` 이상이면 `ArgumentOutOfRangeException`이 발생한다고 나와 있다.

리스트의 길이가 3일 때 마지막 인덱스가 2인 것과 같다.

## 해결

이미지 끝까지 고르게 읽으려면 너비가 아니라 **마지막 좌표(`width - 1`)** 를 나눈다. `GetPixel`은 정수를 받으므로 `int()`로 바꿔 준다.

```python
xInterval = (width - 1) / float(xNum - 1)
yInterval = (height - 1) / float(yNum - 1)

for j in range(yNum):
    for i in range(xNum):
        px = int(xInterval * i)      # 0, 149, 299
        py = int(yInterval * j)      # 0, 98, 197
        color = readImage.GetPixel(px, py)
```

`xNum`이나 `yNum`이 1이면 0으로 나누게 되니 2 이상일 때만 쓴다.
