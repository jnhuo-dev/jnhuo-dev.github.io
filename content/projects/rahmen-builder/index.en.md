---
summary: A Revit add-in that turns a road alignment and section dimensions into a 3D model of a rigid-frame bridge, and the story of rewriting its code structure three times.
type: Revit add-in
role: Personal project
captions:
  cover.jpg: The generated model
  image-01.png: Alignment tab — pick a Revit alignment, enter start/end points, or import from Excel
  image-02.png: Cross-section tab — widths, cross slope and pavement input with cross-section and plan previews
  image-05.jpg: Generated model — single-span bridge
  image-06.jpg: Generated model — two-span bridge

links:
  Video: https://youtu.be/SzTxaLrD29E
---

Rahmen Builder is a Revit add-in for modeling rigid-frame (rahmen) bridges. Enter a road alignment and section dimensions, and it builds a full bridge as a 3D model, from the slab to the wing walls and approach slabs.

I started it in April 2025, and after three rounds of restructuring it reached its current form in December. [Culvert Builder](#/projects/culvert-builder) is built on the same structure.

## What it builds

- **Superstructure**: slab, pavement, barriers
- **Substructure**: abutments, foundations (lean concrete, piles), haunches and brackets, piers
- **Attachments**: wing walls, approach slabs

## How it's used

1. **Set the alignment** — pick a line object in the Revit project, enter start and end coordinates, or import start and end stations from Excel. The alignment's shape and true length appear right away.
2. **Enter the sections** — enter left and right widths and cross slopes, Z offset, start and end skew, pavement thickness and material, then set per-member dimensions in the Abutment, Foundation, Pier, Wing Wall and Approach Slab tabs. Clicking an input highlights that dimension in orange in the preview on the right.
3. **Generate** — choose how to create it (e.g. DirectShape) and press "Build entire bridge." You can also build only the members you need.

Inputs can be exported to and imported from Excel to reuse them on another site.

## One button gets you a model

If a first-time user faces empty inputs and has to figure out what to enter first, they push back before they even try the tool. So I made it possible to press the generate button without changing a single value and still get a model. You see the result first, then change only the values you need.

## How it was built

From here on, this write-up is less about features and more about **how it was built**. Since I started it in April 2025, the code structure has changed three times: a period when every file sat in one folder, a period of splitting files into folders by kind, and today's structure built on MVVM. Each change had the same trigger. The code was getting harder to change, and each time I first asked "why is it hard?"

## A rough start, and starting over

When I was first assigned the rigid-frame bridge work, I didn't know where to begin. I didn't know civil engineering well. I managed to put something together, but it didn't do well in the first review.

Determined to do better, I started over from scratch. This time I didn't jump straight into code. I first worked out the logic in **Rhino and Grasshopper, the tools I was most confident with.** I connected components one by one while checking visually how sections sit along the alignment and what each member is referenced to. Throughout the definition I left notes like "need a utility method for this in C#." Then I translated that tested logic into C# code.

![A rigid-frame bridge model built along curved alignments in Grasshopper](image-03.jpg)

![The Grasshopper definition that holds the bridge generation logic](image-04.jpg)

## Breaking the bridge into members

Looking at the bridge as one lump, I couldn't tell where to start. So before writing any code, I broke it down into members.

- **Superstructure**: slab, pavement, barriers
- **Substructure**: abutments, foundations (lean concrete, piles), piers
- **Attachments**: wing walls, approach slabs

The first commits started with building a single foundation. Once the foundation worked I added the lean concrete, then the piers, then the wing walls. One at a time, moving on only after the previous one came out right.

## Every member was "section + path"

Laying the members side by side, I saw what they shared. Their shapes differ, but almost every member is **a solid made by sweeping a 2D section along a path**. The slab and barriers follow the whole alignment, the abutments sit at the start and end, and the piers sit at given stations.

Once I saw this pattern, the problem changed. Instead of "build eight members," I only had to answer two questions:

1. Can I draw the section correctly?
2. Where, and in which direction, do I place it?

This split later became the backbone of the new structure: code that draws sections (`ProfileFactory`) and code that computes position and direction (`AlignmentBasis`) live apart.

## Tying every value to one alignment

The answer to the second question was in the **alignment**. A line has two end points, and at every position along it there is a tangent that tells you which way it is heading. From that tangent I derived the left and right direction vectors, then used trigonometry to work out the angles and distances that place each member.

So when the alignment gets longer, or a straight line becomes a curve, the position and direction of the members change with it. Instead of fixing coordinates one by one, I **defined a reference and the relationships to it**. This was where I felt I had truly put the idea of parametric modeling into practice.

## When stuck, go to the simplest case

Wing walls were the hardest. They run off the end of the abutment at an angle, and once the wing wall angle, the skew (the angle at which the bridge meets the road), and the start and end points were all tangled together, the results kept pointing the wrong way. Eventually the code was too tangled to move forward, so I went back to an earlier file and started a new branch.

This time I solved one variable at a time.

1. First, get it right only when the wing wall angle is **0°**.
2. Extend to angles **between 0° and 180°** and to **180°**.
3. Finish the **start** wing walls.
4. Apply the same rules to the **end**.

With only one thing changing at a time, I could see exactly what broke when something went wrong. In under a week both the start and end wing walls were working. That's when "shrink a big problem to its simplest case, then add conditions one by one" became a habit.

## First structure: organizing by folder

At first, every file lay flat in a single folder. As the files grew and became hard to find, I split them by kind.

- `Class/`: data classes such as piers and wing walls
- `Library/`: message windows, unit conversion, geometry utilities
- `Extensions/`: extension methods for Revit types

It felt organized, but the limits soon showed. Folders told me **where a file was**, not **who was responsible for what**. As members were added, geometry logic swelled to 1,854 lines in a single `RahmenModel.cs`, and UI logic to 2,247 lines in a single `ViewModel.cs`. Fixing one wing wall meant jumping between both files, and it was hard to predict how far a change would reach.

## MVVM: splitting by direction, not by file

Around then I learned the MVVM pattern while working with WPF. The View only displays, the ViewModel holds the screen's state, and the Model does the real work. The View and ViewModel are connected only through data binding.

I didn't apply it to the bridge right away. If I dressed 2,000+ lines of code in a pattern I had just learned, I wouldn't be able to tell whether a problem came from the pattern or the old code. So I tried it first on a small "batch rename" feature, then on the culvert feature, which has a similar structure. Once I had a feel for it, I came back to the bridge.

The biggest thing MVVM gave me wasn't folder names but **the direction of dependencies**. The View knows only the ViewModel, and the code that builds geometry knows nothing about the screen. Once dependencies flowed one way, where a new file should go answered itself.

## Second structure: one direction from input to model

I kept MVVM as the base and split it into more layers to fit the bridge.

- **View**: the input window. It only shows and receives values.
- **ViewModels**: input values and screen state, split by member.
- **Core**: the input frozen right before generation (`RahmenSpec`), per-member parameters, validation
- **Data**: DTOs and mappers for saving and loading settings
- **Domain**: the alignment reference (`AlignmentBasis`) and the eight members
- **Services**: shared calculations such as section building and alignment extension
- **Pipeline**: calls the members in order and actually creates them in Revit

When you press the generate button, the flow is always the same.

1. **Validate**: check first for values that make the geometry impossible, such as widths and radii.
2. **Snapshot**: copy the screen values into a `RahmenSpec`. Even if the screen changes mid-generation, the result stays stable.
3. **Compute the reference**: calculate the alignment's start and end points, tangents and left/right directions once.
4. **Build members**: make each member's section and stack up its solids.
5. **Place**: create the Revit elements inside a single transaction and report the result in the status bar.

Code that used to be crammed into two files is now spread across 51 files by role.

## Keeping what each part needs to know to a minimum

What I cared about most in the structure was **keeping what each part needs to know as small as possible**.

- **One contract**: every member follows the same interface, `IRahmenComponent`. A name, whether to build it, and a `BuildGeometry` method that returns its geometry are all there is. The pipeline calls them in order without knowing whether it's calling the slab or a wing wall. Adding a member adds just one line to the pipeline.
- **References in one place**: values like tangents and the skew plane used to be mixed into the same class as member-building code, making it hard to trace when each value was computed. Now `AlignmentBasis` computes them once and every member reads from it. Splitting the left/right direction vector by two factors, **whether skew is applied** and **whether cross slope is applied**, reduced it to four combinations. A member just picks the one it needs.
- **Buttons are just combinations**: there is no separate code for the Build All, Cross Section, Abutment, Foundation, Pier and Wing Wall buttons. I made `BuildOptions` with one bit per member, and each button is a combination of those bits.

## Building the new code next to the old

I didn't tear everything down at once. The existing bridge feature was already in use, so I left the old code as it was and built the new structure (`NewRahmen`) beside it.

I moved members over in the same order I first broke the bridge apart: slab and pavement → barriers → abutments → foundations → haunches and brackets → piers → wing walls → piles → approach slabs. Each member had to work in the new structure before I moved to the next, and only after everything was moved did I delete the old folder. I started at the end of October 2025 and finished the switch in December, then dropped `New` from the name to get today's `Rahmen`.

Piles and approach slabs didn't exist in the old code. In the new structure, adding them meant adding one component each.

## Adding features on top of the structure

Once the frame was set, the way I added features changed. When a new request came in, I first decided "which layer does this belong to?"

- **Material input**: I added materials to the per-member parameters and had each component use that value when building its solid. Because the screen and geometry code were separate, I could add it one member at a time: pavement → slab → barriers → abutments → foundations → piers → wing walls.
- **Saving settings**: input values that were scattered across the registry were gathered into one DTO and saved as a JSON file, with export and import added. A mapper between the screen (ViewModel) and the storage format (DTO) means changing one side doesn't touch the other.
- **Isolating failures**: before, an exception in one member stopped every member after it from being built. Now the pipeline runs each member separately, collects failures, and reports them once at the end. Then I split the unit even finer, so if one of four wing walls or one of several piers fails, the rest still get built.
- **What a dimension of 0 means**: entering 0 for a haunch or bracket dimension used to cause an error. Now it means "this shape doesn't exist." I went back and redefined what each input means in design terms.
- **Naming rules**: every generated element gets a name combining member, sub-member, location and sequence number, so quantities can later be identified just by looking at the name.

## Turning bugs into rules

WPF running inside Revit can force-close all of Revit with one small mistake. Once, clicking a radio button shut Revit down instantly. Tracing the cause, I found that WPF's `GroupName` and a derived property in the ViewModel kept updating each other until they hit a StackOverflow.

I didn't stop at fixing that one spot. I set a rule: "don't use `GroupName` on radio buttons; handle mutual exclusion with converters and the ViewModel," and changed every radio group in the bridge feature the same way. Turning a problem you've hit once into a rule for the whole codebase, rather than a single fix, is also part of protecting the structure.

## Working it out myself, testing one step at a time

I started the bridge before AI coding was as established as it is now. I planned it myself, worked through the trigonometry, and drafted the logic in Grasshopper. When I got stuck, I asked an AI in a chat window, pasted the answer into my code, and tested it in Revit through Add-In Manager, one piece at a time.

It may look old-fashioned now, but I enjoyed it the whole way through, and I was truly proud when the model came out right. AI has since changed how I work, and I doubt I could easily build something this way again. That is why this feature, with so much of my own thinking and experience in it, is especially dear to me.

## Looking back

The first goal was "get a bridge to come out." Today's goal is "change one member without shaking the others."

Every move, from folders to MVVM and from MVVM to today's pipeline, had the same trigger: the discomfort of code becoming hard to change. When I didn't just put up with it and asked "why is it hard?", the next structure came into view.

The structure didn't stop at the bridge. The culvert feature uses the same flow (input → spec → reference → members → pipeline), and the interfaces and result formats the two features share live in a `Shared` folder.
