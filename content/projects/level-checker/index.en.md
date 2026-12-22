---
title: Improving a Revit Tool for Checking Elements by Level
summary: Improvements to a Revit add-in that shows only the elements on a floor when you double-click it.
type: Revit add-in
role: Improved existing features (team project; colleagues handled the original development and later performance work)
captions:
  cover.jpg: The Level Checker window and the result of double-clicking a level and a category
---

## What I built

Level Checker is a tool that finds and shows only the elements matching the floor (level) and element categories you choose. I added and improved the following in an existing tool made by a colleague.

- Buttons for choosing categories all at once (toggle, all, none, invert)
- Checking several rows together with the space bar and clicks
- Determining the floor of elements without level information from their position
- A "구조 서비스 뷰어" (Structural service viewer) option that shows beams and floor slabs with the floor below
- Added structural connection and topography categories

## Why I built it

Some elements have no level information, so it wasn't immediately clear which floor they belonged to. The tool also had to handle cases where the floor stored in Revit differs from the floor you want to view them on, such as wanting to see the beams and slabs of the 3rd floor on the 2nd floor.

## How it's used

1. Check the categories you want to see in the list. The number of elements in each is shown as well.
2. Choose the view options to apply on double-click.
3. Turn on "구조 서비스 뷰어" (Structural service viewer) if needed. It covers only structural and steel elements, and shows beams and slabs one floor below.
4. Double-click a level to apply the view options to the elements on that floor.
5. Double-click a category to apply them to every element of that category, regardless of floor.

## How it was built

These are the problems I ran into and how I solved them.

### Elements without level information

I got the height of the box enclosing the element (its Bounding Box) and checked whether it lies between the selected floor and the one above.

### The top and bottom floors

These have no floor above or below to compare with, so I separated the conditions for the top, bottom and middle floors.

### Which height to judge by

I first used the top face of the element, then switched to the bottom face. After a colleague's changes, the final code uses the center height.

### Categories with zero elements

They are unchecked automatically, and double-clicking them does nothing.

### Order for determining the floor

Check the element's level → if there is none, check the level of its connected parent element → if there is still none, judge by height
