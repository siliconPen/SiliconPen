---
title: "Turning Your Phone into a Wireless Game Controller Using ESP32"
subtitle: "Build a custom mobile steering wheel with tilt controls, accelerator and brake buttons, using ESP32, Wi-Fi and Python to control a PC racing game."
description: "Turn your smartphone into a wireless game controller using ESP32. Build a mobile webpage with tilt steering and touch controls, then use Python to translate ESP32 commands into keyboard inputs for a PC racing game."
date: "2026-12-10"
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
draft: false
---

# Introduction

In the previous articles, we explored the ESP32's capabilities, got familiar with its GPIO pins, and set up the development environment using PlatformIO and VS Code. We also started exploring how the ESP32 can communicate over Wi-Fi and interact with other devices.

**But learning about these features is one thing; putting them together to build something useful is another.**

> So, for this project, let's turn a smartphone into a wireless game controller!

**The idea is simple:** *use your phone as a steering wheel, tilting it left or right to control a racing game running on your laptop. We'll also add on-screen buttons for acceleration, braking, and other in-game actions.*

To make this work, the phone will communicate with an ESP32 over Wi-Fi. The ESP32 will then relay the received commands to the laptop over USB serial, where a Python script will translate them into keyboard inputs that the game can understand.

Along the way, we'll bring together several concepts from the earlier articles—Wi-Fi communication, web servers, serial communication, and a little Python—to build something interactive.

### Let's get started!
This will be our pipeline:

![gemini_generated_image_s2traps2traps2tr.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/gemini_generated_image_s2traps2traps2tr.png)


<hr class="section-divider"/>

# Choose Your Path

You don't have to follow every section of this tutorial. Depending on what you want to get out of this project, there are three ways to approach it:

- **Path A — Just get it working:** If you want to build the controller without going through every implementation detail, head over to the GitHub repository and follow the instructions in its README.
- **Path B — Understand how it works:** Follow this tutorial. We'll go through the different components, understand what each part of the code does, and put everything together to recreate the controller.
- **Path C — Make it your own:** If you're interested in experimenting, changing the architecture, adding features or building your own version from scratch, follow along through the *Make It Your Own* section upto the end.

You can always switch paths as you go. The repository contains the complete implementation, while this article helps you understand the engineering behind it. 

Here is the Repo: [Wireless Game Controller](https://github.com/Rishi-SrivastavaECE/Wireless-Game-Controller)

<hr class="section-divider"/>

# Stage 1: Making the Phone Behave Like a Steering Sensor

![gemini_generated_image_y89dbqy89dbqy89d.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/gemini_generated_image_y89dbqy89dbqy89d.png)

Before the ESP32 gets involved, **we need to answer one question**: "*Can a phone act as a steering wheel?*" 
### It can! 
Inside it is a **small motion-sensing chip**, and the **browser exposes its readings as angles**. Tilt the phone, the angle changes, and a few lines of code can turn that angle into a number between −35 *(full left)* and +35 *(full right)*.

We'll test this on its own first. If the steering feels right here, everything after it is just moving numbers around.

## Step 1: Open the Test Page

On your phone, open: 
### [Test Page](https://rishi-srivastavaece.github.io/motion-controller-test/)

*(A laptop has no tilt sensor, so this one has to be the phone:])* <br>
Turn the phone to landscape. The page asks the browser to lock the orientation, but many browsers ignore that request.


![whatsapp-image-2026-12-10-at-7.44.39-pm.jpeg](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/whatsapp-image-2026-12-10-at-7.44.39-pm.jpeg)

### The Page has Three Parts:

- **Left panel**: The steering display. A big angle number, a marker moving along a track, a calibrate button and two sliders.

- **Right panel**: The four driving buttons. They light up when you hold them but don't send anything yet. We'll use them in *Stage 2*.

- **Status line** *(top right)*: Tells you what the sensor is doing.


<div class="sp-warning-box">
  <div class="sp-warning-title">Keep this in mind:</div>
  <p>This page works on your phone because <b>GitHub Pages</b> serves it over <b>HTTPS</b>. Remember that. In <i>Stage 3</i> it becomes the most important detail in the project.</p>
</div>

## Step 2: Switch the Sensor ON

<div class="sp-fact-box">
Tap:<b> ENABLE MOTION SENSOR.</b>
</div>

The page can't read the sensor straight away, because **browsers protect** it. The page has to ask first, and the request must come from a real tap, never automatically. 

The code follows the same three beats every time: **ask, wait, listen.**


```cpp
const permission = await DeviceOrientationEvent.requestPermission();   // ask, and wait for the answer
if (permission === "granted") {
  window.addEventListener("deviceorientation", handleOrientation);     // listen
}
```
<em>[data/index.html:Line-426]</em>

- **"Listen"** means: whenever the phone's angle changes, call my function `handleOrientation`. Our code never polls the sensor. The browser calls it, many times a second, like an interrupt service routine.

*(The real page first checks whether your browser needs to ask at all, because iPhones do and many Androids don't. The full version is in the repo.)*

## You Should Observe:

On an iPhone, a permission pop-up. On most Android phones, no pop-up at all.
The status line changes to **SENSOR ACTIVE** with a green dot.
The big angle still reads 0° however you tilt. That's correct, and it leads to the next step.


![whatsapp-image-2026-12-10-at-7.48.33-pm.jpeg](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/whatsapp-image-2026-12-10-at-7.48.33-pm.jpeg)


<sp-quote>
<b>🕳️ Rabbit Hole:</b> How phones report orientation (the angles called <b>alpha</b>, <b>beta</b> and <b>gamma</b>, and why the axes seem to swap in landscape). See <b>"Make it your own".</b>
</sp-quote>

## Step 3: Set the Neutral Position

Everyone holds a phone differently. If we used the raw tilt angle, "straight ahead" would be different for every reader. 

So we let the player choose: **Hold the phone comfortably and tap CALIBRATE NEUTRAL.**

The page stores the current angle as the neutral angle, and from then on:

$$Steering = angle_{current} − angle_{neutral}$$

<sp-line>It's the same as pressing "tare" on a kitchen scale with the bowl already on it. Before you calibrate, the page has no neutral, which is why it stays at 0°.</sp-line>

## You Should Observe:

The footer changes from **NOT CALIBRATED** to **CALIBRATED** with the stored angle.
<br>**Tilt left and right**: the number goes negative and positive, and the marker slides along the track.


![calibratesensors.jpeg](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/calibratesensors.jpeg)


## Step 4: Make it feel right (sensitivity and dead zone)

A raw angle makes a poor steering input. Hands shake, and different players want different responsiveness. The page runs the angle through four small steps, and the two sliders control two of them:

```cpp
let difference = currentBeta - neutralBeta;                           // 1. distance from neutral
difference = ((difference + 180) % 360 + 360) % 360 - 180;            // 2. fix the ±180° wraparound
if (Math.abs(difference) < deadZone) difference = 0;                  // 3. ignore tiny tilts...
else difference -= Math.sign(difference) * deadZone;                  //    ...and start smoothly after them
steering = Math.max(-35, Math.min(35, difference * sensitivity));     // 4. scale it, then limit to ±35
```
<em>[data/index.html:Line-461 handleOrientation]</em>

In Plain Words:

- **Distance from Neutral**: The calibration step above.<br>
- **Wraparound Fix**: Angles jump from `+180° to −180°` at the seam, so without this a tiny movement across it would look like a huge spin. This line folds the difference back into a sensible range.<br>
- **Dead Zone**: Tilts smaller than the slider setting count as zero, so a slightly shaky hand doesn't steer. Anything beyond it is shifted down so the output rises smoothly from zero.<br>
- **Sensitivity and Limit**: Multiply by the slider's value, then stop at `±35°`. You may know this as gain followed by saturation.

<sp-line>The order matters. The dead zone comes before the gain, so the sliders adjust the feel without moving the centre.</sp-line>

<sp-quote>
<b>🕳️ Rabbit Hole</b>: The steering maths, one step at a time, and how to change it. See <b>"Make it your own".</b>
</sp-quote>

## Step 5: Test It

<sp-answer> Try these.</sp-answer>
### They're quick, and you'll learn more than from reading:
- Set the dead zone to 0° and hold the phone still. See how much the number twitches.
- Set the dead zone to 10° and notice how much you must tilt before anything happens.
- Push sensitivity to 2.0×. Notice how quickly you hit the ±35° limit, where the marker stops at the end of the track.
- Hold two buttons at once with two thumbs. Each one lights independently.
- Find your own settings. Every player ends up different, which is why these are sliders.

<sp-line>If steering feels wrong (the wrong direction, or tilting the wrong way for landscape), don't worry. It's usually the axis, and it's covered in the rabbit hole and in Troubleshooting.</sp-line>


<hr class="section-divider"/>

# Stage 2: Setting Up the ESP32 Web Server

Remember the page from the last article, with its **UP, LEFT, RIGHT and DOWN** buttons? Each press asked the ESP32 for an address like `/command?value=UP`. 

Today's controller page works the same way, but instead of one button name it sends a **small bundle of values**: *the steering angle and four on/off flags*.

<sp-q>
In the pipeline picture, we're now working on the middle blocks: STATE (the bundle) and TRANSPORT (getting it to the ESP32).
</sp-q>


![gemini_generated_image_jlivx2jlivx2jliv.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/gemini_generated_image_jlivx2jlivx2jliv.png)


## 3.1 Preparing the Webpage

What the page needs to produce?,<br>
Whatever the page looks like, its job ends in **five values**:
|Value	|Meaning|
|--|--|
|steering	|−35 (full left) to +35 (full right)|
|accelerate	|1 while held, 0 otherwise|
|reverse	|same as above|
|jump	|same as above|
|boost	|same as above|

- The sensor code and the button code only write these values. 
- A separate piece of code reads them and sends them. 

Keeping the two sides apart is what lets you change one without touching the other, and it will matter a lot when you build your own controller.

### The message format

The page packs the five values into one short line of text, <br>separated by commas, 

**Read left to right**: `12.5,1,0,0,1` 
- steering 12.5°
- accelerate on 
- reverse off
- jump off
- boost on

We'll call this format the **State Contract**, because the **page**, the ESP32 **text** and (later) the **Python** script all have to agree on it exactly. *A short, fixed text line is easy to build, easy to parse, and easy to read in the serial monitor while debugging.*

### How the Page Sends It

A **button press** is just a **web request** with **data attached**.<br> 
<sp-answer><b>The sending code follows one simple rule:</b><br>Never have more than one request in flight. It sends, waits for the ESP32 to answer, and only then schedules the next send.</sp-answer>


```cpp
async function sendLoop() {
  const payload = encodeState();                         // e.g. "12.5,1,0,0,1"
  if (payload !== lastPayload || timeSinceLastSend > 200) {
    await fetch("/command", { method: "POST", body: payload });   // send, then WAIT for the reply
    lastPayload = payload;
  }
  setTimeout(sendLoop, 33);                              // next round, only after the reply
}
```
<em>[data/index.html:Line-623 sendLoop]</em>

Two details to notice:

It sends when the values change, or at least every  `200 ms` even if nothing changed. That repeated message is a heartbeat, a way of saying **"I'm still here"**. The ESP32 will use it in a moment.<br>

The **wait-for-reply** rule stops requests from piling up, which a small microcontroller can't handle.

<sp-quote><b>🕳️ Rabbit Hole:</b> The state contract. How to add a new value and which three places must change. See <b>"Make it your own".</b></sp-quote>

## 3.2 Uploading files using LittleFS
Why not put the page inside the firmware?

In the last article we stored the webpage as a long text string inside the sketch. That's fine for a few lines of HTML. 

This controller page is much bigger (layout, styling and logic), and editing it as a text string inside C++ is miserable: 
- No highlighting, 
- Awkward quoting, and a 
- Full firmware upload for every colour change.

A filesystem fixes this. The ESP32's flash memory has room for a small file system, a bit like a tiny USB stick inside the chip. You keep **index.html** as a normal file, edit it in a normal editor, and upload it on its own.

**LittleFS is the filesystem we'll use.**

<sp-quote><b>🕳️ Rabbit hole:</b> How flash storage is divided up and what LittleFS actually does. See <b>"Make it your own".</b></sp-quote>

### Setting it up in PlatformIO

Add one line to platformio.ini:

```cpp
[env:esp32dev]
platform = espressif32
board = esp32dev
framework = arduino
monitor_speed = 115200
board_build.filesystem = littlefs
```
Make a folder named data next to src, and put your index.html in it.

```cpp
project/
├── platformio.ini
├── src/main.cpp
└── data/index.html
```

In PlatformIO, run **Upload Filesystem Image**. This copies the data folder into the ESP32's flash.

![screenshot-2026-12-10-200337.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/screenshot-2026-12-10-200337.png)


<div class="sp-warning-box">
  <div class="sp-warning-title">Watch out:</div>
Upload Filesystem Image and Upload are two different things. One sends your files, the other sends your program. Changed the page? Upload the filesystem. Changed the C++? Upload the firmware. This one catches almost everybody at least once.
</div>
 

### Checking that the ESP32 can see the file

Add this to your code and look at the serial monitor:

```cpp
bool initialiseFilesystem() {
  if (!LittleFS.begin(true)) {                  // true = format it if it can't be mounted
    Serial.println("LittleFS mount failed");
    return false;
  }
  if (!LittleFS.exists("/index.html")) {
    Serial.println("index.html missing: run Upload Filesystem Image");
    return false;
  }
  Serial.println("LittleFS mounted, index.html found");
  return true;
}
```
<em>[src/main.cpp:Line-64]</em>
### You Should Observe: `LittleFS mounted, index.html found.`
If you see the "missing" message instead, the filesystem upload didn't happen, or the file isn't in data/.

## 3.3 Hosting the Controller Page

Now the full program. 

The structure is the same as last time: 
- Create a network 
- Register routes
- Answer requests.


```cpp
#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>
#include <LittleFS.h>

const char* ssid     = "SiliconPen_Controller";
const char* password = "12345678";       // at least 8 characters

WebServer server(80);

struct ControllerState {
  float steering = 0;
  bool accelerate = false, reverse = false, jump = false, boost = false;
  uint32_t lastUpdate = 0;
} ctl;

void handleRoot() {                      // send the page to the phone
  File f = LittleFS.open("/index.html", "r");
  if (!f) { server.send(500, "text/plain", "Page missing"); return; }
  server.streamFile(f, "text/html");
  f.close();
}

void handleCommand() {                   // receive the state from the phone
  float s; int a, r, j, b;
  if (sscanf(server.arg("plain").c_str(), "%f,%d,%d,%d,%d", &s, &a, &r, &j, &b) == 5) {
    ctl.steering = s;
    ctl.accelerate = a;  ctl.reverse = r;  ctl.jump = j;  ctl.boost = b;
    ctl.lastUpdate = millis();
    server.send(200, "text/plain", "OK");
  } else {
    server.send(400, "text/plain", "Bad data");
  }
}

bool initialiseFilesystem() {
  if (!LittleFS.begin(true)) {                  // true = format it if it can't be mounted
    Serial.println("LittleFS mount failed");
    return false;
  }
  if (!LittleFS.exists("/index.html")) {
    Serial.println("index.html missing: run Upload Filesystem Image");
    return false;
  }
  Serial.println("LittleFS mounted, index.html found");
  return true;
}

void setup() {
  Serial.begin(115200);
  if (!initialiseFilesystem()) { while (true) delay(1000); }   // stop here if the page is missing

  WiFi.mode(WIFI_AP);                    // the ESP32 creates its own network (Lesson 1)
  WiFi.softAP(ssid, password);
  WiFi.setSleep(false);                  // keeps response times steady
  Serial.print("Open http://");
  Serial.println(WiFi.softAPIP());       // normally 192.168.4.1

  server.on("/", HTTP_GET, handleRoot);
  server.on("/command", HTTP_POST, handleCommand);
  server.begin();
}

void loop() {
  server.handleClient();

  if (millis() - ctl.lastUpdate > 500) { // no heartbeat for half a second? let go of everything
    ctl.accelerate = ctl.reverse = ctl.jump = ctl.boost = false;
    ctl.steering = 0;
  }

  static uint32_t lastPrint = 0;         // print 5 times a second, not on every request
  if (millis() - lastPrint > 200) {
    lastPrint = millis();
    Serial.printf("steer=%.1f acc=%d rev=%d jump=%d boost=%d\n",
                  ctl.steering, ctl.accelerate, ctl.reverse, ctl.jump, ctl.boost);
  }
}
```
### Understanding The Code

- **AP mode:** Unlike the last article, we don't join your router. The ESP32 creates its own network, so the project works anywhere. The address is always `192.168.4.1`.

- `handleRoot`: When the phone opens the address, this reads `index.html` from LittleFS and streams it back.

- `handleCommand`: when the page sends its state line, this splits it into five numbers and stores them. The sscanf line is the receiving end of the state contract.

- **The 500 ms failsafe**: this is the heartbeat's payoff. If the phone stops talking (a locked screen, a dropped connection), the ESP32 zeroes everything rather than continuing the last command. 


In the previous article we asked what happens when the network vanishes mid-game. 
<br>This is the answer.

- **Printing in loop(), not in the handler**: Print statements are slow. Doing it inside the request handler would slow down every response, so we print at a fixed rate instead.
Connecting the phone
- Join the **SiliconPen_Controller** Wi-Fi network (password 12345678).
- Phones notice that the network has **no internet** and may hop back to mobile data. If yours does, tap "stay connected", or turn mobile data off for the test.
- Open http://192.168.4.1 in Chrome. Type the `http://` yourself, because some browsers try `https://` first and fail.

### You Should Observe

- The controller page appears, the same one you tested in *Stage 1*.
- Hold **ACCELERATE** and watch the serial monitor: The acc value flips to 1, then back to 0 when you let go.
- Hold two buttons at once, and both show 1.
- Lock the phone's screen for a second. About half a second later, everything resets to 0.

## The LetDown


<div class="sp-fact-box">
Now tap ENABLE MOTION SENSOR.
</div>


![whatsapp-image-2026-12-10-at-8.08.35-pm.jpeg](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/whatsapp-image-2026-12-10-at-8.08.35-pm.jpeg)


**It doesn't work.** 
- Maybe the status line complains, 
  - maybe it claims the sensor is active but the angle never moves. 
- The exact symptom depends on your phone and browser. 

Either way, the same page that steered perfectly from **GitHub** in *Stage 1* is dead when it comes from the ESP32.

> Same code, same phone, same sensor. What changed? Only where the page came from.

<hr class="section-divider"/>

# Stage 3: The Unexpected HTTPS Problem

![gemini_generated_image_yicyi2yicyi2yicy.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/gemini_generated_image_yicyi2yicyi2yicy.png)

## 4.1 When HTTP isn't Enough

Let's take stock of where *Stage 2* left us.

### What worked:
- The ESP32 created its network and served the controller page.
- The buttons worked, and the serial monitor showed acc=1 while we held ACCELERATE.
- The heartbeat and the failsafe behaved.

### What didn't: the motion sensor. Same page, same phone, but dead.


<div class="sp-warning-box">
The browser rule behind it
</div>


Browsers treat motion sensors as **sensitive data**. Where a phone points, how it moves and even how its owner walks can reveal a lot, so browsers only hand sensor data to pages loaded from a secure context. **In practice, that means a page served over HTTPS.**

That explains the two mysteries:
|Page	|Served from	|Secure?	|Sensor|
|--|--|--|--|
|Stage 1 |test page	|GitHub Pages	|HTTPS ✅	|works|
|Stage 2 |controller page	|http://192.168.4.1	|plain HTTP ❌	|blocked|

Your phone isn't broken, and the code isn't wrong. The page simply arrived by the **wrong road.**

<div class="sp-rule-box">
  <div class="sp-rule-title">Do Try Out:</div>
  <p>Add one line to the page and put the answer on the screen:
<code>statusElement.textContent = window.isSecureContext ? "SECURE" : "NOT SECURE";</code></p>
</div>

Open the page from GitHub and it says **SECURE**. Open it from the ESP32 and it says **NOT SECURE**. Browsers keep that value up to date for you.

<sp-quote><b>🕳️ Rabbit Hole:</b> Why browsers restrict sensors, and what counts as a secure context. See <b>"Make it your own"</b>.</sp-quote>

### Roads Not Taken

There are other ways around this. <br>We're not using them, but you should know they exist:

- An Android-only browser flag that tells Chrome to treat a specific address as secure. 
  - It works, but it doesn't exist on iPhones, and each reader would have to change a hidden setting.
- Hosting the page on GitHub and having it talk to the ESP32. 
  - The page is HTTPS, but browsers block an HTTPS page from sending requests to plain HTTP addresses ("mixed content").

- <sp-answer>HTTPS on the ESP32. Works on every phone, and it's the road we take.</sp-answer>

<sp-quote><b>🕳️ Rabbit Hole:</b> The alternatives in more detail. See <b>"Make it your own".</b></sp-quote>

## 4.2 A Quick Introduction to HTTPS

### Three ideas are enough to carry on. 
*(The long version is in the rabbit holes.)*

- <b>HTTP vs HTTPS:</b>
  - HTTP sends everything in plain text, so anyone on the network could read it. HTTPS is the same HTTP, just sent through an encrypted tunnel. Your request and response code stays the same, which is why the change to our server will be small.

- <b>TLS</b> is the system that builds that tunnel. 
  - When a phone connects, the two sides do a short "handshake": they agree on how to encrypt, and the server proves who it is.

### Certificates are how the server proves who it is. Think of two things:

- A certificate, which is the ESP32's ID card (*public, handed to every phone that connects*)
- A private key, which is its secret, the one thing that proves the ID card really belongs to it (*never shared*)

### Why a Warning will Appear

Real websites get ID cards signed by **trusted authorities**, and browsers come with a list of the ones they trust. Our ESP32 will sign its own ID card, which the browser has no reason to trust, so it shows a warning. The encryption still works. <br>The browser is only saying **"I can't confirm who this is."**

**You'll need to tap through that warning once.**

<div class="sp-fact-box">
  <div class="sp-fact-title">The Reason</div>
  We can't get a "proper" certificate for <code>192.168.4.1</code> is that every ESP32 in the world uses that same address, so nobody can prove they own it.
</div>

<sp-quote><b>🕳️ Rabbit Holes:</b> How TLS actually works; certificates and certificate authorities. See <b>"Make it your own"</b>.</sp-quote>

## 4.3 Generating the certificate

We make the certificate and key on your PC, once. The ESP32 never generates them, because the maths is far too heavy for it.

### Skipping this? 
The repo already has **ready-made cert.h and key.h**. Copy them into include/ and jump to 4.4. Follow up to **"Make it your own"** if you want to learn how, or if you change the ESP32's IP address.

### Tools

We use **OpenSSL**. On Linux and macOS it's already installed. On Windows, the easiest route is **Git Bash**, which comes with Git and includes OpenSSL.

The Commands:

```cpp
MSYS_NO_PATHCONV=1 openssl req -x509 -newkey rsa:2048 -nodes -days 3650 \
  -keyout key.pem -out cert.pem \
  -subj "/CN=SiliconPen" \
  -addext "subjectAltName=IP:192.168.4.1"
```

<sp-line><b>In words:</b> Create a new 2048-bit key, make a self-signed certificate valid for 10 years, and put the ESP32's IP address in it.</sp-line>


<div class="sp-warning-box">
  <div class="sp-warning-title">Windows Gotcha:</div>
  <p>Git Bash sees <code>/CN=SiliconPen</code> and thinks it's a file path, so it rewrites it into <code>C:/Program Files/Git/CN=...</code> and OpenSSL complains. The <code>MSYS_NO_PATHCONV=1</code> at the start switches that off. <br>On Linux and macOS you can leave it out.</p>
</div>


**Check that the IP made it into the certificate:** `openssl x509 -in cert.pem -noout -text | grep -A1 "Alternative Name"`

You should see IP Address: `192.168.4.1.`

<sp-quote><b>🕳️ Rabbit Hole:</b> Every flag in that command, and why the IP address goes in the certificate. See <b>"Make it your own".</b></sp-quote>

### Turning the Files into Something the ESP32 Can Use

OpenSSL gave us two text files. The ESP32 library wants raw bytes inside the firmware, so we convert twice: 
- first to binary (DER), 
- then to C arrays.

```cpp
openssl x509 -in cert.pem -outform DER -out cert.der
openssl rsa  -in key.pem  -outform DER -out key.der
```
Now save this as **mkheader.py** in the same folder:

```cpp
for name in ("cert", "key"):
    data = open(name + ".der", "rb").read()
    with open(name + ".h", "w") as f:
        f.write("unsigned char " + name + "_der[] = {\n")
        f.write(",".join("0x%02x" % b for b in data))
        f.write("\n};\nunsigned int " + name + "_der_len = " + str(len(data)) + ";\n")
```
Then run `python mkheader.py` (on Windows, py mkheader.py if python isn't recognised). Copy the resulting **cert.h and key.h** into your project's **include/** folder.

What We Now Have,
|File	|What it is	|Share it?|
|--|--|--|
|cert.pem / cert.der / cert.h	|The certificate: the ESP32's public ID card	|Yes. Every phone receives it anyway|
|key.pem / key.der / key.h	|The private key: the ESP32's secret	|No|


<div class="sp-warning-box">
  <div class="sp-warning-title">Security note:</div>
  <p>Our key sits in the repo so everyone can copy-paste the project. That's fine for a demo, because the key protects nothing real. But never reuse a published key for anything real. Anyone with it could pretend to be your device.</p>
</div>

## 4.4 Configuring the ESP32 for HTTPS

### Install the library

The standard WebServer can't do HTTPS, so we switch to the esp32_https_server library. Add it to platformio.ini:

```cpp
lib_deps =
    fhessel/esp32_https_server
```
*Platform and Library versions that worked for me:*
```
platform = espressif32@~6.9.0 
lib_deps =
    fhessel/esp32_https_server@^1.0.0
```
*Please update your platformIO's Arduino Framework, if version related error occurs.*

### Build Errors You'll Hit

This is where the project got interesting for me. The library is older than current ESP32 tooling, and a fresh build may stop with:
`fatal error: hwcrypto/sha.h: No such file or directory`

The library asks for a header at a path the newer toolchain moved. *(The #warning "OpenSSL component will be removed..." lines above it are harmless noise.)* The fix is a one-line change in the library:

Open `.pio/libdeps/esp32dev/esp32_https_server/src/HTTPConnection.hpp`
<br>On line 9, change `#include <hwcrypto/sha.h>` to `#include <sha/sha_parallel_engine.h>`


![screenshot-2026-12-10-201313.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/screenshot-2026-12-10-201313.png)


### Build Again.

PlatformIO may overwrite edits inside `.pio/` later. To make the fix permanent, move the whole **esp32_https_server** folder into a `lib/` folder at the top of your project and delete the lib_deps line. PlatformIO prefers `lib/`, so your patched copy is used and never replaced. *(It worked for me without moving it, but this is the way if it hits you!)*

Also, if your editor underlines `#include <HTTPSServer.hpp>` in red, trust the build output over the squiggle. For me here the squiggle was telling the truth, but editors can also be wrong about nested headers.

### The Code

Compared with *Stage 2,* three things change: 
- the includes, 
- how handlers are written, and 
- how the server is started.

```cpp
#include <Arduino.h>
#include <WiFi.h>
#include <LittleFS.h>
#include <HTTPSServer.hpp>
#include <SSLCert.hpp>
#include <HTTPRequest.hpp>
#include <HTTPResponse.hpp>
#include "cert.h"
#include "key.h"

using namespace httpsserver;

const char* ssid     = "SiliconPen_Controller";
const char* password = "12345678";

SSLCert cert(cert_der, cert_der_len, key_der, key_der_len);   // load the ID card and the secret
HTTPSServer server(&cert);                                    // a server that uses them

struct ControllerState {
  float steering = 0;
  bool accelerate = false, reverse = false, jump = false, boost = false;
  uint32_t lastUpdate = 0;
} ctl;

bool initialiseFilesystem() {
  if (!LittleFS.begin(true)) { Serial.println("LittleFS mount failed"); return false; }
  if (!LittleFS.exists("/index.html")) { Serial.println("index.html missing: run Upload Filesystem Image"); return false; }
  Serial.println("LittleFS mounted, index.html found");
  return true;
}

void handleRoot(HTTPRequest* req, HTTPResponse* res) {
  File f = LittleFS.open("/index.html", "r");
  if (!f) { res->setStatusCode(500); res->println("No page"); return; }
  res->setHeader("Content-Type", "text/html");
  uint8_t buf[512];
  size_t n;
  while ((n = f.read(buf, sizeof(buf))) > 0) res->write(buf, n);
  f.close();
}

void handleCommand(HTTPRequest* req, HTTPResponse* res) {
  char body[64];
  size_t n = req->readBytes((byte*)body, sizeof(body) - 1);
  body[n] = 0;

  float s; int a, r, j, b;
  if (sscanf(body, "%f,%d,%d,%d,%d", &s, &a, &r, &j, &b) == 5) {
    ctl.steering = s;
    ctl.accelerate = a;  ctl.reverse = r;  ctl.jump = j;  ctl.boost = b;
    ctl.lastUpdate = millis();
    res->setHeader("Content-Type", "text/plain");
    res->print("OK");
  } else {
    res->setStatusCode(400);
    res->print("Bad");
  }
}

void setup() {
  Serial.begin(115200);
  delay(1000);
  if (!initialiseFilesystem()) { while (true) delay(1000); }

  WiFi.mode(WIFI_AP);
  WiFi.softAP(ssid, password);
  WiFi.setSleep(false);
  Serial.print("Open https://");
  Serial.println(WiFi.softAPIP());

  server.registerNode(new ResourceNode("/", "GET", &handleRoot));
  server.registerNode(new ResourceNode("/command", "POST", &handleCommand));
  server.start();
}

void loop() {
  server.loop();                                   // note: server.loop(), not handleClient()

  if (millis() - ctl.lastUpdate > 500) {           // same failsafe as before
    ctl.accelerate = ctl.reverse = ctl.jump = ctl.boost = false;
    ctl.steering = 0;
  }

  static uint32_t lastPrint = 0;
  if (millis() - lastPrint > 200) {
    lastPrint = millis();
    Serial.printf("steer=%.1f acc=%d rev=%d jump=%d boost=%d\n",
                  ctl.steering, ctl.accelerate, ctl.reverse, ctl.jump, ctl.boost);
  }
}
```
<em>[src/main.cpp]</em>

### Understanding The Code
- <b>SSLCert and HTTPSServer</b> are the whole <b>HTTPS</b> upgrade: 
  - Hand the server its certificate and key, and it handles the encryption.
Handlers now take req and res *(a request and a response)* instead of using a global server. The logic inside is the same as *Stage 2*.
- `server.registerNode` replaces `server.on`. Same idea: 
  - Attach an address to a function.
- `server.loop()` replaces `server.handleClient()`, and must run constantly.
- `Port 443`, not `80`. The HTTPS server listens only on the secure port, so plain `http://` will no longer connect.

### Upload and Test
- Run Upload Filesystem Image if the page changed, then Upload for the firmware. *(The firmware changed, so don't skip it.)*
- Join the SiliconPen_Controller network.
- Open `https://192.168.4.1.`

### The Warning

The browser will stop you with a scary full-page message, such as **"Your connection is not private" (Chrome)** or **"This Connection Is Not Private" (Safari)**. That's the self-signed certificate we expected. 


![whatsapp-image-2026-12-10-at-8.24.56-pm.jpeg](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/whatsapp-image-2026-12-10-at-8.24.56-pm.jpeg)


**Tap Advanced (or Show Details)**, then proceed to the site anyway. You may get asked again later when the browser forgets your choice.

### You Should Observe
- The controller page appears, but the address bar shows a **"Not secure"** label or a crossed-out padlock. That's the browser reminding you about the self-signed certificate. The connection is encrypted, and the page is now a secure context.

- Tap **ENABLE MOTION SENSOR.** This time the sensor works, and after calibrating, the angle moves.

- Hold **ACCELERATE.** The serial monitor shows acc=1, exactly as in *Stage 2.*
- Try `http://192.168.4.1.` It should fail to connect. If it still loads, the old firmware is running. Re-upload the firmware (the Upload arrow, not the filesystem image).


<div class="sp-fact-box">
  <div class="sp-fact-title">Do try out</div>
 Measure what HTTPS costs. Given below:
</div>
Print the free memory before and after starting the server:

```cpp
Serial.printf("Free heap before: %u\n", ESP.getFreeHeap());
server.start();
Serial.printf("Free heap after:  %u\n", ESP.getFreeHeap());
```
Then connect a phone and print it again while the page is loading. Each secure connection takes real memory, which is why the page only ever has one request in flight. Compare your numbers with a friend's.

<hr class="section-divider"/>

# Stage 4: Connecting the Controller to the Laptop

![gemini_generated_image_s42j50s42j50s42j.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/gemini_generated_image_s42j50s42j50s42j.png)

In the pipeline picture, we're on the last two blocks: **BRIDGE** (reading the data on the laptop) and **OUTPUT** (pressing keys). To the game, it will look as if you're typing on a keyboard, so it needs no changes at all.


<sp-flow title="PIPELINE FLOW" badge="DATA FLOW">
  <sp-step title="Phone" color="green" tag="Controller">Wi-Fi</sp-step>
  <sp-step title="ESP32" color="blue" tag="Wi-Fi -> USB">USB Cable</sp-step>
  <sp-step title="Python script" color="green" tag="keyboard">Browser game</sp-step>
</sp-flow>

## 5.1 Establishing Serial Communication

### The Cable is already a Data Link

The USB cable you use to upload code also carries a serial connection. Everything the ESP32 prints with Serial.print travels down it, and your laptop sees it as **a COM port (Windows) or a /dev/tty... device (Linux and macOS)**. The serial monitor you've been using is just one program reading that port. We'll replace it with our own.

**So the ESP32's job here is tiny:** *print the controller state, over and over, in a format that's easy to read.*

### Choosing a Data Format

We already chose a format for the phone's message. For this leg we use nearly the same one, with a two-character start marker:

`S,12.5,1,0,0,1`

**Read left to right:** 
- the marker S, 
- steering 12.5°
- accelerate on 
- reverse off
- jump off
- boost on

**Why the `S,` at the start?** The ESP32 also prints other things, like boot messages and your debug lines. The marker lets the laptop ignore everything that doesn't start with `S,`, and discard half-received garbage.

Why text and not raw bytes? You can read it with your own eyes in the serial monitor, which makes debugging much easier. **At about 50 lines per second it's only around 1.5 KB/s, which the serial link handles without trouble.**

### Changing the ESP32 code

Replace the `loop()` from *Stage 3*. The debug print is replaced by a fixed-rate stream:

```cpp
void loop() {
  server.loop();

  // failsafe first, so what we print already reflects it
  if (millis() - ctl.lastUpdate > 500) {
    ctl.accelerate = ctl.reverse = ctl.jump = ctl.boost = false;
    ctl.steering = 0;
  }

  static uint32_t lastTx = 0;
  if (millis() - lastTx >= 20) {                     // every 20 ms = 50 lines per second
    lastTx = millis();
    Serial.printf("S,%.1f,%d,%d,%d,%d\n",
                  ctl.steering, ctl.accelerate, ctl.reverse, ctl.jump, ctl.boost);
  }
}
```
<em>[src/main.cpp:Line-105]</em>

Two things to notice:

- The stream runs at a fixed rate, and every line is printed whether or not anything changed. The laptop therefore always knows the current state, and if lines stop arriving, it knows something has gone wrong.
- The failsafe sits above the print. If the phone disappears, the very next line the laptop receives is already all zeros.

### Upload the firmware, then open the serial monitor.

**You Should Observe:** A fast stream of lines like `S,0.0,0,0,0,0`. Hold **ACCELERATE** on the phone, and the third field flips to 1. Tilt (*after calibrating*) and the second field changes.

If the lines appear but never change, the phone isn't sending. Check that the status line on the page says **LINK OK**. If you get nothing at all, check the boot messages: **the firmware may not have uploaded**.

<sp-quote><b>🕳️ Rabbit Hole:</b> How serial communication works (baud rate, framing) and why we parse text lines the way we do. See <b>"Make it your own"</b>.</sp-quote>

## 5.2 The Python script

### Why Python?

The ESP32 can't press keys on your laptop, but a program running on the laptop can. Python is short for this, and the libraries we need are one command away.

Installing the dependencies
`pip install pyserial pynput`

- `pyserial`: Reads the serial port.
- `pynput`: Presses and releases keys as if a real keyboard were attached.
Finding your port

The script needs to know which COM port the ESP32 is on. Rather than hard-coding it *(my first attempt used COM5 and failed on my machine)*, let the script look for it:

```cpp
import serial.tools.list_ports

def find_port():
    for p in serial.tools.list_ports.comports():
        if any(k in (p.description or "").upper() for k in ("CP210", "CH340", "USB SERIAL", "USB-SERIAL")):
            return p.device
    raise SystemExit("ESP32 not found. Check the cable, or set PORT by hand.")
```
Those names are the common USB-to-serial chips on ESP32 boards. If it can't find yours, list the ports with `python -m serial.tools.list_ports` and type the right one into PORT.

The Full Script,

```cpp
import time
import serial
import serial.tools.list_ports
from pynput.keyboard import Controller, Key

# ---------- settings ----------
PORT = None              # None = find it automatically; or e.g. "COM3"
BAUD = 115200
STEER_THRESHOLD = 6.0    # degrees of steering before A/D counts as pressed

# ---------- control mapping: control name -> key ----------
KEYS = {
    "left":       'a',
    "right":      'd',
    "accelerate": 'w',
    "reverse":    's',
    "jump":       Key.space,
    "boost":      Key.shift,
}

kb = Controller()
held = set()

def find_port():
    for p in serial.tools.list_ports.comports():
        if any(k in (p.description or "").upper() for k in ("CP210", "CH340", "USB SERIAL", "USB-SERIAL")):
            return p.device
    raise SystemExit("ESP32 not found. Check the cable, or set PORT by hand.")

def hold(key, on):
    if on and key not in held:
        kb.press(key)
        held.add(key)
    elif not on and key in held:
        kb.release(key)
        held.discard(key)

def release_all():
    for k in list(held):
        kb.release(k)
    held.clear()

ser = serial.Serial()
ser.port = PORT or find_port()
ser.baudrate = BAUD
ser.timeout = 0.2
ser.dtr = False          # opening the port must not reset the ESP32
ser.rts = False
ser.open()

print("Connected on", ser.port, "- click the game window so it has focus. Ctrl+C to stop.")
last_ok = time.time()

try:
    while True:
        line = ser.readline().decode(errors="ignore").strip()

        if line.startswith("S,"):
            try:
                v = line.split(",")
                steer = float(v[1])
                hold(KEYS["left"],       steer < -STEER_THRESHOLD)
                hold(KEYS["right"],      steer >  STEER_THRESHOLD)
                hold(KEYS["accelerate"], v[2] == "1")
                hold(KEYS["reverse"],    v[3] == "1")
                hold(KEYS["jump"],       v[4] == "1")
                hold(KEYS["boost"],      v[5] == "1")
                last_ok = time.time()
            except (ValueError, IndexError):
                pass                     # a damaged line: ignore it

        if time.time() - last_ok > 0.5:  # no valid data for half a second
            release_all()
except KeyboardInterrupt:
    pass
finally:
    release_all()                        # never leave a key stuck down
    ser.close()
```
### Understanding The Code
- Read a line, check the marker, split on commas. Each line becomes a list of fields, and each field becomes a decision.

- `hold(key, on)` is the heart of it. A game doesn't care about typed characters. It cares about whether a key is down or up. So the script presses the key once when the control turns on, keeps it down while it stays on, and releases it when it turns off. The held set remembers what's currently down, so it never presses the same key twice.

- Two dead zones, two jobs. The phone's dead zone *(Stage 1)* shapes the steering number. `STEER_THRESHOLD` here decides when that number is large enough to count as the `A` or `D` key being pressed. Keys are `on/off`, so any tilt beyond the threshold is a full turn. *Raise it if the car twitches.*

- **The safety net:** `release_all()` runs when valid data stops for half a second, when you press `Ctrl+C`, and if the script crashes. Without it, a dropped cable could leave `W` held down forever.

- `ser.dtr = False` and `ser.rts = False` stop the act of opening the port from resetting the ESP32. Many boards treat those two signal lines as a reset button.

- **Close the serial monitor**. Only one program can hold a COM port at a time. If you forget, Python will complain about access being denied.
Run `python key_bridge.py` *(or whatever you named it)*.

- **Run It**

### You Should Observe: 
Connected on COM.... No more output after that, because the script works silently.

<div class="sp-fact-box">
  <div class="sp-fact-title">Do Try Out</div>
<p>

Before using a real game, test with a text box. Open Notepad, or any text field, click inside it, and use the phone:

<b>Hold ACCELERATE</b>: w appears while you hold.
<br>Tilt left or right *(after calibrating)*: a or d.

*(A text box doesn't repeat a held key, so you see only one letters. A game sees a single, continuous press, which is what we want.)*
</p>
</div>

## 5.3 Mapping game controls
The mapping:
|Control	|Key	|What the game sees|
|--|--|--|
|Tilt left	|A	|steer left|
|Tilt right	|D	|steer right|
|ACCELERATE	|W	|accelerate|
|REVERSE	|S	|reverse|
|JUMP	|Space	|jump|
|BOOST	|Left Shift	|nitro|

### Here is The Game Link: [Rocket Soccer Derby](https://poki.com/en/g/rocket-soccer-derby)

These are the same keys printed on the phone's buttons, and the same ones the Rocket League–style game uses. The only place this mapping exists is the KEYS table at the top of the script. Using a different game later means changing that table, and nothing else.

### Handling Presses and Releases

Every button works the same way, through two rules:

- Press when the control turns on, once.
- Release when it turns off, or when we lose contact.

That second rule is what separates a toy from something playable. **The script never trusts "no news" to mean "nothing changed".** It trusts only fresh data, and releases everything if the data stops.

Two small things that catch people out
- **Focus:** Keys go to whichever window is active. After starting the script, click inside the game tab. If you click the terminal instead, the game does nothing and your keys appear in the terminal.
- **Shift:** The script presses the generic Shift. If your game specifically wants Left Shift and ignores it, change `Key.shift` to `Key.shift_l`.

<hr class="section-divider"/>

# Stage 5: Putting Everything Together
![gemini_generated_image_ttgi2httgi2httgi.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/gemini_generated_image_ttgi2httgi2httgi.png)

Every block of the pipeline now works on its own. This stage joins them, runs the whole chain in a real game, and tunes it until it feels right.

## The Complete System

Here's the full journey of one button press, with the format at every hop:

<sp-flow title="Full Journey Of One Button Press," badge="DATA* FLOW">
  <sp-step title="Phone" color="green" tag="tilt+touch">"12.5,1,0,0,1" <br>HTTPS POST <br>(Wi-Fi, one at a time, +heartbeat)</sp-step>
  <sp-step title="ESP32" color="blue" tag="stores state">"S,12.5,1,0,0,1" <br>(50 lines/s)</sp-step>
  <sp-step title="LAPTOP" color="green" tag="Python script">key down/ key up <br>USB serial <br>(A, D, W, S, Space, Shift)</sp-step>
  <sp-step title="Game" color="amber" tag="Chrome">Keyboard</sp-step>
</sp-flow>


<div class="sp-fact-box">
  <div class="sp-fact-title">One Detail Worth Noticing:</div>
Only the phone joins the ESP32's Wi-Fi. The laptop talks to the ESP32 through the USB cable, so it stays on its normal internet connection. That's why a game running in Chrome still works.
</div>

## Start-up Checklist

Do these in order the first few times, and it will soon become habit:

- Plug the ESP32 into the laptop. It gets power and a serial link from the same cable.
- Wait for it to boot. The serial monitor should show the filesystem message and the HTTPS address, then the S,... stream. Then close the serial monitor.
- On the phone, join SiliconPen_Controller, then open https://192.168.4.1 and accept the certificate warning.
- Tap ENABLE MOTION SENSOR, hold the phone the way you'll play, then tap CALIBRATE NEUTRAL.
- Run the Python script on the laptop.
- Open the game in Chrome and click inside it so it has keyboard focus.

**You Should Observe:** The page's status line reads **LINK OK** with a number in milliseconds, the Python script prints its Connected on... message, and the game reacts when you hold a button.

*Test it, control by control*

Don't jump straight into a match. Use a practice mode, or an empty field in the game, and check one control at a time:

|Do this	|The car should...|
|--|--|
|Hold ACCELERATE	|drive forward, and stop when you let go|
|Hold REVERSE	|go backwards|
|Tilt left past the dead zone	|steer left, and straighten when you return to neutral|
|Tilt right	|steer right|
|Tap JUMP	|jump|
|Hold BOOST	|use nitro for as long as you hold it|
|Steer and accelerate together	|do both at once|
|Lock the phone screen	|stop everything within about half a second|

That last test is the failsafe from *Stage 2*, now with real consequences. If the car drives on after you lock the screen, something is wrong with the heartbeat chain, so don't skip it.

### Fine-Tuning The Steering

Steering in this game is `on/off`, because it comes from the `A` and `D` keys, but the decision to press them is shaped in three places:
|Knob	|Where	|What it does|
|--|--|--|
|Dead zone	|phone slider	|ignores small tilts|
|Sensitivity	|phone slider	|multiplies the tilt after the dead zone|
|STEER_THRESHOLD	|Python script	|how large the result must be before A or D is pressed|

Together they decide how far you must tilt before the car turns. **From the code in Stages 1 and 4:**
$$Tilt_{needed} ≈ \(\frac{Dead Zone + Threshold}{Sensitivity}\)$$

With the defaults *(dead zone 3°, threshold 6, sensitivity 1.0)*, you must tilt about 9° from neutral before A or D is pressed. At sensitivity 2.0 that drops to about 6°.

### A Good Tuning Order:

- Calibrate in the pose you'll really play in. Recalibrate whenever your grip drifts.
- Raise the dead zone until your hand's natural shake no longer steers.
- Adjust the sensitivity until the amount of tilt for a turn feels comfortable.
- Touch the threshold last, and only if the car still twitches or feels lazy.

Because the keys are `on/off`, you can't steer **"a little"**. The car turns fully while the key is down. Short taps *(tilt just past the point, then back)* give you gentle turns. If you want proper analogue steering, that needs a different output type, which is covered in **"Make it your own"**.


<div class="sp-fact-box">
  <div class="sp-fact-title">Do Try Out:</div>
Keep the sensitivity fixed and change only the threshold, then the other way round. <br>Notice that the two sliders and the threshold overlap, so there are many setting combinations that feel the same.
</div>

### How It Actually Feels (the honest part)

It works, and you can play with it. But if you're used to a real controller, you'll probably notice a small delay, and perhaps some stutter. That's not a bug in your setup. It's the cost of the way we move the data.

Follow one tilt through the chain:


<sp-flow title="Sensor To Browser" badge="FULL CYCLE">
  <sp-step title="Sensor reports the angle" color="green">Page updates its steering number.</sp-step>
  <sp-step title="Page waits for its next sent slot" color="blue" tag="Upto about 33ms away">It sends an HTTPS POST and waits for the reply.<br>Meanwhile, nothing else can be sent.</sp-step>
  <sp-step title="ESP32" color="green">Receives it, stores it, and on its next 20ms tick prints the line.</sp-step>
  <sp-step title="Python" color="amber">Reads the line and presses or releases the key. The game notices on its next frame.</sp-step>
</sp-flow>

**Most of that is quick, and the USB leg adds very little.** The slow, variable part is *step 3*. <br>**Every update is a full request and response:** HTTP headers go with each one, the connection has to be kept encrypted, and the ESP32 handles one request at a time. Our one-at-a-time rule keeps things stable, but it also means a fast tilt may have to wait behind the last request.

You don't have to take my word for it. The status line on the page shows the round-trip time of every request. Play for a minute and watch it.

<div class="sp-fact-box">
  <div class="sp-fact-title">Do Try Out:</div>
Note the typical round-trip time while the phone sits still, and then while you steer and hold buttons.
<br>Connect a second phone to the ESP32's network and see what happens to the number.
Hold ACCELERATE and see whether the car ever hiccups. Does the number spike at that moment?
</div>

*This is the thread to carry into the upcoming articles. The problem isn't the Wi-Fi or the ESP32's speed, it's the request-and-response habit. What if the phone and the ESP32 opened one connection and kept it open, sending tiny messages both ways with no headers and no waiting? That's what a WebSocket does. We'll rebuild the transport block of this same project with it, keep everything else, and compare the numbers side by side.*

## Troubleshooting
First, find which block is failing

Don't guess. Walk the pipeline from left to right, and stop at the first check that fails:
|#	|Check	|If it fails, go to|
|--|--|--|
|1	|Does the page's status line say LINK OK with a time in ms?	|Phone and page|
|2	|Does the serial monitor show acc=1 (or the S, line's third field flip to 1) when you hold ACCELERATE?	|ESP32|
|3	|Does the Python script print Connected on... without errors?	|Python|
|4	|Do w, a, d appear in Notepad when you use the phone?	|Python and key mapping|
|5	|Does the game react?	|The game|

Most **"nothing works"** reports turn out to be one broken link, and this table finds it in a minute.

### Phone and page
|Symptom	|Likely cause	|Fix|
|--|--|--|
|Sensor unavailable, or the angle never moves	|The page isn't a secure context (loaded over plain http://)	|Use https://192.168.4.1. Add the isSecureContext line from Stage 3 to check
|iPhone never shows the permission pop-up	|The request didn't come from a tap, or the page isn't HTTPS	|Tap the button yourself; confirm the address starts with https://
|Permission was denied once and you're never asked again	|The browser remembers the answer	|Close the tab, reopen the page and try again; if it still doesn't ask, check the browser's site settings
|Steering stays at 0°	|You haven't calibrated	|Tap CALIBRATE NEUTRAL
|Tilting steers the wrong way or the wrong axis	|Phone orientation, or the axis used	|Swap the A/D mapping, or see the orientation rabbit hole
|Landscape doesn't lock	|Many browsers ignore the lock request	|Rotate the phone yourself
|Holding a button opens a menu or selects text	|Long-press behaviour	|Block the contextmenu event and turn off touch callout. The repo page already does this
|Status says LINK LOST	|The POSTs are failing	|See "HTTPS and certificates" below

### Uploading and the web page
|Symptom	|Likely cause	|Fix|
|--|--|--|
|index.html missing in the serial monitor	|The filesystem image wasn't uploaded	|Put the file in data/, then run Upload Filesystem Image
|You edited the page but the old one shows	|The ESP32 serves its stored copy	|Re-upload the filesystem image, then hard-refresh or use a private tab
|You changed the C++ but nothing changed	|Only the filesystem was uploaded	|Run Upload as well. They are two separate uploads
|First boot seems stuck at the filesystem step	|The first mount may format the partition	|Wait a little. Print a message after each setup() step to see where it stops
|Page won't open	|Phone hopped back to mobile data (the Wi-Fi has no internet)	|Choose "stay connected", or turn off mobile data while testing
|Page won't open	|Wrong address or protocol	|Use the address printed in the serial monitor, with https://
|http:// still loads after switching to HTTPS	|The old firmware is still running	|Upload the firmware again, then press EN/reset

### HTTPS and Certificates
|Symptom	|Likely cause	|Fix|
|--|--|--|
|fatal error: hwcrypto/sha.h: No such file	|The library expects an older header location	|Apply the one-line patch from Stage 3, and move the library into lib/
|The #warning "OpenSSL component will be removed..." lines	|Harmless warning from the old library	|Ignore it. Only error: lines matter
|Red squiggle on #include <HTTPSServer.hpp>	|Editor or a real error	|Run a build and read the terminal. Trust the build output
|OpenSSL says the subject name isn't in the right format (Windows)	|Git Bash rewrites /CN=... as a file path	|Start the command with MSYS_NO_PATHCONV=1
|"Your connection is not private"	|Expected: the certificate is self-signed	|Advanced, then proceed
|The warning mentions a name mismatch, or the connection is refused	|The certificate doesn't contain the ESP32's IP	|Regenerate with the correct subjectAltName and re-upload
|The warning returns after a few days	|You may have chosen a short validity, or the browser forgot your choice	|Check the dates with openssl x509 -in cert.pem -noout -dates
|Crash or reset when the page loads (Brownout or Guru Meditation in the monitor)	|Low power or low memory	|Try another cable or port; close other tabs; paste the full message in your question
|Several tabs or devices connected and things fail	|A small ESP32 can only keep a few secure connections open	|Keep one browser tab and one phone connected

### Serial
|Symptom	|Likely cause	|Fix|
|--|--|--|
|No S, lines at all	|The new firmware wasn't uploaded, or the wrong port is open	|Re-upload; check the port in PlatformIO
|Garbled text	|Baud rates don't match	|Use 115200 in both the firmware and the monitor/script
|S, lines scroll but the values never change	|The phone isn't sending	|Go back to check 1: is the page's status LINK OK?
|Upload fails with "port busy"	|The Python script or monitor has the port	|Stop the script and close the monitor first

### Python
|Symptom	|Likely cause	|Fix|
|--|--|--|
|could not open port 'COM5' (FileNotFoundError)	|That port number doesn't exist on your machine	|List ports with python -m serial.tools.list_ports and set PORT, or use the auto-detect
|PermissionError or "access denied"	|Another program has the port (often the serial monitor)	|Close it
|ModuleNotFoundError after installing	|pip installed into a different Python	|Run python -m pip install pyserial pynput with the same interpreter you run the script with
|The ESP32 resets whenever the script starts	|The port's DTR/RTS lines act as a reset	|Keep ser.dtr = False and ser.rts = False before open()
|On macOS, keys don't register	|The terminal may not have permission to control the keyboard	|Check the system's Accessibility/Input Monitoring settings for your terminal

### The Game
|Symptom	|Likely cause	|Fix|
|--|--|--|
|Notepad gets w a d but the game does nothing	|The game window doesn't have focus, or uses other keys	|Click inside the game after starting the script; check the game's key bindings
|Boost does nothing	|The game wants Left Shift specifically	|Change Key.shift to Key.shift_l
|Keys work for most things but not in this one game	|Some games read input differently or run with higher privileges	|Try running the script in the same elevated mode as the game
|The car twitches left and right	|Steering sits right on the threshold	|Raise the dead zone slider, then the script's STEER_THRESHOLD
|The car keeps driving after you lock the phone	|The failsafe chain is broken	|Check the 500 ms timeout in the firmware and that the script releases keys when data stops
|Noticeable delay	|Expected with request/response over HTTPS	|See "How it actually feels" in Stage 5, and the WebSocket article that follows

Still stuck?<br>
**When you ask for help, include three things:** which check in the table failed first, the first error: line of the build output *(not the editor underline)*, and a copy of the serial monitor output. With those, most problems are one reply away from solved.

<hr class="section-divider"/>

# Make It Your Own

![gemini_generated_image_sms717sms717sms7.png](/images/turning-your-phone-into-a-wireless-game-controller-using-esp32/gemini_generated_image_sms717sms717sms7.png)

If you're reading this, you've built the controller and watched it drive a game. That makes you a survivor, and survivors get the tools.

Everything above told you what to do. This section tells you how it works and how to change it. Each rabbit hole stands on its own, so jump to whichever one matches what you want to do:

|I want to...	|Go to|
|--|--|
|Restyle the page, or find where something lives in it	|Rabbit Hole 1
|Add a button or a new value	|Rabbit Hole 2
|Control a different game	|Rabbit Hole 3
|Know what the certificate really is	|Rabbit Hole 4
|Know why browsers block the sensor	|Rabbit Hole 5
|Understand phone angles	|Rabbit Hole 6
|Know where the page lives on the ESP32	|Rabbit Hole 7
|Understand the serial link	|Rabbit Hole 8
|See the roads not taken	|Rabbit Hole 9

## 🕳️ Rabbit Hole 1: Anatomy of the page

You don't need to learn web development to change this page. You need five ideas.

### The Three Layers

- HTML lists what exists: the header, the panels, the buttons.
- CSS says how each thing looks and where it sits.
- JavaScript makes things happen: reading the sensor, doing the maths, sending the data.

### The Five Ideas that Cover the Whole Page

1. Elements have names. Anything the code needs to touch carries an `id`(like steering or marker) or a `data-command` label on the buttons. Code finds elements by these names.
2. CSS rules are "pick something, describe it". `.control { ... }` means "everything labelled control, look like this". Colours live as variables at the top (--green, --panel), so changing a colour is a one-line edit.
3. Layout is a grid. The page and the button area are grids of rows and columns. Resizing or rearranging means changing numbers there.
4. Events drive everything. The page does nothing until something happens: 
    - a tap (click), 
    - a finger landing or lifting (pointerdown, pointerup), 
    - a tilt (deviceorientation). 
    - Each event calls a function.
5. State lives in variables. The page remembers the neutral angle, the sliders' values and the four button flags in plain variables. Functions read and update them.

### A Map of the Page
|Part	|What it does	|Where to find it|
|--|--|--|
|Header and status text	|Shows SENSOR ACTIVE, LINK OK · 24 ms	|<header>, element status
|Enable button	|Starts the sensor	|start button, function startSensor
|Steering panel	|Angle number, track, marker	|elements steering and marker, function updateSteering
|Calibrate button	|Stores the neutral angle	|calibrate button, variable neutralBeta
|Sliders	|Sensitivity and dead zone	|sensitivity, deadZone, variables of the same names
|Driving buttons	|Four hold-buttons	|elements marked data-command, the commands variable
|Sensor handler	|The steering maths	|function handleOrientation
|State package	|Collects the five values	|getControllerState, encodeState
|Sending loop	|Sends the line to the ESP32	|sendLoop, with SEND_INTERVAL and HEARTBEAT_MS

### Common changes, and where to make them
|I want to...	|Change|
|--|--|
|Different colours	|The --bg, --green, --blue... variables at the top of the CSS
|A different button colour	|The rule for .accelerate, .reverse, .jump or .boost
|A different steering range	|steeringLimit (35). If you change it, think about the threshold in Python too
|Different slider ranges	|The min, max and step of the slider elements
|Faster or slower sending	|SEND_INTERVAL (33 ms) and HEARTBEAT_MS (200 ms). Keep the heartbeat shorter than the ESP32's 500 ms timeout
|Different button labels	|The text inside the button element
|A different layout in portrait	|The @media (orientation: portrait) block at the end of the CSS

<div class="sp-fact-box">
  <div class="sp-fact-title">One More Design Idea Worth Stealing: </div>
The buttons share one piece of code. It looks for every element marked data-command and gives each the same press-and-release behaviour, using the label as the name. That's why a new button needs no new JavaScript for the touch handling, only a new element with a new label.
</div>


**Try It:** Change --green to another colour, upload the filesystem image, and reload.

**Reminder:** The ESP32 serves its stored copy, so after any page change you must upload the filesystem image, then refresh.

## 🕳️ Rabbit Hole 2: The State Contract

The page, the ESP32 and the Python script never share code. They share only an agreement about one line of text, and that agreement is the state contract:

```cpp
phone → ESP32:   steering,accelerate,reverse,jump,boost         e.g.  12.5,1,0,0,1
ESP32 → laptop:  S,steering,accelerate,reverse,jump,boost       e.g.  S,12.5,1,0,0,1
```
Three programs, one order of fields. Change the line in one place and the other two quietly break. That's the most common way a custom controller stops working.

<sp-line>The rule: three programs, three edits. Adding a value means touching all three, in the order the data travels.</sp-line>

**Worked Example:** Add a fifth button, "camera", mapped to the C key

- The page

Add the button next to the others:

```
<button class="control camera" data-command="camera">CAMERA<small>HOLD · C</small></button>
```

Give it a colour, and make room for it *(for instance, three columns instead of two)*:

```
.camera { background: #6b4fb3; }
.controls { grid-template-columns: 1fr 1fr 1fr; }
```
Add it to the state, and to the line that gets sent:

```cpp
const commands = { accelerate: false, reverse: false, jump: false, boost: false, camera: false };

function getControllerState() {
  return { steering, accelerate: commands.accelerate, reverse: commands.reverse,
           jump: commands.jump, boost: commands.boost, camera: commands.camera };
}

function encodeState() {
  const s = getControllerState();
  return s.steering.toFixed(1) + "," + (s.accelerate ? 1 : 0) + "," + (s.reverse ? 1 : 0) + "," +
         (s.jump ? 1 : 0) + "," + (s.boost ? 1 : 0) + "," + (s.camera ? 1 : 0);   // new last field
}
```
The press and release code needs no change, since it already covers every data-command button.

- The ESP32

Add the field, accept six values instead of five, clear it in the failsafe, and print it:

```cpp
struct ControllerState { /* ...existing... */ bool camera = false; } ctl;

float s; int a, r, j, b, c;
if (sscanf(body, "%f,%d,%d,%d,%d,%d", &s, &a, &r, &j, &b, &c) == 6) {   // 6, not 5
  /* ...existing assignments... */
  ctl.camera = c;
}

// in the failsafe:      ctl.camera = false;
// in the serial print:  Serial.printf("S,%.1f,%d,%d,%d,%d,%d\n", ..., ctl.camera);
```
- Python

```cpp
KEYS["camera"] = 'c'                       # in the mapping table
hold(KEYS["camera"], v[6] == "1")          # in the loop, next to the others
```
*(Index v[6] because v[0] is the S marker.)*

### Why It Failed (the three classic mistakes)
|Symptom	|Cause|
|--|--|
|The page says LINK LOST	|The ESP32 still expects five values and answers "Bad". The == 5 check wasn't updated
|The button lights up but nothing happens in Python	|The ESP32 prints six values but |Python still reads five, or the index is off by one
|Everything is shifted by one	|You added the new field in the middle on one side and at the end on the other


<div class="sp-fact-box">
 <div class="sp-fact-title">A Rule that Saves Hours:</div>
 Always add new fields at the end. Old code that doesn't know about them keeps working. Debug in order of travel. Check what the page sends, then the serial monitor's S, line, then Python's parse. The first place the field is missing is where the bug lives.
</div>

### Adding a Number Instead of a Button

A number, like a second tilt axis, works the same way:

- Format it with fixed decimals `(toFixed(1) in JavaScript, %.1f on the ESP32)` so lines stay short.
- Parse it with `%f` in `sscanf` and `float()` in Python.
- Decide its range and what **"no data"** means. Our failsafe sets steering to 0, so any new axis needs a safe default too.

<sp-line>Challenge: add a second axis (tilt forward and back) as a new field. What should the failsafe set it to? We'll perform this in WebSockets article project!</sp-line>

## 🕳️ Rabbit Hole 3: Controlling Other Games

Everything game-specific lives in one place: the output block of the Python script. The phone, the ESP32 and the serial link stay the same. To retarget the controller, you decide three things.

### Step 1: What does the game listen to?
|The game reads...	|Typical examples	|Use|
|--|--|--|
|Keyboard	|Most browser games	|pynput keyboard (what we built)
|Mouse	|Aiming, camera, drag-style games	|pynput mouse
|A gamepad	|Racing and console-style games	|A virtual gamepad

Check the game's controls or settings screen before you write any code.

### Step 2: Keyboard Games

Change the KEYS table. Letters are plain strings; special keys come from pynput:

```cpp
KEYS = {
    "left": Key.left,   "right": Key.right,       # arrow keys
    "accelerate": Key.up,  "reverse": Key.down,
    "jump": Key.space,
    "boost": Key.shift_l,                         # Key.shift_r for the right one
}
```

Other names you can use:  `Key.ctrl`, `Key.alt`, `Key.enter`, `Key.tab`, `Key.esc`.

**Hold vs Tap:** The `hold()` function keeps a key down for as long as the control is on. Some actions want a single press instead *(fire once, toggle, restart)*. For those, press and release on the moment the control turns on:


```cpp
prev = {}

def tap_on_rise(name, on):
    if on and not prev.get(name, False):          # the control just switched on
        kb.press(KEYS[name]); kb.release(KEYS[name])
    prev[name] = on
```
Use `hold()` for things like driving, `tap_on_rise()` for things like "toggle camera".

Several games, one script. Keep a table per game and choose at start-up:

```cpp
import sys
PROFILES = {
    "rocket": { ... the table above ... },
    "arrows": { ... },
}
KEYS = PROFILES[sys.argv[1] if len(sys.argv) > 1 else "rocket"]
```
Run it with `python key_bridge.py arrows`.

Test in a text box first. Do the Notepad check from Stage 4, then move to the game's practice mode.

### Step 3: Mouse games

Use tilt as a speed, not a position. Each time a line arrives, move the cursor by an amount proportional to the steering:


```cpp
from pynput.mouse import Controller as Mouse, Button
mouse = Mouse()
MOUSE_GAIN = 0.5            # pixels per degree, per update

# inside the loop, for every valid line:
mouse.move(int(steer * MOUSE_GAIN), 0)
```

At 50 updates per second, full tilt (35°) moves about 875 pixels per second with this gain. Tune it. For clicks, use `mouse.press(Button.left)` and `mouse.release(Button.left)`, the same way as keys.

Games that capture the pointer (first-person style) may treat injected mouse movement differently, so test before you rely on it.

### Step 4: Gamepad games (smooth steering)

Keys are `on/off`, so steering is always full lock. A gamepad has a stick with a continuous range, which suits our tilt value well. 

On Windows, the vgamepad library creates a virtual Xbox controller: `pip install vgamepad`

It needs the ViGEmBus driver installed on the system *(the library's instructions explain it)*. Then:


```cpp
import vgamepad as vg
pad = vg.VX360Gamepad()

x = max(-1.0, min(1.0, steer / 35.0))                # -35..35 degrees -> -1..1
pad.left_joystick_float(x_value_float=x, y_value_float=0.0)
pad.right_trigger_float(value_float=1.0 if accelerate else 0.0)
if jump: pad.press_button(button=vg.XUSB_BUTTON.XUSB_GAMEPAD_A)
else:    pad.release_button(button=vg.XUSB_BUTTON.XUSB_GAMEPAD_A)
pad.update()                                         # send everything to the system
```

**Now steering is proportional:** a small tilt gives a gentle turn. <br>Two catches: 
- It's Windows only, and the game must actually accept a gamepad. 
- Browsers usually only report a pad after you press a button on it once.

### Choosing at a glance
|Game wants	|Output	|Steering feels
|--|--|--|
|Keyboard keys	|pynput keyboard	|on/off
|Mouse movement	|pynput mouse	|continuous (as speed)
|Gamepad axes	|vgamepad	|continuous (as position)


<div class="sp-fact-box">
  <div class="sp-fact-title">Challenge:</div>
Make a profile for a game of your choice. Start by writing down which of its controls are holds and which are single presses.
</div>

## 🕳️ Rabbit Hole 4: Certificates, the full story
### The Problem

Encryption alone isn't enough. If a stranger set up their own device and your phone encrypted its traffic to that device, the encryption would be perfect and the result useless. Before sending anything private, the phone needs an answer to "am I really talking to the ESP32?". That is what a certificate answers.

### The Idea Behind It: Key Pairs

A key pair is two numbers that belong together:
- The private key, which only the owner ever sees
- The public key, which anyone can have

**They have one Useful Property:** Something signed with the private key can be checked with the public key, but not forged. During the handshake, the ESP32 signs some handshake data, and the phone checks the signature using the public key. If it checks out, whoever answered must hold the private key.

**That still leaves One Question:** How does the phone know the public key belongs to the ESP32 and not to an impostor who handed over their own? That's the job of the certificate.

### What a Certificate Contains

A certificate is a small structured document:
|Field	|Meaning|
|--|--|
|Subject	|Who this is
|Subject Alternative Name (SAN)	|The names or IPs it is valid for
|Public key	|The ESP32's public key
|Validity	|Not before, not after
|Issuer	|Who vouches for it
|Signature	|The issuer's signature over all of the above

The signature is what makes it trustworthy. Change one letter and the signature no longer matches.

### The Chain of Trust

- Browsers and operating systems ship with a list of root certificate authorities (CAs) they trust. A real website's certificate is signed by a CA, or by an intermediate that a CA signed, so the browser can follow the chain up to a root it already trusts.

- Our certificate is self-signed: the Issuer and Subject are the same. There's no chain, only a certificate vouching for itself. The browser has no reason to trust it, hence the warning. The encryption underneath is still real. What's missing is proof of identity.

- Why can't we get a proper one? CAs issue certificates to names or addresses that they can verify you control. `192.168.4.1` is a private address, and every ESP32 in the world uses it, so publicly trusted CAs won't issue for it. That's by design, not an oversight.

### The command, flag by flag

```cpp
MSYS_NO_PATHCONV=1 openssl req -x509 -newkey rsa:2048 -nodes -days 3650 \
  -keyout key.pem -out cert.pem \
  -subj "/CN=SiliconPen" \
  -addext "subjectAltName=IP:192.168.4.1"
```
|Part	|Meaning|
|--|--|
|req	|OpenSSL's tool for certificate requests
|-x509	|Don't make a request for a CA. Make a finished, self-signed certificate
|-newkey rsa:2048	|Create a new RSA key pair, 2048 bits. The heavy maths happens here, on the PC
|-nodes	|Leave the private key unencrypted ("no DES"). The ESP32 can't type a password at boot. Newer OpenSSL versions also call this -noenc
|-days 3650	|Valid for about ten years
|-keyout, -out	|Where the private key and the certificate go
|-subj "/CN=SiliconPen"	|A human-readable label. Browsers don't use it for matching
|-addext "subjectAltName=IP:192.168.4.1"	|The addresses this certificate is valid for
|MSYS_NO_PATHCONV=1	|Windows Git Bash only. Stops it rewriting /CN=... as a file path

**Why the SAN Matters:** Modern browsers check the **Subject Alternative Name** when deciding whether a certificate fits the address you typed, and they ignore the old **Common Name** for that. If the IP isn't in the SAN, you get a **name-mismatch error** on top of the trust warning. *IP addresses are written IP:... and domain names DNS:....*

### The Files and their Formats
|Format	|What it is	|Used for
|--|--|--|
|PEM	|Text, the base64 between -----BEGIN...----- lines	|What OpenSSL makes; easy to copy and paste
|DER	|The same data as raw binary	|Compact; easy to embed as bytes
|.h array	|The DER bytes written as a C array	|Compiled into the firmware

Our conversion chain was `PEM → DER → C` array. `cert.h` holds the public certificate. `key.h` holds the private key, and the ESP32 needs both because it must prove it owns the key.

Look inside your own certificate

```cpp
openssl x509 -in cert.pem -noout -subject -issuer -dates
openssl x509 -in cert.pem -noout -text
```
Things to Find:
- Subject and Issuer are identical. That's what "self-signed" means.
- The validity dates.
- The SAN with your IP.
- The key size (2048 bit).

**Exercise (optional):** Join the ESP32's Wi-Fi from your laptop and run:
`openssl s_client -connect 192.168.4.1:443`

You'll see the certificate the ESP32 actually sends, plus the details of the TLS session. *(Close the phone's page first, because the server only keeps a few connections open.)*

### Expiry, Regenerating, and Key safety
|Situation	|What to do|
|--|--|
|The ESP32's IP changed	|Regenerate with the new IP in the SAN and re-upload the firmware
|The certificate expired	|The browser rejects it. Regenerate
|The key was published (like ours)	|Treat it as a demo key. Never reuse it for a real device

Check expiry with `openssl x509 -in cert.pem -noout -dates`. Real, publicly trusted certificates are valid for well under a year and renew automatically. A ten-year certificate is a demo convenience.

**Remove the Warning for Good:** your own mini-CA (optional)

You can make the warning disappear by acting as your own certificate authority: 
- create a CA, 
- sign the ESP32's certificate with it, and 
- tell the phone to trust your CA.

```cpp
# 1. Your CA, made once
openssl req -x509 -newkey rsa:2048 -nodes -days 3650 \
  -keyout ca.key -out ca.pem -subj "/CN=SiliconPen Demo CA"

# 2. A key and a request for the ESP32
openssl req -newkey rsa:2048 -nodes -keyout key.pem -out esp.csr -subj "/CN=SiliconPen"

# 3. Sign it, adding the SAN
printf "subjectAltName=IP:192.168.4.1" > san.ext
openssl x509 -req -in esp.csr -CA ca.pem -CAkey ca.key -CAcreateserial \
  -days 825 -extfile san.ext -out cert.pem
```
Convert `cert.pem` and `key.pem` as before. Then install `ca.pem` on the phone as a trusted certificate. Know the trade-offs before you try it:

The CA key is powerful. Anyone holding `ca.key` can create certificates that your phone will trust for any site. Never publish it, and remove the CA from your phone when you're done.

Phones differ. iPhones need the profile installed and then fully trusted in a separate settings step. Android's behaviour varies by version and by app. Apple also limits how long certificates from user-installed CAs may be valid, which is why I used 825 days rather than ten years.


It's a lot of setup for a demo. Most readers should accept the warning and move on.

## 🕳️ Rabbit Hole 5: Secure contexts and TLS

### Why Browsers Lock the Sensors Away

A phone's motion sensors reveal more than you'd expect. Security researchers have shown that motion data can hint at things like what a person is typing or what they're doing. Since any web page can ask for it, browsers decided that sensors shouldn't be handed to pages that could have been tampered with on the way to you.

A plain `http://` page can be read and changed by anyone on the network path. A page served over HTTPS can't be quietly modified in transit. So browsers made HTTPS a condition for sensitive features, and a page that qualifies is said to run in a secure context.

### What Counts as Secure
|Page loaded from	|Secure context?|
|--|--|
|https:// with a certificate the browser accepts or the user has clicked through	|yes
|http://localhost (a special case, for developers)	|yes
|http://192.168.4.1 (plain HTTP to a network address)	|no

Browsers keep a ready-made answer for you: `window.isSecureContext`. That's the line we used in Stage 3.

### Why the "easy" Workarounds Don't Work
Host the page on GitHub and have it send data to the ESP32. The page is HTTPS, but it would be talking to plain http://192.168.4.1. Browsers block an HTTPS page from making plain-HTTP requests (mixed content), because it would defeat the point.

Android browser flag. Chrome on Android has a developer setting that marks chosen insecure addresses as secure. It works, but only on Android, and every reader would have to find and change a hidden setting.
The HTTP message, with and without HTTPS

HTTPS doesn't change the message. It wraps it. A request from our page looks like this:

```cpp
POST /command HTTP/1.1
Host: 192.168.4.1
Content-Type: text/plain
Content-Length: 11
User-Agent: ...
Accept: ...
(more headers...)

12.5,1,0,0,1
```
The thing we actually wanted to say is the last line: `11 bytes`. Everything above it is overhead, and it's repeated with every request. The reply has headers too. Remember this picture, because it's the core problem the WebSocket article will solve.


<div class="sp-fact-box">
  <div class="sp-fact-title">Try It:</div>

Join the ESP32's Wi-Fi from your laptop and open https://192.168.4.1 in a desktop browser. The page's sending loop starts as soon as it loads, so the heartbeat is sent even though the laptop has no sensors. 
- Open the developer tools (F12), 
- choose the Network tab, and 
- click one of the command requests. 

You can see the full headers, how big they are compared with the 11 bytes of payload, and the timing of each request. *(You'll lose internet on the laptop while it's on the ESP32's network.)*  

</div>

### What TLS does, step by step

TLS is the protocol that builds the encrypted tunnel under HTTPS. A simplified connection looks like this:

- **Hello:** The phone says which encryption methods it supports and sends a random number.
- **Hello back and certificate:** The ESP32 chooses a method, sends its own random number and sends its certificate.
- **Verification:** The phone checks the certificate: dates, name or IP, and who signed it. This is where our self-signed warning appears.
- **Agreeing on a Secret:** The two sides use the key pair and the random numbers to arrive at the same secret session key. The key is never sent over the air. (The exact maths depends on the TLS version and the methods chosen. A good mental picture: both sides mix their own private colour into a shared one, and the same final colour appears on both sides, though someone watching only sees the mixtures.)
- **Encrypted Conversation:** From here on, all data is encrypted with the session key.
Two kinds of encryption, and why

|	|Asymmetric (key pairs)	|Symmetric (shared session key)|
|--|--|--|
|Used for	|The handshake: proving identity, agreeing on a secret	|The actual data
|Speed	|Slow, heavy maths	|Fast
|Cost on the ESP32	|Large, but only at the start	|Small, per message

<sp-line>The design is clever: use the slow, secure method once to agree on a secret, then switch to the fast method for everything else.</sp-line>

### What This Costs the ESP32

Each secure connection needs memory for the encryption state, and the handshake takes real processor time. 

Two consequences shaped this project:
- One request at a time. If the page opened many connections at once, the ESP32 could run out of memory.
- A small connection limit. The server only keeps a handful of secure connections open at once, so several phones or tabs will interfere with each other.

Browsers reuse a connection for later requests (called keep-alive), so the heavy handshake should happen once, not 30 times a second. But every request still carries its headers, and still has to wait for its response.

### Measure it, don't Take my Word for It:

- Reload the page and watch the round-trip time on the status line. 
- Compare the first request with the ones after it. 
- The difference is roughly the handshake.
- Print `ESP.getFreeHeap()` before starting the server, after starting it, and with one and then two clients connected (as in Stage 3).
- Find out how many simultaneous connections your setup really supports.

### Why plain http:// stops working

- HTTPSServer listens only on port 443, the HTTPS port. 
- Typing http://192.168.4.1 points the browser at port 80, where nothing is listening, so the connection is refused. 
- If it still loads, the old firmware is running.

## 🕳️ Rabbit Hole 6: Phone orientation (alpha, beta, gamma)
### Where the Numbers Come From

A phone contains several small sensors:
- an accelerometer (measures acceleration, which includes gravity, so it knows which way is down)
- a gyroscope (measures how fast the phone is rotating)
- a magnetometer (a compass)

The operating system combines them (sensor fusion) into three angles, which the browser passes to the page as deviceorientation events, typically many times per second. The rate depends on the phone.

### The Three Angles

Imagine the phone lying flat on a table, screen up, in its natural (portrait) position:
|Angle	|Rotation	|Range	|Imagine|
|--|--|--|--|
|alpha	|spin around the vertical axis (like a turntable)	|0 to 360°	|pointing the phone in different compass directions
|beta	|tilt front to back	|−180 to 180°	|lifting the top edge toward you, or away
|gamma	|tilt left to right	|−90 to 90°	|raising the left or right long edge

**Alpha is poor for Steering:** It's measured relative to a starting direction (or a compass), and the zero point is arbitrary. It can drift, and it depends on the magnetometer.

**Beta and Gamma** come mainly from gravity, so they're stable and well suited to tilting.

**The Big Catch:** angles belong to the phone, not the screen

**The angles are tied to the phone's physical body.** They don't change when the screen rotates to landscape. That's why a control scheme that works in portrait can seem to "swap axes" in landscape.

**Think about what a steering wheel motion is:** turning the phone in the plane of its own screen while it faces you.

|Held like a wheel in...	|The angle that mainly responds|
|--|--|
|Portrait	|gamma
|Landscape	|beta

That's why the controller reads beta: we hold the phone in landscape like a gamepad. If you hold it differently, a different angle responds. *(This is how it behaves in my experience, but check it on your own phone with the viewer below.)*

### Two More Landscape Facts:

Left and right landscape differ. Rotating the phone `90°` one way or the other flips the sign of the angle, so tilting right can produce a negative number. The fixes are to calibrate again, swap the A and D mapping, or flip the sign in the page. 

**A Neater Fix**: the page can read `screen.orientation.angle` and invert the steering when it detects the other landscape. The wraparound seam. Beta runs from `−180° to 180°`, so there's a point where it jumps from one end to the other. That's why the steering maths in *Stage 1* had a wraparound fix.

### See It Yourself: A Tiny Viewer

Make this a separate page. Like the Stage 1 page, it must be served over HTTPS, so GitHub Pages is the easiest place:


```cpp
<button id="go">Start</button>
<pre id="out"></pre>
<script>
document.getElementById("go").onclick = async () => {
  if (typeof DeviceOrientationEvent.requestPermission === "function") {
    if (await DeviceOrientationEvent.requestPermission() !== "granted") return;
  }
  window.addEventListener("deviceorientation", e => {
    out.textContent =
      "alpha " + (e.alpha ?? 0).toFixed(0) + "\n" +
      "beta  " + (e.beta  ?? 0).toFixed(0) + "\n" +
      "gamma " + (e.gamma ?? 0).toFixed(0) + "\n" +
      "screen angle " + screen.orientation.angle;
  });
};
</script>
```
**Then Try:**

- Hold the phone upright in portrait and turn it like a steering wheel. Which number moves?
- Rotate to landscape and do the same.
- Rotate to the other landscape and check whether the sign flips.
- Lay it flat and spin it on the table. That's alpha.

### Beyond Tilt: Other Motion Events

`deviceorientation` gives you position, meaning how the phone is tilted right now. 
<br>**Another Event,** `devicemotion`, **gives you change:** 
- How fast it is accelerating and rotating. 
- It's the right tool for gestures like 
  - shake to jump or 
  - flick to boost, 
- where you care about a sudden movement more than a steady angle.

### Challenges

- Add a **second axis** *(tilt forward and back)* using the other angle, and use the state contract from **Rabbit Hole 2** to carry it.
- Make the page flip the steering sign automatically for the other landscape direction.
- Use `devicemotion` to trigger **JUMP** with a flick of the wrist.

## 🕳️ Rabbit Hole 7: LittleFS and Flash Storage
### The ESP32's Three Kinds of Memory
|Memory	|Holds	|Survives power-off?	|Size (typical)|
|--|--|--|--|
|RAM	|Variables, the running program's working data	|No	|a few hundred KB
|Flash	|Your firmware, plus any files	|Yes	|4 MB on most DevKits
|Special-purpose (NVS, RTC memory)	|Small settings, data kept through deep sleep	|Depends	|tiny

The webpage lives in flash, next to the firmware. When the phone asks for the page, the ESP32 reads it from flash, a bit at a time, and sends it out. **Nothing is permanently held in RAM.**

**How Flash is Divided:** The Partition Table<br>
Flash is carved into labelled regions called partitions, listed in a partition table. A typical layout looks like this:

|Partition	|Purpose|
|--|--|
|bootloader	|Starts the chip
|partition table	|The map itself
|NVS	|Small key-value settings
|app (often two)	|Your firmware. Two copies allow over-the-air updates
|data partition	|Space left over for files

That data partition is where **LittleFS** lives. In the Arduino framework it carries the legacy label spiffs, even when the filesystem on it is LittleFS, so don't be confused if you see that name in a partition file. How big it is depends on the partition table your board uses, and it's often somewhere around 1.5 MB on a 4 MB board.

### You can ask the ESP32 what you've actually got:

```cpp
Serial.printf("Used %u of %u bytes\n",
              (unsigned)LittleFS.usedBytes(), (unsigned)LittleFS.totalBytes());
```
To use a different layout, PlatformIO lets you choose a partition table with `board_build.partitions`. Bigger filesystem means smaller firmware space, so it's a trade.

### Why a Filesystem At All?
|	|Page inside the firmware (as in the last article)	|Page in LittleFS
|--|--|--|
|Editing	|A text string inside C++	|A normal .html file in a normal editor
|Changing a colour	|Recompile and upload the firmware	|Upload only the filesystem image
|Several files	|Awkward	|Natural (HTML, CSS, JS, images)
|Needs extra setup	|No	|Yes, one platformio.ini line and one extra upload

For a page this size, the filesystem is the better tool.

### LittleFS versus SPIFFS

**The older ESP32 filesystem was SPIFFS.** LittleFS replaced it because it handles power loss better, supports real directories, and spreads writes more evenly across the flash. For new projects, use LittleFS.

What **"Upload Filesystem Image"** really does,
- PlatformIO takes everything in your data/ folder.
- A tool packs it into a single binary image in LittleFS format.
- The uploader writes that image to the data partition's address in flash.

### Two Consequences:

- It replaces the whole partition. Any file your ESP32 created while running is wiped by the next filesystem upload.
- It's separate from the firmware upload. The two images go to different parts of flash. That's why the troubleshooting table keeps repeating "did you upload both?".

### Why `LittleFS.begin(true)`?

The `true` means format the partition if it can't be mounted. On the very first boot, or after a flash is erased, the partition has no filesystem yet, and the format step creates one. That can take a while the first time, which is why a first boot sometimes seems slow. An image upload normally provides the filesystem already.

### Why the page is sent in 512-byte pieces?

```cpp
uint8_t buf[512];
size_t n;
while ((n = f.read(buf, sizeof(buf))) > 0) res->write(buf, n);
```

**This streams the file:** read a small piece, send it, repeat. The alternative is loading the entire page into RAM first. RAM is scarce *(and TLS is already hungry)*, so streaming lets the page be as large as the filesystem allows.

### Flash Wears Out

Flash memory survives a limited number of erase-and-rewrite cycles per sector, usually quoted in the tens of thousands or more. Reading is unlimited, and our page is only ever read. But if your own project writes to flash constantly *(a log written every second, say)*, you can wear it out. Rule of thumb: write rarely, and keep frequently changing values in RAM.

### See It Yourself

List the files, to confirm what the upload really contains:

```cpp
void listFiles() {
  File root = LittleFS.open("/");
  File f = root.openNextFile();
  while (f) {
    Serial.printf("%-20s %6u bytes\n", f.name(), (unsigned)f.size());
    f = root.openNextFile();
  }
}
```
Write a file from code, then see it survive a reboot (once per boot is perfectly safe):

```cpp
File f = LittleFS.open("/boots.txt", "r");
int boots = f ? f.parseInt() : 0;
if (f) f.close();
f = LittleFS.open("/boots.txt", "w");
f.print(boots + 1);
f.close();
Serial.printf("Boot number %d\n", boots + 1);
```

Reset the board a few times and watch the counter climb. Then run Upload Filesystem Image again and watch it start from 1, because the new image replaced the partition.

### Challenges

- Check how large your `index.html` is *(ls -l data/ in a terminal)*, and compare it with the free space.
- Split the page into `index.html`, `style.css` and `app.js`. Each file needs its own route, because the server only answers addresses you've registered.
- **Advanced:** compress the page with gzip, store it as `index.html.gz`, and send it with a **Content-Encoding:** gzip header. How much does the transfer shrink?

## 🕳️ Rabbit Hole 8: Serial Communication and Parsing

### What "serial" Means?

- The ESP32's serial port *(a UART)* sends data one bit at a time over a single wire. 
- A second wire carries data the other way. 
- Both sides must agree on 
  - a speed, 
  - the baud rate, because there's no shared clock wire. 
- If the speeds don't match, the receiver samples at the wrong moments and you get garbage, which is why the monitor shows nonsense when its baud rate is wrong.

### Each byte is wrapped in a small frame:

```cpp
idle ─┐ start │ d0 d1 d2 d3 d4 d5 d6 d7 │ stop ┌─ idle
          └─bit─┴───── 8 data bits ────┴─bit─┘
```
That's the common `"8N1"` setting **(8 data bits, no parity, 1 stop bit)**. Every byte costs 10 bits on the wire.

### What the USB Cable Does?

Your laptop doesn't have a **UART**, but it does have **USB**. Most ESP32 DevKit boards include a small **USB-to-serial** bridge chip *(often a CP210x or CH340)* between the USB port and the ESP32's UART. To the laptop, the bridge appears as a virtual COM port. That's what `pyserial` opens.

Those bridges also have two control lines, **DTR** and **RTS**. On many boards they are wired to the ESP32's reset and boot-mode pins through a small circuit, so that upload tools can restart the chip automatically into programming mode. The side effect is that opening a serial port can reset the board. That's the reason our script sets `dtr` and `rts` to `False` before it opens the port.

Boards with native USB *(such as some ESP32-S3 boards)* work differently and may not use a separate bridge. If your board behaves differently from what's described here, check its documentation.

### Do the arithmetic

*At 115200 baud:*
```
Each byte takes 10 bits. That's about 87 µs.
The theoretical maximum is about 11.5 KB/s.
Our line, S,12.5,1,0,0,1 plus the newline, is about 15 bytes. It takes roughly 1.3 ms to send.
At 50 lines per second, that's about 0.75 KB/s, under a tenth of what the link can carry.
```
So the serial link is nowhere near the bottleneck. *(This also means you could go to 100 or more lines per second before it mattered.)*

### A Stream has No Message Boundaries

Serial delivers a stream of bytes. Nothing marks where one message ends. We have to add that ourselves, and our protocol does it in three ways:

- A newline ends every line. readline() collects bytes until it sees one.
- A start marker (S,) lets the receiver ignore boot messages and debug prints.
- Checking the field count and type rejects lines that arrived damaged. If Python opens the port in the middle of a line, the first line it sees is a fragment, and the check discards it.

That's why the Python script wraps parsing in `try/except`: a bad line is dropped, not allowed to crash the bridge.

### Parsing on Both Ends

Python splits the text and converts each piece:

```cpp
v = line.split(",")            # ["S", "12.5", "1", "0", "0", "1"]
steer = float(v[1])            # text to number
accelerate = v[2] == "1"       # text to True/False
```
C++ on the ESP32 uses `sscanf`, which tries to read values according to a pattern and returns how many it managed:

```cpp
if (sscanf(body, "%f,%d,%d,%d,%d", &s, &a, &r, &j, &b) == 5) { /* all five arrived */ }
```

Always check that count. A short or malformed line returns less than 5, and ignoring that would leave half-updated state.

### Why We Send the Whole State Every Time

We could have sent events: `"W pressed"`, `"W released"`. It would use less data, but it has a nasty weakness. If a single `"W released"` message were lost, the game would think `W` was held forever.

Instead, every line says what everything is right now. A lost line is simply replaced by the next one 20 ms later, so the error fixes itself. Constantly repeating the state also gives us the failsafe for free: *if lines stop arriving, something has gone wrong.*

### The Hidden Danger: A Growing Backlog

The operating system buffers incoming serial bytes. If Python reads slower than lines arrive *(say it's busy doing something else)*, the lines queue up, and you end up responding to input from a second ago. Since each line holds the full state, older lines are worthless, so you can discard them and keep only the newest:

```cpp
def latest_line(ser):
    line = ser.readline()                   # wait for at least one line
    while ser.in_waiting:                   # then take whatever else is already waiting
        line = ser.readline()
    return line.decode(errors="ignore").strip()
```

This isn't needed for the script as it stands, but it matters the moment you add heavier work to the loop. It only works because we send full state, and that's a good example of why protocol design matters.

### Measure Your Own Link

Is the stream really 50 lines per second, and how steady is it?

```cpp
import time
count, start, prev, worst_gap = 0, time.perf_counter(), None, 0.0
while time.perf_counter() - start < 10:
    if ser.readline().startswith(b"S,"):
        now = time.perf_counter()
        if prev: worst_gap = max(worst_gap, now - prev)
        prev = now
        count += 1
print(count / 10, "lines/s, worst gap", round(worst_gap * 1000), "ms")
```

Run it while you're using the controller. The worst gap shows hiccups that an average hides. Note any large gaps, and try the test again while the phone page is busy.

### Text or Binary?
|	|Text (what we use)	|Binary|
|--|--|--|
|Example	|S,12.5,1,0,0,1	|A few raw bytes: a start byte, the steering as a whole number, the buttons packed into one byte, a checksum
|Size	|about 15 bytes	|about 5 bytes
|Readable by eye	|Yes	|No
|Easy to debug	|Yes	|Needs tools

At our data rate, readability wins. Binary becomes worth it when you need much higher rates or have many more values.

### Challenge: Add a Checksum

A checksum lets the receiver detect corruption. A simple version XORs all the bytes of the line and appends the result:

```cpp
// ESP32
char line[40];
int n = snprintf(line, sizeof(line), "S,%.1f,%d,%d,%d,%d",
                 ctl.steering, ctl.accelerate, ctl.reverse, ctl.jump, ctl.boost);
uint8_t sum = 0;
for (int i = 0; i < n; i++) sum ^= line[i];
Serial.printf("%s*%02X\n", line, sum);          // e.g.  S,12.5,1,0,0,1*5A
```

```cpp
# Python
body, _, given = line.partition("*")
calc = 0
for ch in body:
    calc ^= ord(ch)
if given and int(given, 16) == calc:
    ...                                          # the line is intact: parse body
```
Then deliberately corrupt a line to prove that it gets rejected.

### More Challenges

Make the ESP32 accept commands from the laptop too *(for example, a letter that turns an LED on)*, by reading Serial in `loop()`. Serial is two-way.
Lower the baud rate until the stream starts to lag. At what point does it break?

## 🕳️ Rabbit Hole 9: The Roads Not Taken

The route in this article isn't the only one, and it isn't the shortest. I took it because every detour taught something. Here are the other roads, what each would have bought us, and why I didn't take it.

### The Detours Around the HTTPS Wall
|Road	|How it works	|Why not|
|--|--|--|
|Android browser flag	|Chrome on Android has a developer flag (search for "treat insecure origins as secure") that you can point at http://192.168.4.1	|Android only, and every reader must dig through hidden settings. It also teaches nothing
|Host the page on GitHub	|The page arrives over HTTPS, then talks to the ESP32	|The browser blocks an HTTPS page from calling a plain-HTTP address (mixed content), so the ESP32 would need HTTPS anyway
|A native phone app	|Apps aren't bound by the browser's secure-context rule	|You'd be building and installing an app for every phone type, which is a different project
|A web server on the laptop	|Python serves the page, and the ESP32 isn't needed at all	|The phone would still reach it over a plain network address, so the same secure-context rule applies. It also skips everything about the ESP32 that this series is about

A pattern emerges: every road that keeps the phone's browser as the sensor eventually needs HTTPS. The restriction is the real constraint, and the only choice is where you pay for it.

### The roads around the Python Script
|Road	|How it works	|Trade-off|
|--|--|--|
|ESP32 as a Bluetooth keyboard	|The ESP32 pretends to be a BLE keyboard, so the laptop sees real key presses and needs no script	|Libraries exist, but they're sensitive to ESP32 core versions, so pairing and compatibility need checking. Worth trying
|Native USB HID	|Some ESP32 chips (such as the S2 and S3) can present themselves to the laptop as a keyboard or gamepad over the USB cable	|The classic ESP32 DevKit can't, because its USB port goes through a bridge chip. It needs different hardware
|A virtual gamepad	|The Python script feeds a virtual controller instead of the keyboard (Rabbit Hole 3)	|Windows-specific, but gives smooth steering

The Python bridge isn't the best way to get input into a computer. It's the most transparent one, because you can read every byte, print it and change it. Hiding it inside a Bluetooth stack would remove the thing we're trying to learn.

**The road we'll take next: WebSockets**

Everything slow in *Stage 5* comes from one habit: a full request and response for every update. Look back at the message from *Rabbit Hole 5*: 11 bytes of payload, wrapped in a pile of headers, each one waiting for a reply.

### A WebSocket Works Differently:

```cpp
HTTP (what we built)                                     WebSocket
─────────────────────                    ─────────────────────
connect (kept alive)                                       connect once, then "upgrade"
POST + headers ──►                                   ──► tiny frame
          ◄── response + headers                     ──► tiny frame
POST + headers ──►                                   ◄── tiny frame (ESP32 can speak first)
          ◄── response + headers                     ──► tiny frame
(each one waits for the last)                          (no turn-taking)
```

### What Changes:

- One conversation, kept open. The connection starts as an ordinary HTTP request, then upgrades. After that it stays open both ways.
- Tiny frames. Each message carries only a few bytes of framing around the payload. As I understand the standard, that's about 2 to 6 bytes on top of your data, against the hundreds of bytes of HTTP headers. Verify the figure on your own traffic before quoting it.
- No waiting. The page can send the next update without waiting for a reply, and the ESP32 can send data to the phone without being asked.
- Same cost on the ESP32's memory side. A WebSocket is still one connection, so the heap use is similar. What goes away is the per-request overhead.

**One Thing It Doesn't Change:** the sensor rule. 
- A page that reads motion data must still come from a secure context. 
- That means the WebSocket would have to be a secure one `(wss://)`, over the same certificate we generated. 
- The certificate work in this article isn't wasted, because the next version builds on it.

### A Fair Comparison

To make the comparison honest, change only the transport:

The same phone, in the same place, with the same page, payload and send rate
the same measurements each time: average, 95th-percentile and worst round-trip time, how many messages were lost or late, and how many were in flight at once

I'll collect the same numbers from this HTTPS version. If you're following along, take yours now *(the page's status line shows each round-trip time)* so you can compare your own before and after.


<div class="sp-fact-box">
  <div class="sp-fact-title">Do Try Out:</div>
Write down the typical and worst round-trip time you see while playing.
<br>Play for a few minutes and note when the delay feels worst. Is it when you steer and press buttons at the same time?
<br>Try the same page from a phone held closer to the ESP32, and then from farther away.
</div>

<hr class="section-divider"/>

# Conclusion

### What We Built

A phone that works as a game controller:

- The phone reads its own tilt and your touches, and turns them into a small bundle of values.
- The ESP32 creates its own Wi-Fi network, serves the controller page from its flash storage, and receives that bundle over HTTPS.
- The laptop reads the ESP32's serial stream and presses keys, so any keyboard game responds.

### What We Learned

- A button press is a web request with data attached. Everything else (POST, HTTPS, WebSockets) is a better way of doing that one job.
- Browsers guard sensors. Our controller stopped working because of where the page came from, and fixing that taught us what HTTPS, TLS and certificates really are.
- A certificate is an ID card, and a private key is the secret that proves it's yours. Ours is self-signed, which is why the browser complained.
- A filesystem separates the page from the firmware. You can change the page without recompiling anything.
- Design the message, then the code. The state contract, one agreed line of text, is what let three separate programs work together.
- Always plan for the connection to disappear. The heartbeat and the failsafes were what turned a demo into something safe to play.
- Measure before you blame. The delay isn't magic. It's the cost of the request-and-response habit, and we can put a number on it.

### Where To Go Next
- Retarget the controller. Use the "Make it your own" toolkit to build a controller for a different game: other keys, mouse movement, or a gamepad with smooth steering.
- Add Inputs. A shake to jump, a second axis, or more buttons through the state contract.
- Swap the transport. Next, we replace the HTTP leg with a WebSocket and compare the numbers.
- Go wireless all the way. Try the Bluetooth keyboard or native USB routes from Rabbit Hole 9.
- Share it. If you build a controller for a game I haven't tried, I'd love to see it.

**Everything in this article is in the repository:** [Wireless Game Controller](https://github.com/Rishi-SrivastavaECE/Wireless-Game-Controller). If you got stuck, the Troubleshooting table is the place to start, and if you got unstuck in some creative way, tell me, because that's how this article improves.

Thanks for following the whole way through. See you in the next one, where we make this thing feel instant.
