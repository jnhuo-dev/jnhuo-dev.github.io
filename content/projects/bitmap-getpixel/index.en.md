---
title: The Out-of-Range Error at an Image's Last Pixel
tags: [Python, Grasshopper, .NET]
summary: Bitmap.GetPixel counts from 0, so passing the image's width or height as a coordinate goes out of range.
links:
  Bitmap.GetPixel docs: https://learn.microsoft.com/en-us/dotnet/api/system.drawing.bitmap.getpixel
---

A note on an error I ran into while sampling an image's colors at even intervals in GhPython.

## The problem

Say you want to sample a 300 × 198 image at 3 points across and 3 down. Two ways to get the interval come to mind.

```python
import System

readImage = System.Drawing.Bitmap.FromFile(x)
width = readImage.Width      # 300
height = readImage.Height    # 198
xNum = 3
yNum = 3
```

| Interval | x coordinates | Result |
|---|---|---|
| `width / xNum` | 0, 100, 200 | No error, but never reaches the edge |
| `width / (xNum - 1)` | 0, 150, **300** | Reaches the edge, but `GetPixel` throws an error |

## Why

Pixels are numbered **from 0**. In an image 300 wide, valid x coordinates run from 0 to 299, and there is no pixel 300. Microsoft's docs say `GetPixel` throws `ArgumentOutOfRangeException` when x is less than 0 or at least `Width`, or when y is less than 0 or at least `Height`.

It's the same reason a list of length 3 ends at index 2.

## The fix

To sample evenly all the way to the edge, divide the **last coordinate (`width - 1`)** instead of the width. `GetPixel` takes integers, so convert with `int()`.

```python
xInterval = (width - 1) / float(xNum - 1)
yInterval = (height - 1) / float(yNum - 1)

for j in range(yNum):
    for i in range(xNum):
        px = int(xInterval * i)      # 0, 149, 299
        py = int(yInterval * j)      # 0, 98, 197
        color = readImage.GetPixel(px, py)
```

This divides by zero if `xNum` or `yNum` is 1, so use 2 or more.
