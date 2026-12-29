---
title: Ten Months of a Computational Design Study Group
tags: [Python, Grasshopper, Rhino, Dynamo, Study group]
summary: How a weekend Python book club grew into Grasshopper problem solving, code for real work, and a component challenge.
---

This is a record of a computational design study group that met on weekends from August 2022 to May 2023. It builds on what I put together for Code for Design Night #01 on May 27, 2023, and follows what we studied, where we got stuck and how we changed our approach.

![August 2022 to May 2023: weekend group sessions (top) and weekday self-study (bottom)](01-timeline.png)

## August: four people open a Python book

On August 4, people who had been talking in an open chat room formed a study group. Two worked in architectural design, one in architectural engineering, and one in interiors and planning.

At our first meeting on August 13 we chose a beginner's Python textbook. We split it up by its table of contents and met once a week to review and present. On weekdays we studied alone and posted time-stamped photos as proof.

![Weekday study photos, August to October 2022](02-self-study.jpg)

In the first week I presented the basics of Grasshopper. One line from the slides:

> Grasshopper doesn't call for a creative mind. It's a question of how logically you can break down the steps of solving a problem.

A railing is a good example. Divide a curve at even intervals, raise a vertical line at each point, then give the lines thickness. Once it's broken down this way, changing the curve gives you a straight, curved or circular railing.

![Week 1 slide: making a railing](03-railing-slide.png)

## September: "What are we even doing?"

After a little over a month of theory, it was hard to see any link to our work in architecture. We kept asking ourselves, "What are we even doing?" and "Do I want to become an engineer?"

So from September 24 we followed a Rhino Python book and built geometry with code inside Rhino. Code that had only printed numbers began to draw shapes, and that's when I saw what coding was good for.

**A surface from a few points.** Put coordinates in tuples, collect them in a list, and you have a curve. Join two curves and you have a surface.

![AddInterpCurve draws the curves and AddLoftSrf makes the surface](04-curve-loft.png)

**A hundred circles from a loop.** Two nested loops make a grid, and using `i` and `j` in the radius changes the size by position.

![One hundred circles from two nested loops](05-circle-loop.png)

**Ten thousand random points.** Something you could never do by hand takes eight lines of code.

![Ten thousand points scattered in a cube with random.uniform](06-random-points.png)

What I learned from preparing these slides is that **strategy** matters more than commands. You get used to a language quickly once you know a few commands. Being able to plan the steps that produce a form matters far more, and that only grows with repeated practice.

## October: the limits of studying syntax together

We met to solve coding exercises from sites like Baekjoon and Codeit and shared our results: sums of multiples, divisors, the Fibonacci sequence and multiplication tables, all with `while` and `if`.

But the meetings became a formality. We studied alone, posted our proof, then met only to talk about how useful studying was. Learning Python together in person had reached its limit.

## November–December: Grasshopper against the clock

We felt we had the Python basics, so from November 26 we changed the format: solve Grasshopper problems within a set time, then compare solutions. We also set new rules.

- Solve for one hour on arrival, then spend an hour sharing how each of us did it.
- Only problems revealed that day. No studying ahead.
- More than 20 minutes late and you can't join, since there isn't enough time left to solve anything.
- Finish each week's problems that week.

Problems included repeating shapes, sizing circles by the brightness of an image, and building data trees.

![Modules placed on a grid, each slightly different](07-pyramid-grid.png)

### One problem, three solutions

On December 10 the problem was to sort 700 random points in a 72 mm square by their distance from the origin, with limits at radius 50, 60 and 80.

1. **With components**: build the conditions with `Smaller Than` and `Larger Than`, then filter with `Cull Pattern`. It works, but the wires get messy.
2. **With Python**: make four empty lists and sort points into them with `if`, `elif` and `else`. The conditions are easy to read.
3. **With solids**: make a solid for each zone and use `Point in Breps` to test which points are inside.

![The Python solution. D is the distance from the origin and P is the point](08-points-python.png)

![Points sorted into four groups by distance](09-points-result.png)

The Python version failed at first. With `for i in D`, `i` holds a **distance** rather than an index, so the code asks for something like `D[1.42]`. To use an index, pass the length of the list to `range()`.

## January: a crisis

The format wore thin again. With no end date, things dragged on. Many of us stopped studying on weekdays and only worked on meeting days, and progress felt slow.

What matters most is **everyday study habits**, and there is no substitute for putting in the hours.

## February: splitting weekdays and weekends

On February 26 we asked ChatGPT how to study. It suggested YouTube tutorials and PDF guides, and we divided things up from there.

- **Weekdays**: each person picks an interest, studies with YouTube tutorials and McNeel's Rhino Python PDF, and posts proof. Materials go in a shared spreadsheet.
- **Weekends**: keep solving Grasshopper problems together.

![Arrange points in a circle and connect inner and outer points in turn](10-star-problem.png)

![Pick only the surface pieces that touch the band in the middle](11-surface-problem.png)

## March: it starts to make sense

On March 21 we bought a book of 100 Python problems together. It was written for middle and high school students, which suited people without a computer science background. I also went back to our first textbook, and ideas I had missed before now made sense.

The Saturday problems continued.

![Pattern problems from the Saturday sessions](12-pattern-problems.png)

### The turning point

It was **using code in my own job**. The Python I had learned in Rhino worked the same way in Dynamo for Revit. The code below tells floors, columns and beams apart by a word in the name.

![Sorting element types with a Dynamo Python Script](13-dynamo-python.png)

Seeing one language work in both programs, I felt this might be what people mean by studying the things that don't change.

We practiced loops again in Dynamo. The same points can go into one flat list or into lists nested by level, and the structure of the result is different. An empty value (`null`) in the middle stops the code, but with `try` and `except` the rest keeps running.

![Left: everything in one list. Right: grouped by x, y and z](14-flatten-grouped.png)

## April: putting it to work

On weekdays we each studied what we wanted on YouTube and Udemy and posted proof.

![Weekday study result: a wall whose bricks rotate little by little](15-brick-wall.png)

At work, a Dynamo algorithm that had grown far too long was cut down with a Python Script. Groups of nodes that had been copied again and again became a single piece of code. It was part of my research into [BIM review report automation](#/projects/bim-report-automation).

![The long node groups on the left, reduced with a Python Script to the version on the right](16-dynamo-simplified.png)

## May: a study journal and a component challenge

### Writing solutions down

Solved problems went into a study journal on a blog. The staircase below comes from grouping cells at the same distance and giving each group a height. The journal compares four ways to do it.

![Cells grouped by distance, with a height for each group](17-stairs.png)

The key is the Sets components. `Delete Consecutive` removes repeated distances, and `Member Index` groups the cells that share a value.

![Grouping equal values with Delete Consecutive and Member Index](18-member-index.png)

### Rebuilding components in code

I went back to C# and found it wasn't so different from Python. That led to a **component challenge**: rebuilding basic Grasshopper components in both Python and C#. The gray ones are the originals, with the rebuilt versions below. `Range` is still red because it was unfinished.

![Rebuilding AddPoint, Line, Length, Series and more in Python and C#](19-component-challenge.png)

The challenge was written up in Notion in the order **computational thinking → logic → code**. Once you understand the circle, the rest are small changes.

| Shape | Idea |
|---|---|
| Circle | Points that divide the circumference (2π) into n parts |
| Arc | Divide the circumference into 360 and stop at the angle you want |
| Helix | Raise z by a fixed amount with each point |
| Cone | Stack circles and shrink them toward the top |

![Notes on the circle, arc, helix and cone (in Korean)](20-circle-to-cone.png)

Here is the helix. Set `z` to 0 and it becomes an arc or a circle.

```python
import rhinoscriptsyntax as rs
import math

pts = []
r = (math.pi * 2) / 360

for i in range(angle):
    x = math.cos(r * i) * scale
    y = math.sin(r * i) * scale
    z = i * zScale
    pts.append(rs.AddPoint(x, y, z))

a = pts
```

## Feedback on the ten months

On May 11 we visited Open NJS-Lab, shared our work and got feedback.

- What the study group had built was **computational thinking**.
- Ten months is a little long. **A concrete goal and a clear end point** work better.
- It's time for the next step, coding: rebuild Grasshopper components in Python, or convert whole algorithms.
- Once Python syntax is comfortable, study a typed language.
- After that, work toward generalizing code and turning it into libraries.

## Where to go next

- **Keep records.** They help with sharing and feedback, review, a portfolio and motivation. Collect work by topic in one file, and write it up in Notion and on a blog.
- **Rebuild a single component in both Python and C#.**
- **Solve problems from real work.** Revit and Rhino take Python and C#, and SketchUp takes Ruby.
- **Teach someone else.** Run regular group sessions and turn the notes into a book.
