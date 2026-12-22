---
title: Revit Add-in for Automatic Bridge Abutment Modeling
summary: A Revit add-in feature that builds a bridge abutment as a 3D model, member by member, from dimensions you type in or import from Excel.
type: Revit add-in
role: Designed and developed the abutment feature (parts of the UI design used the AI tool Claude; a colleague unified the design of the bridge windows)
captions:
  cover.png: The abutment 3D model generated in Revit
---

## What I built

An abutment is the structure at each end of a bridge that supports the superstructure and holds back the soil behind it. This feature builds a 3D model of the abutment inside Revit from the road centerline (alignment) and the dimensions you enter.

It can create seven kinds of members.

- **Parapet wall (backwall)**: the wall at the top of the abutment that holds back the soil behind it
- **Wall**: the main body of the abutment
- **Bearing seat**: the surface the bearings sit on
- **Bearings**: supports that transfer the weight of the superstructure to the abutment
- **Footing**: the base that supports the abutment
- **Piles**: columns below the footing that carry the load into the ground (solid circular / hollow circular)
- **Wing walls**: walls that hold back the soil on both sides of the abutment (parallel / side-wall / combined type)

You can preview the shape you entered, and dimensions can also be imported from Excel.

## How it's used

1. Pick the abutment to model from the list. Its location and the left and right superelevation are shown with it.
2. Choose whether the abutment is at the start (시점) or the end (종점) of the bridge.
3. Enter dimensions in the tab for each member, or bring in values from Excel with "제원 불러오기" (Import dimensions).
4. Check the shape in the preview.
5. Press "모델링 생성" (Generate model) and the 3D model is created in Revit.

![The parapet wall tab. Enter the section and bracket dimensions on the left and check the shape in the section preview on the right](image-01.png)

## How it was built

I started on June 4, 2026 and finished the main features on June 19. I built the members in this order: parapet wall → wall → footing → piles → bearing seat → bearings → wing walls. These are the problems I ran into and how I solved them.

### Calculating the direction of a skewed abutment

- **Problem**: At first I calculated the skew from a direction that included the road's uphill or downhill slope. But an abutment stands vertically at a single location, so the result was wrong.
- **Solution**: I changed the calculation to use the direction projected onto the horizontal plane.

### Aligning the front face of the abutment

- **Problem**: With a projection at the front (the front bracket), the abutment stuck out past its reference position.
- **Solution**: I moved the whole abutment back by the width of the projection.

### Bearings not being created

- **Problem**: When the bearing seat had a height of 0, the bearings weren't created either.
- **Solution**: I changed it so that bearings are placed on top of the wall even without a bearing seat.

### The initial start/end selection not showing

- **Problem**: When WPF radio buttons used a group name together with two-way binding, the selected state didn't show when the window opened.
- **Solution**: I removed the group name and handled the "only one selected" rule in the ViewModel.
