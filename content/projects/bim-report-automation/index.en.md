---
title: BIM Review Report Automation
summary: An automated workflow that goes from Revit parameter input all the way to a review report (PPT).
type: Automation research
captions:
  cover.png: Enter parameters on the reviewed element, and the review report is generated
  image-01.jpg: Results 01–03 — review data in Excel, a 3D view per reviewed element, 3D view images
  image-02.jpg: Result 04 — generated review report, and the extra tools E2P · P2E · CSN
---

Before, reviewers marked problem elements in Revit with revision clouds, then each person searched for those elements and wrote their own PPT review report, and someone collected everything into an Excel list again. Review items were hard to manage and had to be marked separately, so human error crept in easily. Some items were written up twice and others were missed.

To solve this, I developed an automated report system over three months, from April to June 2023, and kept refining it afterwards.

In the new workflow, you only enter parameters such as the review comment, review round and reference drawing number on the element that has an issue. The algorithm handles the rest.

![The old workflow and the automated workflow](workflow.jpg)

1. Combine the parameters into a review report list (Excel). Conditional rules also tag the review type and priority.
2. Create a 3D view for each reviewed element, named with its review round, parameter values, family name, level and ID.
3. Export the 3D views as images. A view template can show only the reviewed elements in red.
4. An executable built with Python (pandas) gathers the text and images and produces a PPT in the report format in one go.

## How it works

This section is based on the user manual from April 2023. The Dynamo graph has three main functions: creating 3D views of review items, exporting those views as images, and exporting the review list to Excel. Each group is named and color-coded so others can follow it. Groups that are not in use are frozen, so only the step you need runs.

![The full Dynamo graph — sorting review items, filtering by round, creating 3D views, exporting images and Excel](algorithm.png)

### 1. Enter the parameters

On each element to review, enter the review comment, whether to include it in the report, the review round, the reference drawing date, related drawings 1 and 2, and the drawing number. Every later step reads these values.

### 2. A 3D view focused on the reviewed element

The graph places a box with 7,500 mm sides at the center of the element and uses it as the Section Box of the 3D view. Even in a large model, only the element and its surroundings remain visible. A view template is then applied and the reviewed element is turned red.

![The 3D view graph — duplicating the view and applying the template (top), section box and color override (bottom)](view-algorithm.png)

![Automatically created 3D views — the reviewed element is in red](view-result.png)

### 3. An Excel list with the sentences written

The graph combines the building, level, element name and review comment into a full sentence, such as "Review requested: wall (S_PW1_200) on basement level 2 of Building 201 does not match (wall thickness differs)." The drawing number, element ID, priority and review type are filled in as well.

![The review list — before running (top) and after (bottom)](excel-list.png)

### 4. Prepare the drawing images

Drawings for the report are printed to PDF one by one with XiCAD's auto-plot feature, converted to JPG with PDF24, and placed in a set folder.

### 5. Generate the report

Running `ExcelToPPT.exe` places the Excel data, 3D view images and drawing images into a PPT template to produce the review report. Because it is a standalone executable, it also works on computers without Python.

![An automatically generated review report](report-example.png)

## Extra tools

- **E2P** (Excel to PPT) — generates the review report PPT from Excel data exported by Dynamo
- **P2E** (PPT to Excel) — builds the Excel list from a finished, edited review report PPT
- **CSN** — automatically renumbers review items, removing the manual edits that used to follow every number change

## My role and results

- **Fixed duplicate and missing items** — managed review items with review parameters and an author parameter, which made communication more efficient
- **Established a review report system** — separated modeling work from review report work
- **Reduced repetitive work** — identified the repetitive steps in the old workflow and built six programs to handle them, raising productivity
- **Underlying knowledge** — an understanding of the Revit element hierarchy

[JHSLab Add-in](#/projects/jhslab-addin) brings this workflow inside Revit so it is easier to use in real projects.
