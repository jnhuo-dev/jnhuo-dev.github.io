---
summary: A set of Revit tools that support review report writing and BIM review work.
type: Revit add-in
role: Planning · Development
captions:
  cover.jpg: The JHSLAB ribbon menu — Modeling, Checks, Review report automation, Public Procurement Service
  image-01.jpg: Copy/paste level values, foreground/background toggle, light/dark toggle, grid spacing check, delete empty tags
  image-02.jpg: Masonry and block wall checks, review parameter input window, review number input
  image-03.jpg: Graphic overrides, copy/paste review values, review type selection, room ID generator
---

A Revit add-in that makes automated review report writing ([BIM Review Report Automation](#/projects/bim-report-automation)) easier to use in real projects. I developed it over five months, from November 2023 to March 2024. Everything is written in C# with the Revit API, and features that need a lot of input get a WinForms window. The features are split into four groups on the ribbon.

## Modeling

- **Copy/paste level values** — applies the level-related parameters of the first selected element to the elements selected after it
- **Foreground/background toggle** — switches the foreground/background setting of an inserted DWG like a switch
- **Light/dark toggle** — switches the Revit UI theme (Revit 2024)

## Checks

- **Grid spacing check** — finds places where the spacing between parallel grids is not a whole number
- **Delete empty tags** — finds and deletes tags with empty values in the current view
- **Masonry wall check** — finds walls whose material name contains "masonry" and whose height exceeds 36 times their thickness, and exports their IDs to Excel
- **Block wall check** — finds concrete block walls taller than the limit for their thickness (3.6, 5.4 and 6.8 m for 4, 6 and 8 inch walls) and exports their IDs to Excel

## Review report automation

- **Review parameter input window** and **review type selection** (mismatch, clash, missing, constructability, request for review)
- **Graphic overrides** — shows selected elements in red or resets them to default
- **Copy/paste review values** — applies the review type and comment of the first element to other elements
- **Review number input** — reads an Excel file with "Element ID" and "Drawing review number" columns and writes the numbers into the matching elements

## Public Procurement Service

- **Room ID generator** — generates room IDs from the "Facility classification" value following the PPS *Facility Project BIM Guidelines v2.1*, and flags rooms that are missing a value

## My role and results

- **Improved the review report automation system** — replaced inconvenient parameter entry with WinForms windows
- **Cut time spent on repetitive work** — bundled repeated modeling and other Revit steps into single features
- **Built code compliance checks** — such as height and length limits for masonry walls
- **Kept up with frequent drawing changes** — generated room IDs to the Public Procurement Service standard with an algorithm
- **Underlying knowledge** — an understanding of building regulations
