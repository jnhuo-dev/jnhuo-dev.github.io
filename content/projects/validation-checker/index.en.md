---
summary: An add-in that catches ID errors and steel beam level errors before exporting to IFC.
type: Revit add-in
role: Personal project
captions:
  cover.jpg: ID Validation Checker (left) and Steel Beam Level Validation Checker (right)
---

When you find an error after exporting a Revit model to IFC, you have to go back into Revit and hunt down the element that caused it. So I built a tool that finds and fixes the two most common errors before the export.

## ID Validation Checker

Finds elements whose parameter values point to Revit IDs that no longer exist. It loads the project's formwork, structural columns, walls, beams and curtain wall elements, checks each element-ID parameter with `Doc.GetElement()`, and lists any element that returns null in a grid view as an error.

## Steel Beam Level Validation Checker

When a regular structural beam is converted to a Steel Fabrication Shape beam, its z Offset is not carried into the IFC viewer, so the beam's Z value looks different in Revit and in the viewer. The tool finds these beams, highlights them in red, and fixes them with a single "Fix level error" button.

In both checks, double-clicking an item in the list selects, isolates and zooms to that element so you can see it in the model right away.
