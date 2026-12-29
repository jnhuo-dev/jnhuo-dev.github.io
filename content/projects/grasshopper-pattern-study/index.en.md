---
title: "Grasshopper Pattern Exercises: Voronoi, Random, Attractor"
tags: [Grasshopper, Python, Rhino]
summary: Four pattern problems from a study group, plus grouping equal values with components and with Python.
---

Notes on problems from our weekend study group in July 2023. We looked at a reference image and tried to rebuild its pattern.

## 1. Voronoi

Scatter points in a rectangle (`Populate 2D`) and connect them to `Voronoi`. The result depends heavily on whether you use the **R (radius)** input.

![Rectangle → Populate 2D → Voronoi](01-voronoi.png)

![Radius 6: cells never grow past the circle, so round edges remain](02-voronoi-r6.png)

![With no radius, cells fill the whole area](03-voronoi-no-r.png)

**What about 3D?** `Voronoi 3D` has no R input. Create a `Sphere` at each point and keep only the overlap with its cell using `Solid Intersection`, and you get the same effect.

![Intersecting Voronoi 3D cells with spheres](04-voronoi-3d.png)

![Result](05-voronoi-3d-result.png)

## 2. A random pattern that gets denser toward the bottom

We solved this one in two ways.

**With components**: sort the grid's center points by distance to a base line (`Sort List`), shuffle the order a little with `Jitter`, and keep the first 55% with `Sub List`. Points near the base line are more likely to survive.

![Sort → Jitter → Sub List, with the result on the left](06-random-pattern.png)

**With Python**: draw a random number for each point to decide whether it stays. The threshold rises toward the top, so fewer points remain.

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

`strgth` thins out the upper half a little more. The component version fixes the **number** of points that remain, while the Python version gives each point a **probability**.

![The definition reduced to one GhPython component](07-random-python.png)

## 3. Curve attractor

Circles get smaller as they get closer to a curve.

1. Measure the distance from each grid center to the curve (D of `Curve Closest Point`)
2. Find the smallest and largest distances (`Bounds`)
3. Map that range to the radius range you want (`Remap Numbers`, 0.01–0.37)
4. Use the mapped values as radii

The key is `Bounds` → `Remap Numbers`. Raw distances would make circles spill out of the grid, but remapped values always fit their cells.

![Distance → Bounds → Remap Numbers → radius](08-curve-attractor.png)

![Result](09-curve-attractor-result.png)

## 4. Vectors spreading from a point

Use `Vector 2Pt` to get a vector from a base point to each grid point, set its length to 1 with `Unit Vector`, then multiply by the length you want (2.5). Move each point by its vector and draw a line: every point moves the same distance in a different direction. Moving the base point with the `MD Slider` turns the whole field.

![Vector 2Pt → Unit Vector → multiply → Move](10-vector-field.png)

![Result seen from above](11-vector-field-result.png)

## 5. Grouping equal values

**With components**: remove duplicates with `Create Set`, find where each value sits in the original list with `Member Index`, and pull the items out with `List Item`. Each value gets its own branch.

![Create Set → Member Index → List Item](12-sets.png)

**With Python**: remove duplicates and sort, collect equal values into lists, then convert them to a tree.

```python
import Grasshopper as gh

def listToTree(nestedList):
    dt = gh.DataTree[object]()
    for i, l in enumerate(nestedList):
        dt.AddRange(l, gh.Kernel.Data.GH_Path(i))
    return dt

b = sorted(set(x))                          # unique values, ascending
groups = [[j for j in x if j == v] for v in b]
c = listToTree(groups)                      # one branch per value
```

- `set()` returns a **set**, not a dictionary. Both print with curly braces, so they are easy to mix up. A set has no order, so `sorted()` turns it into a sorted list.
- Grasshopper doesn't read a nested Python list as a tree, so it has to be converted to a `DataTree`.
- The component version groups values in **order of first appearance**, the Python version in **ascending order**.

![Thirteen room-use labels sorted into three groups](13-group-python.png)

## What I learned

- Build the smallest module first, then copy it with `Move`, `Array` and `Mirror`. Complex forms become simple.
- The Sets components can group data that share the same value.
