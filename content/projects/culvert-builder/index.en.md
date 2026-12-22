---
summary: A Revit add-in that builds a box culvert as a 3D model along an alignment.
type: Revit add-in
role: Personal project
captions:
  cover.jpg: The generated model
  image-01.png: Alignment tab — pick a Revit alignment, enter start/end points, or import from Excel
  image-02.png: Cross-section tab — dimension input with cross-section and plan previews
  image-03.jpg: Generated model — twin-cell culvert
  image-04.jpg: Generated model — single-cell culvert
---

Culvert Builder is a Revit add-in for modeling box culverts. Create or import an alignment, enter the section dimensions, and it builds the culvert body and the structures around it as a 3D model along that alignment.

I started it in September 2025, finished it in December, and keep improving it based on requests from real projects.

## What it builds

The menu on the left of the window is the list of members.

- **Main line**: cross-section (culvert body), pavement and channel, lean concrete
- **Other structures**: cutoff walls, parapet walls, brackets, connections

## How it's used

1. **Set the alignment** — choose one of three ways: pick a line object in the Revit project, enter start and end coordinates, or import start and end stations from Excel. The alignment's shape, true length and XY-plane length appear right away.
2. **Enter the section** — height, left and right widths, Z offset, start and end skew (-70° to 70°), haunch dimensions and more. Cross-section and plan previews sit on the right, and clicking an input highlights that dimension in orange in the preview.
3. **Generate** — choose the category to create (e.g. GenericModel) and press "Build entire culvert." Progress and the next step appear in the status bar at the bottom.

## One button gets you a model

If a first-time user faces empty inputs and has to figure out what to enter first, they push back before they even try the tool. So I made it possible to press the generate button without changing a single value and still get a model. You see the result first, then change only the values you need. [Rahmen Builder](#/projects/rahmen-builder) follows the same principle.

I also added things that come up often in practice.

- **Excel export and import** — save your inputs to a file and reuse them on another site.
- **Materials** — set one material for everything; a per-member material takes priority when set.
- **Parameter input** — fill in Comments and Mark for the generated model in advance.

## Code structure

The internals are almost the same as the bridge tool. It uses the same one-way flow of input → spec → reference → members → pipeline, and the interfaces and result formats the two tools share live in a `Shared` folder. How that structure came about is written up in detail in [Rahmen Builder](#/projects/rahmen-builder).
