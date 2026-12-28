---
title: Revit Quantity Takeoff Utility (Classification, Volume Totals, Excel Export)
summary: An add-in feature that classifies Revit model elements by name and parameter conditions, totals volume by member, checks for omissions and double counting, and exports an Excel quantity table.
type: Revit add-in
role: Designed and developed the quantity takeoff feature within an in-house civil BIM add-in team project; produced the user manual, training materials and demo video; ran in-house training
captions:
  cover.png: "Concept diagram: rigid-frame bridge members sorted by type and totaled by volume. From top to bottom, the table lists slab, approach slabs, pavement (bridge), pavement (culvert), other members and the total. Figures come from the exported Excel summary sheet; the total also covers the culvert and other elements in the same model"
---

## What I built

A feature that picks out concrete members in a Revit model and compiles their volumes (㎥) into a quantity table.

- It reads the model once, then collects only the elements that match the user's conditions (e.g. "family name contains '슬래브' (slab)") into a sheet.
- Within a sheet, elements are grouped again by part of their name (trimming the start or end, or splitting on `_`), with a count and volume subtotal for each group.
- Elements that don't land in any sheet are listed separately as "unclassified," so you can check that no member was missed.
- Results are exported to an Excel file with a summary sheet, a detail sheet for each sheet, and an unclassified sheet.
- Classification conditions for four structure types (culverts, rigid-frame bridges, tunnels and bridges) are built in as templates, ready to use once selected.

## Why I built it

- Our add-in creates a separate family for every element it models (e.g. 슬래브_본체-1, -2, …). Grouping members of the same kind therefore means filtering on *part* of the family name.
- Revit's built-in schedules can only filter the family field by "equals / does not equal," so grouping by part of a name was practically impossible.
- Schedules also made it hard to check whether any element was missing or had been counted twice.
- I first considered adding classification tags while the model was being created. But that meant changing every modeling feature, and it couldn't be applied to existing models, so I switched to filtering the finished model afterwards.

## How it's used

1. **Open the window** — press "수량산출" (Quantity Takeoff) on the ribbon.
2. **① Scan** — read the current model, or just the selected elements.
3. **② Categories** — check the categories to include (e.g. Generic Models).
4. **③ Add sheets** — set filter conditions (AND) and grouping rules for each sheet. Sheets further left take priority; elements already taken by another sheet are shown in gray and left out of the subtotal. Choosing culvert, rigid-frame bridge, tunnel or bridge from the template menu fills in the sheets automatically.
5. **④ Apply** — the results tab shows a table and subtotal for each group. Double-clicking a row selects that element in Revit.
6. **Check unclassified** — expand "미분류" (Unclassified) to make sure nothing was missed.
7. **⑤ Export to Excel** — saves a file with the summary, per-sheet detail and unclassified sheets.

Settings you use often can be saved and loaded again in other projects.

![The template menu and sheet settings. Elements with "슬래브" (slab) in the family name are grouped by the second piece of the name when split on "_"](image-01.png)

![Results tab of the "슬래브" (slab) sheet — volumes and subtotal for the 5 elements with "슬래브" in their name, with 125 unclassified elements listed below](image-03.png)

![The summary sheet of the exported Excel file: count and volume by sheet and group, the total, and unclassified elements in one table](image-02.png)

## How it was built

These are the problems I ran into and how I solved them.

### Schedules couldn't filter the way I needed

Instead of using the schedule API, I read the model once into an in-memory snapshot, then filter and group directly on that. As a result, the model file is never changed.

### Loading a template silently reset conditions to defaults

The template files stored operators under their Korean display names, so the program failed to parse them and fell back to the default. I changed the templates to use the English names from the code.

### Using a template on another model cleared every category checkbox

Category names differ from model to model. I left categories empty in the templates and let the user choose.

### Tunnel members are named by the user

For [culverts](#/projects/culvert-builder), [rigid-frame bridges](#/projects/rahmen-builder) and bridges, the program generates the names, so filtering by name works. Tunnel names differ by project. Instead of names, I used dedicated parameters that only rock bolts and grouting have.

### Conditions on parameters missing from the model disappeared

The sheet then became an unconditional "take everything" sheet, which broke the unclassified check. I prevented this by adding a baseline condition on a built-in field that every model has (e.g. volume has a value).

### The "㎥" in the volume field name is a single special character

Writing it as "m³" (m plus a superscript 3) means the field isn't found. I made the templates use exactly the same character.

### Only the Korean text in the training slides used a different font

Even with Pretendard set, the Korean font slot inside the PPT file was still Malgun Gothic. I fixed it by editing that slot in the file's internal XML.
