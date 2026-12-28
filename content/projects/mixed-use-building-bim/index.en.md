---
title: Mixed-Use Building BIM Modeling
summary: A BIL40 BIM model of a mixed-use building, used to review the construction drawings before work began. Ten review reports identified about 350 errors, clashes, omissions and discrepancies.
type: Architectural BIM
role: Structural BIM, window and door families, applied review report and room ID automation
captions:
  cover.png: The full model — building and surrounding site
  image-01.png: Plan views — the model cut floor by floor
  image-02.png: Sections — the model cut at different positions
---

A mixed-use building BIM project carried out at BIL40 (Building Information Level 40, a Korean BIM detail standard). The main goal was to improve the quality of the construction drawings before work began on site.

## My part

The model was divided into architecture, structure and envelope. I mainly worked on the structural BIM and the window and door families.

## Drawing review results

We submitted ten review reports in total and used BIM to find about 350 drawing errors, clashes, omissions and discrepancies.

Each report entry lists the related drawings, the location, the review comment and the action taken, alongside the drawing and a Revit 3D view of the spot. Below are some of the clashes that were found and followed through to a fix (reports in Korean).

**Sump pits and structure, 1st floor**: The sump pits (500×500) clashed with structural members, so we asked for their position and height to be reviewed. Their height was adjusted to clear the structure.

![Review report: sump pits clashing with structural members](review-sump.jpg)

**Curtain wall and interior walls, 2nd floor**: The curtain wall clashed with the walls at three points. It was settled by detailing the drywall with a jog at the junction.

![Review report: curtain wall clashing with walls](review-curtain-wall.jpg)

**Stairwell door and floor, 5th floor**: A 2,200 mm high door (FSD-2) clashed with the stairwell floor. It was changed to FSD-2A, which is 2,100 mm high, and the clash was gone.

![Review report: stairwell door clashing with the floor](review-stair-door.jpg)

**Curtain wall window and core, 10th floor**: A projected window in the curtain wall clashed with the building core, and the window was moved.

![Review report: projected window clashing with the core](review-window-core.jpg)

## Automation used on the project

Two algorithms I had built were put to use on this project.

- **Review report automation** — enter review comments as parameters, and the workflow carries them through to a finished report. See [BIM Review Report Automation](#/projects/bim-report-automation).
- **Room ID generation** — creates an ID for each room automatically. The same feature is also in the [JHSLab Add-in](#/projects/jhslab-addin) as the room ID generator.
