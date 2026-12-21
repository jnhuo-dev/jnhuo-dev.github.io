---
title: BIM Review Report Automation
summary: An automated workflow that goes from Revit parameter input all the way to a review report (PPT).
type: Automation research
captions:
  cover.jpg: The old workflow and the automated workflow
  image-01.jpg: Results 01–03 — review data in Excel, a 3D view per reviewed element, 3D view images
  image-02.jpg: Result 04 — generated review report, and the extra tools E2P · P2E · CSN
---

Before, reviewers marked problem elements in Revit with revision clouds, then each person searched for those elements and wrote their own PPT review report, and someone collected everything into an Excel list again. Review items were hard to manage and had to be marked separately, so human error crept in easily.

In the new workflow, you only enter parameters such as the review comment, review round and reference drawing number on the element that has an issue. The algorithm handles the rest.

1. Combine the parameters into a review report list (Excel). Conditional rules also tag the review type and priority.
2. Create a 3D view for each reviewed element, named with its review round, parameter values, family name, level and ID.
3. Export the 3D views as images. A view template can show only the reviewed elements in red.
4. An executable built with Python (pandas) gathers the text and images and produces a PPT in the report format in one go.

## Extra tools

- **E2P** (Excel to PPT) — generates the review report PPT from Excel data exported by Dynamo
- **P2E** (PPT to Excel) — builds the Excel list from a finished, edited review report PPT
- **CSN** — automatically renumbers review items, removing the manual edits that used to follow every number change

[JHSLab Add-in](#/projects/jhslab-addin) brings this workflow inside Revit so it is easier to use in real projects.
