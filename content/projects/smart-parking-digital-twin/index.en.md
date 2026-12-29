---
title: Smart Parking Digital Twin
summary: A digital twin that reads light sensors in a 3D-printed parking lot model through Arduino and shows which spaces are taken in Unreal Engine in real time.
type: Digital twin · Competition
role: All production work — modeling, 3D printing, Arduino circuit and code, Unreal Engine Blueprints, demo video
award: CDE DX Awards 2020, Encouragement Prize
captions:
  cover.png: Concept — a car placed on the model also appears in the same space of the digital parking lot
links:
  Demo video: https://www.youtube.com/watch?v=bftu3PV_Dqo
---

I made this as a final project for a 3D building information technology course in the fall semester of 2020, and it won the Encouragement Prize in the CDE content category of CDE DX Awards 2020, held by the Korean Society of CDE. Its Korean title translates as "A digital twin for checking parking information in real time for smart parking management".

To stop drivers from circling a parking lot, they need to know right away which spaces are empty. I built a small model to stand in for a real parking lot and made its state appear in a digital parking lot.

## How it works

Placing a car in an empty space on the model makes an orange car appear in the same space on screen, and removing it makes the car disappear. The LEDs on the model change too: they are on for empty spaces and off for taken ones. For the demo, the sensor of one space was connected to Unreal Engine.

![Car placed (left) and removed (right) — the orange car on screen and the LED on the model change together](demo-model.jpg)

![Full setup — the parking lot model wired to Arduino (front) and the Unreal Engine screens (back)](final.jpg)

## Overall flow

One Rhino model was used in two ways. Exported as STL, it was 3D printed and became the physical parking lot. Exported as FBX, it was brought into Unreal Engine and became the digital one. Arduino connects the two.

![One Rhino model splits into a physical model and a digital parking lot, joined again through Arduino](workflow.png)

## Making the model

The base, parking lines and cars were printed as separate parts and then assembled. The base has holes for the sensors at each parking space.

![Rhino model (left) and the parts split for printing (right)](modeling.jpg)

![Assembled model (left) and the model wired to Arduino (right)](model-arduino.jpg)

## Detecting parked cars

Light sensors sit under the parking spaces. A covered sensor means a car is parked, and an uncovered one means the space is empty. I tested a sensor on a breadboard, covering it by hand to check that the LED turned off.

![Light sensor test — before (left) and after (right) covering the sensor](sensor-test.jpg)

Arduino reads the sensor value, adjusts the LED brightness, and sends the same value to the serial port every 0.1 seconds. This is the core of the code.

```cpp
sensorValue = analogRead(analogInPin);
analogWrite(led, 255 - sensorValue / 4);
Serial.print(sensorValue);
Serial.print("\n");
delay(100);
```

## Connecting to Unreal Engine

The UE4Duino plugin lets Unreal Engine recognize Arduino, and the behavior was written in Blueprints.

The serial port opens when the program starts and closes when it ends.

![Blueprint — opening and closing the serial port](blueprint-serial.jpg)

While running, it keeps reading the sensor value and compares it with a threshold. At or above the threshold, the car stays in place; otherwise it moves below the floor, out of sight.

![Blueprint — comparing the sensor value with a threshold and moving the car](blueprint-tick.jpg)

## Production time

It took about four days: one for modeling and printing, one for assembly and Arduino wiring, and two for the Blueprints.

## Where it could go

With live parking data, the app could also show the number of empty spaces, the space nearest the entrance, directions and congestion. The proposal also suggested showing pedestrians and moving cars to help manage safety.
