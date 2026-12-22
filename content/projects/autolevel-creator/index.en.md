---
title: Automatic Level and Plan View Creator for Revit
summary: An add-in that creates Revit levels and plan views in one go from floor data stored on a server.
type: Revit add-in
role: Lead developer (with code review and some edits by colleagues)
captions:
  cover.jpg: Level and view creation window (left) and levels created by the add-in (right)
---

## What I built

A tool that loads a building's floor data from a server and automatically creates and updates Revit levels (the reference heights of floors). The following can all be done in one window.

- Create levels, change their heights, and delete levels that aren't needed
- Create structural, architectural and ceiling plans for levels that don't have them
- Adjust the length of level lines and grid lines to fit the size of the model

## Why I built it

It automates the repetitive work of creating levels and plan views by hand for every floor and matching their names and heights to the drawing information.

## How it's used

1. Choose the site and building, and load the level list from the server.
2. Compare the server list with the current Revit list. Levels to be created, changed or deleted are marked in different colors.
3. If needed, copy, delete or move rows, or edit values.
4. Create the levels in one of two ways.
   - **Elevation**: uses the absolute height of each floor as is
   - **Height**: calculates the other floors from the height of a base floor and the floor-to-floor heights
5. Choose the plan types to create and the view templates (sets of view display settings), then press "평면도 생성" (Create plan views).
6. Enter an extension length to adjust the level lines and grid lines.

## How it was built

These are the problems I ran into and how I solved them.

### When only floor-to-floor heights are available

Starting from the base floor, I added floor-to-floor heights going up and subtracted them going down to calculate every elevation.

### Risk of deleting levels by mistake

The tool first shows the names and number of levels to be deleted, and deletes them only if the user agrees.

### Adjusting level line lengths

I created temporary elevation views in four directions at the center of the model to get the full extent of the elements. The lines are adjusted to that extent plus the extension length, and the temporary views are then deleted.

### View templates tied to specific names

At first, the code looked for templates with fixed names. I later changed it to read the project's templates and let the user choose.

### Changing settings after applying a template

I added an option to apply a template and then detach it, and split the order of steps so that the view classification values are entered after detaching.

### Overall flow

Query the server → compare the two lists → create, update and delete levels → create plan views
