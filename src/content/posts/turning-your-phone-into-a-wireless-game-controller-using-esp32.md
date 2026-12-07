---
title: "Turning Your Phone into a Wireless Game Controller Using ESP32"
subtitle: "Build a custom mobile steering wheel with tilt controls, accelerator and brake buttons, using ESP32, Wi-Fi and Python to control a PC racing game."
description: "Turn your smartphone into a wireless game controller using ESP32. Build a mobile webpage with tilt steering and touch controls, then use Python to translate ESP32 commands into keyboard inputs for a PC racing game."
date: "2026-12-06"
cover: "/images/guide-to-esp32/cover.png"
series: "guide-to-esp32"
order: 6
tags:
  - "ESP32"
  - "PlatformIO"
  - "VS Code"
  - "Embedded Systems"
  - "Arduino Framework"
  - "Microcontrollers"
  - "Electronics"
  - "Programming"
  - "Game"
draft: true
---

## Introduction

In the previous articles, we explored the ESP32's capabilities, got familiar with its GPIO pins, and set up the development environment using PlatformIO and VS Code. We also started exploring how the ESP32 can communicate over Wi-Fi and interact with other devices.

But learning about these features is one thing; putting them together to build something useful is another.

So, for this project, let's turn a smartphone into a wireless game controller!

The idea is simple: use your phone as a steering wheel, tilting it left or right to control a racing game running on your laptop. We'll also add on-screen buttons for acceleration, braking, and other in-game actions.

To make this work, the phone will communicate with an ESP32 over Wi-Fi. The ESP32 will then relay the received commands to the laptop over USB serial, where a Python script will translate them into keyboard inputs that the game can understand.

Along the way, we'll bring together several concepts from the earlier articles—Wi-Fi communication, web servers, serial communication, and a little Python—to build something interactive.

Let's get started!

## Stage 1: Make the Phone Behave Like a Steering Sensor

Before connecting the ESP32 or writing the Python script, I wanted to verify one thing: can we reliably use a smartphone's motion sensors to detect its tilt and turn that movement into steering input?

Initially, I had planned to handle the entire controller through the ESP32. But before getting into that, I decided to test the phone's motion sensing independently.

For this, I created a small web-based test page:

**[Motion Controller Test – SiliconPen](https://rishi-srivastavaece.github.io/motion-controller-test/)**

You can open it on your smartphone and try it yourself. The page allows you to enable the motion sensor, calibrate the neutral position, and adjust the sensitivity and dead zone while observing the steering readings in real time.

### Testing the motion sensor

1. Open the test page on your smartphone.
2. Tap **Enable Motion Sensor** and grant the required permission if prompted.
3. Hold your phone in the orientation you intend to use as the neutral steering position.
4. Tap **Calibrate Neutral**. This establishes the current position as the reference point.
5. Slowly tilt your phone left and right. Observe how the steering angle and steering indicator respond.

You can also experiment with the **Sensitivity** and **Dead Zone** controls.

- **Sensitivity:** Determines how strongly the steering input responds to a given tilt.
- **Dead Zone:** Ignores small movements around the calibrated neutral position. This helps prevent unintended steering caused by tiny movements or sensor fluctuations.

The objective here is to get a predictable response: tilting left should produce left steering, tilting right should produce right steering, and returning the phone to its calibrated position should bring the steering input back to neutral.

Once this behaviour is working as expected, we have verified the first part of our controller. We can now move on to connecting the phone's input to the ESP32.
