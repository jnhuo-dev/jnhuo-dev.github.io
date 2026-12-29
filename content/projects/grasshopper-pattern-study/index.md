---
title: "Grasshopper 패턴 연습: 보로노이, 랜덤, 어트랙터"
category: notes
date: 2023-07
tags: [Grasshopper, Python, Rhino]
summary: 스터디에서 푼 패턴 문제 네 개와, 같은 값끼리 묶는 방법을 컴포넌트와 Python으로 정리한 노트.
---

2023년 7월 주말 스터디에서 푼 문제를 정리한 노트. 참고 이미지를 보고 같은 패턴을 만드는 방식이었다.

## 1. Voronoi

사각형 안에 점을 뿌리고(`Populate 2D`) `Voronoi`에 연결한다. 이때 **R(반지름)** 입력을 쓰는지에 따라 결과가 크게 달라진다.

![사각형 → Populate 2D → Voronoi](01-voronoi.png)

![반지름 6: 셀이 원보다 커지지 않아 둥근 모양이 남는다](02-voronoi-r6.png)

![반지름을 넣지 않으면 셀이 빈틈없이 채워진다](03-voronoi-no-r.png)

**3D에서는?** `Voronoi 3D`에는 R 입력이 없다. 같은 점에 `Sphere`를 만들고 `Solid Intersection`으로 셀과 겹치는 부분만 남기면 R을 넣은 것과 같은 효과가 난다.

![Voronoi 3D와 Sphere를 Solid Intersection으로 교차](04-voronoi-3d.png)

![결과](05-voronoi-3d-result.png)

## 2. 아래로 갈수록 빽빽해지는 랜덤 패턴

같은 패턴을 두 가지 방법으로 풀었다.

**컴포넌트로**: 격자의 중심점을 기준선까지의 거리로 정렬(`Sort List`)하고, `Jitter`로 순서를 조금 섞은 뒤, `Sub List`로 앞쪽 55%만 남긴다. 기준선에 가까운 점일수록 많이 살아남는다.

![정렬 → Jitter → Sub List. 왼쪽이 결과](06-random-pattern.png)

**Python으로**: 점마다 난수를 뽑아 남길지 정한다. 위로 갈수록 기준값이 커져서 점이 줄어든다.

```python
import rhinoscriptsyntax as rs
import random

pts = []
for i in range(y):
    for j in range(x):
        pt = rs.AddPoint(j, i, 0)
        if i < y/2:
            strgth = 0
        else:
            strgth = 0.15
        if random.random() > i/(y*2) + strgth:
            pts.append(pt)

a = pts
```

`strgth`는 위쪽 절반에서 점을 더 줄이려고 더한 값이다. 컴포넌트 방식은 남는 **개수**가 정해지고, Python 방식은 점마다 **확률**로 정해진다는 차이가 있다.

![GhPython 컴포넌트 하나로 줄인 정의](07-random-python.png)

## 3. Curve Attractor

곡선에 가까울수록 원이 작아지는 패턴.

1. 격자 중심점에서 곡선까지의 거리를 구한다 (`Curve Closest Point`의 D)
2. 거리의 최솟값과 최댓값을 구한다 (`Bounds`)
3. 그 범위를 원하는 반지름 범위로 바꾼다 (`Remap Numbers`, 0.01~0.37)
4. 바뀐 값을 원의 반지름으로 쓴다

핵심은 `Bounds` → `Remap Numbers`다. 거리를 그대로 반지름에 넣으면 원이 격자를 벗어나지만, 범위를 바꿔 주면 항상 칸 안에 들어온다.

![거리 → Bounds → Remap Numbers → 반지름](08-curve-attractor.png)

![결과](09-curve-attractor-result.png)

## 4. 한 점에서 퍼지는 벡터

`Vector 2Pt`로 기준점에서 각 격자점으로 향하는 벡터를 만들고, `Unit Vector`로 길이를 1로 맞춘 뒤 원하는 길이(2.5)를 곱한다. 이 벡터만큼 점을 옮겨 선으로 이으면 방향만 다르고 이동 거리는 같은 패턴이 된다. `MD Slider`로 기준점을 움직이면 전체 방향이 따라 바뀐다.

![Vector 2Pt → Unit Vector → 길이 곱하기 → Move](10-vector-field.png)

![위에서 본 결과](11-vector-field-result.png)

## 5. 같은 값끼리 묶기

**컴포넌트로**: `Create Set`으로 중복을 없애고, `Member Index`로 각 값이 원래 리스트의 몇 번째에 있는지 찾고, `List Item`으로 꺼낸다. 값마다 가지(branch)가 하나씩 생긴다.

![Create Set → Member Index → List Item](12-sets.png)

**Python으로**: 중복을 없애고 정렬한 뒤, 같은 값끼리 리스트에 담아 트리로 바꾼다.

```python
import Grasshopper as gh

def listToTree(nestedList):
    dt = gh.DataTree[object]()
    for i, l in enumerate(nestedList):
        dt.AddRange(l, gh.Kernel.Data.GH_Path(i))
    return dt

b = sorted(set(x))                          # 중복 없는 값, 오름차순
groups = [[j for j in x if j == v] for v in b]
c = listToTree(groups)                      # 값마다 branch 하나
```

- `set()`의 결과는 딕셔너리가 아니라 **set**이다. 둘 다 중괄호로 표시돼 헷갈리기 쉽다. 순서가 없으니 `sorted()`로 정렬된 리스트를 만든다.
- 중첩 리스트를 그대로 내보내면 Grasshopper가 트리로 읽지 못해서 `DataTree`로 바꿔야 한다.
- 컴포넌트 방식은 **처음 나온 순서**, Python 방식은 **오름차순**으로 묶인다.

![용도 이름 13개를 세 그룹으로 묶은 결과](13-group-python.png)

## 배운 점

- 가장 작은 단위 모듈을 먼저 만들고 `Move`, `Array`, `Mirror`로 복사하면 복잡한 형태도 단순해진다.
- Sets 컴포넌트로 같은 값을 가진 데이터를 그룹으로 묶을 수 있다.
