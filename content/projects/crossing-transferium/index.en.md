---
summary: A team project that designed and analyzed a transfer parking facility around Suseo Station with BIM.
type: BIM design
role: Team project — modeling, rendering, facade design
award: 2019 BIM AWARDS Excellence Prize
captions:
  cover.jpg: View from the plaza — image made with Gemini (AI)
  image-01.jpg: Main view — front of the Suseo Station transfer center
  image-02.jpg: Views A–F — rooftop parking, main entrance, bus stop, underground plaza, outdoor plaza, landscaped area
  image-03.jpg: BIM map, massing study, solar energy analysis, Grasshopper facade
  image-04.jpg: Architectural, structural and MEP design, BIM Server, construction simulation, clash review
  panel.webp: Final panel
---

A public parking facility designed with BIM. Beyond parking, we gathered programs where people can spend time into a single point to reduce wasted space, and proposed a mixed-use transfer hub that links transport facilities of different scales in three dimensions.

The core idea was to achieve IPD through a shared server, planning and executing the project with a Front Loading approach. Architectural, structural and MEP models were merged into one for analysis and simulation.

![Prologue, Front Loading System (IPD), circulation diagram](overview.jpg)

- **Massing study** — got wind roses (speed and frequency) from Revit energy analysis and applied them in Flow Design to decide the massing
- **Solar energy analysis** — calculated a daily average inflow of about 86,444 kWh and used hourly forecasts to control lighting
- **Grasshopper facade** — designed the pattern of the parking facade cladding and wrote a GhPython script for panels that move with the wind
- **Structure and MEP** — ran structural calculations in Robot Structural Analysis and thickened columns where Fz values were high
- **BIM Server** — loaded the model converted to IFC and queried structural, MEP and architectural elements separately
- **Navisworks** — simulated the construction sequence with Timeliner and checked clashes between disciplines with Clash Detective

## Aerial view

The main image at the top and the aerial view below were made with Gemini (Nano Banana). Material textures and the surroundings may differ from the actual design.

![View from above — image made with Gemini (AI)](aerial.jpg)

## My part

This was a team project. I handled images and presentation panels (Illustrator, Photoshop), Revit and Rhino modeling, Lumion rendering, the freeform Grasshopper facade design, and a 3D-printed prototype.
