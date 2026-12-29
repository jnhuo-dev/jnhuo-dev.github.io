---
title: Smart Parking Digital Twin
summary: A digital twin that reads light sensors in a 3D-printed parking lot model through Arduino and shows which spaces are taken in Unreal Engine in real time.
type: Digital twin · Competition
role: Joint entry (2 people) — modeling, 3D printing, Arduino wiring, Unreal Engine Blueprints
award: CDE DX Awards 2020, Encouragement Prize
captions:
  cover.jpg: Finished work — the parking lot model wired to Arduino (front) and the Unreal Engine screens (back)
links:
  Demo video: https://www.youtube.com/watch?v=bftu3PV_Dqo
---

This work was entered in the CDE content category of CDE DX Awards 2020, held by the Korean Society of CDE. Its Korean title translates as "A digital twin for checking parking information in real time for smart parking management".

To stop drivers from circling a parking lot, they need to know right away which spaces are empty. I built a small model to stand in for a real parking lot and made its state appear in a digital parking lot.

## Overall flow

One Rhino model was used in two ways. Exported as STL, it was 3D printed and became the physical parking lot. Exported as FBX, it was brought into Unreal Engine and became the digital one. Arduino connects the two.

![One Rhino model splits into a physical model and a digital parking lot, joined again through Arduino](workflow.png)

## Making the model

The base, parking lines and cars were printed as separate parts and then assembled. The base has holes for the sensors at each parking space.

![Rhino model (left) and the parts split for printing (right)](modeling.jpg)

![Assembled model (left) and the model wired to Arduino (right)](model-arduino.jpg)

## Detecting parked cars

Light sensors sit under the parking spaces. Covering a sensor changes the brightness value it reads, and that value tells whether a car is there. I tested a sensor on a breadboard by covering it by hand.

![Light sensor test — before (left) and after (right) covering the sensor](sensor-test.jpg)

## Connecting to Unreal Engine

The UE4Duino plugin lets Unreal Engine recognize Arduino, and the behavior was written in Blueprints.

The serial port opens when the program starts and closes when it ends.

![Blueprint — opening and closing the serial port](blueprint-serial.jpg)

While running, it keeps reading the sensor value and compares it with a threshold. Depending on the result, an object on screen stays in place or moves down, so the digital parking lot follows the model.

![Blueprint — comparing the sensor value with a threshold and moving the object](blueprint-tick.jpg)

## Production time

It took about four days: one for modeling and printing, one for assembly and Arduino wiring, and two for the Blueprints.

## Where it could go

With live parking data, the app could also show the number of empty spaces, the space nearest the entrance, directions and congestion. The proposal also suggested showing pedestrians and moving cars to help manage safety.
