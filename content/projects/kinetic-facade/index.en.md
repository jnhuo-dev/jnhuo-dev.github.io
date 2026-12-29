---
title: Kinetic Facade
summary: A facade model that reads light through Arduino as a number, adjusts it in Dynamo, and sends it back out to motors that open and close its openings.
type: Kinetic facade · Team project
role: Team of three — Grasshopper modeling, 3D printing, assembly
captions:
  cover.png: Concept — the openings close when there is light and open when there is none
links:
  Demo video: https://www.youtube.com/watch?v=n5mfveFfC48
---

This is a facade model whose openings open and close by themselves in response to light. Light from the real world is turned into a number and brought into the computer, the value is adjusted, and the result is sent back out to move motors. The idea was to keep indoor light steady as daylight changes, and so reduce eye strain.

It was made by a team of three. I was in charge of the Grasshopper modeling, 3D printing and assembly.

## From reality to numbers and back

![Light becomes a number, and the number becomes motor movement](workflow.png)

1. **Read**: Arduino turns the light reaching the sensor into a number from 0 to 1023 and sends it to the computer.
2. **Adjust**: Dynamo converts that number into an angle the motor can use.
3. **Write**: The angle goes back to Arduino, the servo motor turns by that amount, and the flaps connected to it by wire move too.

With a computer between the sensor and the motors, light arrives as a number, and the movement is decided by a calculation on it.

## How it works

Shining a phone light closes the openings, and taking it away opens them again. The shadows on the wall show the difference too.

![Openings open without the light (left) and closed under a phone light (right)](demo.jpg)

## Adjusting the value in Dynamo

The Firefly package connects Dynamo and Arduino. Dynamo was not used to work with a Revit model here, but to calculate values between the sensor and the motors.

![Dynamo script — read the sensor value (1), adjust it to an angle (2), write it to the motor (3)](dynamo.png)

On this screen, a sensor value of 133 becomes a motor angle of 47°. The angle is the size of the difference between 180 and the sensor value.

![Breadboard with the light sensor and resistor, and the Arduino Uno](circuit.jpg)

## Modeling

The form of the facade was made in Grasshopper. Regular hexagons are arranged like a honeycomb, with random depths and random opening positions. Changing the number of columns and rows produces a larger surface with the same rules.

![Hexagon pattern made in Grasshopper (left) and the Rhino model with the flap positions marked in blue (right)](modeling.jpg)

## 3D printing and assembly

The model was split to fit the printer's 190×240 mm print area and printed in three runs, taking about 10 hours. The flaps were fitted into the printed body and connected by wire to two servo motors.

![Printed parts (left) and the back of the assembled model with flaps, wire and servo motors (right)](printing.jpg)

## Problems and fixes

- **The motors shook**: Values were recalculated every 20 ms, so the angle kept changing with every small change in light. Extending the interval to 1000 ms reduced the shaking.
- **The two motors moved separately**: They were connected to different GND pins. Joining them to one GND made them move together.
- **The sensor value was unstable**: Connecting a 10kΩ resistor to the light sensor made it stable.
