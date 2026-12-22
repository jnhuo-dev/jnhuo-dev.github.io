---
title: Revit Model Validation Tool (IDs · Steel Beams)
summary: A Revit add-in that finds references to element IDs that don't exist and steel beams whose height shifts when converted to IFC.
type: Revit add-in
role: Lead developer (with code review and some edits by colleagues)
captions:
  cover.jpg: ID Validation Checker (left) and Steel Beam Level Validation Checker (right)
---

## What I built

A checking tool that finds errors in a Revit model before it is exported to IFC (a file format for exchanging models between BIM programs). It has two tabs.

- **Id Checker**: beams, columns, walls, curtain walls and formwork store the IDs of other elements they are connected to. This tab checks whether the elements with those IDs actually exist in the model.
- **Steel Beam Checker**: finds steel beams whose height may shift during IFC conversion, and provides a function to fix the error.

## Why I built it

An ID value can remain even after the connected element has been deleted, and some steel beams came out at a different height in IFC than in Revit. This tool finds such errors before export.

## How it's used

1. Choose the tab to check.
2. Load elements with the "프로젝트 전체" (Entire project) or "현재 뷰" (Current view) button.
3. Elements with errors are shown in pink. Braces (diagonal stiffening members) need to be checked individually, so they are shown in blue.
4. Selecting a row in the list also selects that element in Revit.
5. Fix steel beam errors with "레벨 오류 해결" (Fix level error), then check again with "새로고침" (Refresh).

The check also runs automatically when the IFC export window is opened. If there are errors, a notice appears and the checking window opens.

## How it was built

These are the problems I ran into and how I solved them.

### Several IDs stored in one value

Walls and columns held several IDs in a single field, separated by delimiters. I used a regular expression (a way of finding text patterns) to extract only the numbers and checked them one by one.

### Valid values flagged as errors

Values with a special meaning, such as 0, went into an allow list and are skipped by the check.

### Comparing steel beam heights

I calculated the height in Revit from the level elevation, offset, beam depth and slope using trigonometry. If it differs from the height used for conversion by 10 mm or more, the beam is treated as an error.

### Rotated beams and beams with different reference points

The first formula wasn't enough, so I split the calculation by top, center and bottom reference points and added conditions for rotated beams.

### Fixing the error

I automated the step of switching a beam's workset (a unit for grouping elements) to another value and back again.

### Overall flow

Collect elements → create `ElementInfo` / `SteelBeamInfo` → check during creation → show results in the table
