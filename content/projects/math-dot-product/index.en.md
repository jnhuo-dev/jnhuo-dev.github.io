---
title: Using the Dot Product to Find Where a Point Lies
tags: [Math, Vectors, Revit API]
summary: The sign of a dot product alone tells you front/back, left/right, and inside/outside a polygon.
links:
  Notion (Korean): https://app.notion.com/p/43595d5f190d800d907ed70f57db10c8
---

Notes on chapter 2, "Vectors: representing data," of *AI 시대 수학 펀더멘탈* (Math Fundamentals for the AI Era). The previous note is the [introduction](#/projects/math-fundamentals-intro).

## Vectors and points

- The 2D vector (a, b) and the 3D vector (a, b, 0) are different vectors.
- Not every vector starts at the origin, so a vector isn't the same as a point. But every point can be seen as a vector starting at the origin.

## The dot product is a projection

- In components, it's a **weighted sum**: a·b = a₁b₁ + a₂b₂ + …
- Geometrically, drop a perpendicular from one vector onto the other and multiply that length by the other vector's magnitude: a·b = |a||b|cosθ
- An obtuse angle gives a negative value, and a right angle gives 0 since cosθ = 0. **A dot product of 0 means the vectors are perpendicular.**

## Telling position from the sign

**The starting problem (a job interview question)**: given points P and Q on a plane and a third point R, is R to the left or right of the direction P→Q?

The common answer builds the line y = mx + b through P and Q, but that breaks when P and Q are stacked vertically and the slope is undefined. The dot product has no such exception.

Build the vectors: PQ = Q − P, PR = R − P

**① Front/back** — standing at P, facing Q

- PQ·PR > 0 → R is **in front**
- PQ·PR < 0 → R is **behind**
- PQ·PR = 0 → R is **on the line perpendicular to PQ**

**② Left/right**

- Use PQ′, PQ rotated 90° clockwise. In 2D: (x, y) → (y, −x)
- PQ′·PR > 0 → **right**, < 0 → **left**, = 0 → **on the line**
- This equals the negated z value of the 2D cross product PQ × PR. In code, people often just check the sign of the cross product's z (z > 0 means left).

**③ Application: inside/outside a convex polygon** (vertices in clockwise order)

- Apply ② to every edge vector.
- Right of every edge → **inside**; left of any edge → **outside**.
- One zero → on an edge; two zeros → on a vertex.
- Convex polygons only. Concave polygons need other algorithms such as ray casting or winding number.

**④ Key idea: a dot product defines a line**

- The points on the line in ① are the vectors whose dot product with PQ is 0. One vector defines one line.
- Changing c in PQ·x = c gives parallel lines.
- A line in 2D becomes a plane in 3D and a hyperplane in n dimensions.

**Cosine similarity**: cosθ = (a·b) / (|a||b|). Near 1 means similar, 0 means unrelated, near −1 means opposite.

## Q. Are the inner product and the dot product the same?

For real-valued 2D and 3D vectors, **dot product = inner product = scalar product**, all the same calculation. Strictly, though, the inner product is the broader idea and the dot product is its best-known example. If the inner product is "fruit," the dot product is "apple."

- **Inner product**: any operation that is symmetric, linear, and gives a non-negative result with itself
- **Dot product**: the specific formula of multiplying components and adding them up
- Inner products that aren't dot products: weighted inner products, the inner product of functions (∫f(x)g(x)dx, tied to the Fourier transform), and the complex inner product with a conjugate on one side
- "Scalar product" is named for its single-number result. Don't confuse it with **scalar multiplication** (e.g. 3v).

## In practice

- Revit API: `XYZ.DotProduct()`, `XYZ.CrossProduct()`
- RhinoCommon: `Vector3d * Vector3d` (dot product, returns double), `Vector3d.CrossProduct()`
- Grasshopper: the `Dot Product` and `Cross Product` components in the Vector tab
