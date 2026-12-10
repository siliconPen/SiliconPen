---
title: "ESP32 Wi-Fi: From Fundamentals to Implementation"
subtitle: "Understand, configure, and implement wireless communication using the ESP32."
description: "Learn ESP32 Wi-Fi from the ground up with this hands-on guide to wireless networking. Explore Wi-Fi modes, network connections, IP addressing, web servers, HTTP communication, WebSockets, and practical applications to build connected embedded systems and IoT projects."
date: "2026-12-06"
cover: "/images/guide-to-esp32/cover.png"
series: "guide-to-esp32"
order: 5
tags:
  - "ESP32"
  - "Wi-Fi"
  - "Wireless Connection"
draft: false
---

# Talking over Air – Wireless Connectivity

Today, we'll dive into one of the most famous features of the ESP32: its built-in Wi-Fi. We can finally get rid of those tangled wires and move to a more magical form of communication.

But Wi-Fi is much more than just connecting a device to your home router. Imagine controlling an LED from your phone, monitoring sensor readings from another room, or turning your ESP32 into a tiny web server that anyone on your network can access.


<div class="sp-rule-box">
  Sounds interesting? That's exactly what we'll be exploring.
</div>


We'll start with the fundamentals of Wi-Fi on the ESP32, understand how it connects to networks, and gradually work our way towards making devices communicate over the air.


![gemini_generated_image_gbt2scgbt2scgbt2.png](/images/esp32-wi-fi-from-fundamentals-to-implementation/gemini_generated_image_gbt2scgbt2scgbt2.png)



So, let's get connected!


<hr class="section-divider"/>

# Course Plan

Before we dive in, let's take a moment to understand how this course is structured.

A lot of tutorials introduce you to a bunch of technical terms, explain a few functions, show you some code, and then leave you to figure out how everything fits together. But that's not what we're doing here.

This course is divided into two parts:


### **Part 1 – The Fundamentals**

We'll explore the ESP32's Wi-Fi capabilities, understand the underlying concepts, and experiment with individual functions through practical code examples. The idea is to understand not just *what* a function does, but also *why* and *when* we use it.

### **Part 2 – Putting It All Together**: (*next article*)

Once we've covered the fundamentals, we'll move on to a proper project that uses Wi-Fi and other related functionalities. Rather than throwing a complete program at you, we'll build it step by step, explaining the relevant concepts and functions as we encounter them.

The goal is simple: by the end, you shouldn't just know a collection of Wi-Fi functions. You should understand how those smaller building blocks come together to form a working application.

## Online Simulator

A quick note about the online simulator: I haven't yet verified whether it supports Wi-Fi-based ESP32 programs reliably.

Until that's confirmed, the simulator facility won't be available for the Wi-Fi experiments in this course.

If support is confirmed in the future, I'll update the relevant articles and notify subscribers through email. You can subscribe to our free newsletter or follow me on LinkedIn (links available on the About page) to stay updated.


## Requirements
- ESP32 DevKit (**Must Be WiFi Enabled**)
- USB cable
- Phone or another Wi-Fi-enabled device
- Laptop with VS Code + PlatformIO


<hr class="section-divider"/>

# Let's Start with an Overview
## What are we actually trying to understand?
Our starting hardware is the classic ESP32-WROOM-32 module (*Da Chip on your devkit*). 

![screenshot-2026-12-07-102500.png](/images/esp32-wi-fi-from-fundamentals-to-implementation/screenshot-2026-12-07-102500.png)

It has an integrated **2.4 GHz Wi-Fi** radio supporting IEEE 802.11 b/g/n. This means the ESP32 can communicate wirelessly with conventional Wi-Fi networks and other devices.


<div class="sp-fact-box">
<p>But here's the interesting part:</p>
Your ESP32 doesn't necessarily need an existing Wi-Fi router to communicate with another device.
</div>


It can join a network, create its own network, or do both simultaneously.
That's where our first three concepts come in.

## The three Wi-Fi operating modes
- Station mode (STA)
> The ESP32 joins an existing Wi-Fi network.

Think of your laptop connecting to your home router. The ESP32 behaves similarly and can communicate with devices on that network or access the internet through the router.

- Access Point mode (AP)
> The ESP32 creates its own Wi-Fi network.

Your phone or laptop can connect directly to it. No external router is required for this local connection.
This is particularly useful for configuring devices or controlling them through a local webpage.

- AP + STA mode
> The ESP32 joins an existing network while also providing its own access point.

This is useful when a device needs to communicate with an existing network while still allowing a user to connect directly to it.


![gemini_generated_image_y7pg28y7pg28y7pg.png](/images/esp32-wi-fi-from-fundamentals-to-implementation/gemini_generated_image_y7pg28y7pg28y7pg.png)


## Let's understand the difference physically
<sp-line>Imagine we're building a Wi-Fi-controlled robot.</sp-line>
- In **STA mode**, <br>The robot joins your home router. Your laptop communicates with it through the router.
- In **AP mode**, <br>The robot creates a network. Your laptop connects directly to the robot.
- In **AP + STA mode**, <br>The robot can join your home network while also exposing its own access point.

**Notice something:** Wi-Fi is the wireless communication mechanism. It doesn't automatically define how the devices exchange application data.

*For that, we'll eventually explore TCP/IP, HTTP, WebSockets and MQTT in later articles.*

<hr class="section-divider"/>

<sp-quiz title="Wi-Fi checkpoint">
  <sp-q>
    <q>Your ESP32 needs to connect to your home router. Which mode do you use?</q>
    <o correct>WIFI_STA</o>
    <o>WIFI_AP</o>
    <o>WIFI_AP_STA</o>
  </sp-q>
<sp-q>
    <q>You want your phone to connect directly to the ESP32 without a router. Which mode?</q>
    <o>WIFI_STA</o>
    <o correct>WIFI_AP</o>
    <o>WIFI_AP_STA</o>
  </sp-q>
<sp-q>
    <q>Does AP mode automatically give your phone internet access?</q>
    <o>Yes, always</o>
    <o correct>No, not by itself</o>
    <o>Only with bluetooth</o>
  </sp-q>
</sp-quiz>

<hr class="section-divider"/>

# Lesson 1: Creating a Wi-Fi Network

## Lab 01 — ESP32 as an Access Point

Enough talk, let's get our hands dirty!

We'll kick things off by exploring the ESP32's Access Point (AP) mode. Grab your laptop, fire up your ESP32, and get ready to spend the next hour experimenting.

By the end of this lab, you'll have your ESP32 broadcasting its own Wi-Fi network. But before we get into the details of how it all works, let's build it first and see it in action.

Time to get the ball rolling!
## Step 1 — Create the project
Create a new PlatformIO project:

| Setting | Value |
| :--- | :--- |
| **Board** | Espressif ESP32 Dev Module |
| **Framework** | Arduino |
| **Monitor speed** | 115200 |


![screenshot-2026-12-07-102905.png](/images/esp32-wi-fi-from-fundamentals-to-implementation/screenshot-2026-12-07-102905.png)

![screenshot-2026-12-07-103000.png](/images/esp32-wi-fi-from-fundamentals-to-implementation/screenshot-2026-12-07-103000.png)


## Step 2 — Upload the code

```cpp
#include <WiFi.h>

const char* ssid = "SiliconPen_ESP32";
const char* password = "12345678";

void setup() {
    Serial.begin(115200);

    WiFi.mode(WIFI_AP);

    bool result = WiFi.softAP(ssid, password);

    if (result) {
        Serial.println("Access Point Started!");

        Serial.print("Network Name: ");
        Serial.println(ssid);

        Serial.print("IP Address: ");
        Serial.println(WiFi.softAPIP());
    } else {
        Serial.println("Access Point Failed!");
    }
}

void loop() {
}
```

Put this code in the <code>src/main.cpp</code>, and hit upload! <br>People who aren't familiar with VS-Code and PlatformIO, may visit my previous article [VSCode+PlatformIO Setup](setting-up-vs-code-and-platformio-for-esp32-development) for details.


![screenshot-2026-12-07-103108.png](/images/esp32-wi-fi-from-fundamentals-to-implementation/screenshot-2026-12-07-103108.png)


## Step 3 — Observe the output
Open the Serial Monitor. You should see something similar to:

```cpp
Access Point Started!
Network Name: SiliconPen_ESP32
IP Address: 192.168.4.1
```

![screenshot-2026-12-07-200310.png](/images/esp32-wi-fi-from-fundamentals-to-implementation/screenshot-2026-12-07-200310.png)

The exact IP can depend on the configuration.

## Step 4 — Test the network
1. Open Wi-Fi settings on your phone.
2. Find SiliconPen_ESP32.
3. Connect using 12345678.
4. Check whether the phone reports that it is connected.

![whatsapp-image-2026-12-07-at-8.30.46-pm.jpeg](/images/esp32-wi-fi-from-fundamentals-to-implementation/whatsapp-image-2026-12-07-at-8.30.46-pm.jpeg)

<div class="sp-warning-box">
<p>Your phone may say "Connected without internet". That's expected. We've created a local Wi-Fi network, not an internet connection.</p>
</div>

**One important distinction:** connecting to the access point doesn't mean we've built a communication application yet. We've only established the wireless network. In a later experiment, we'll make the ESP32 respond to actual requests.

## Understanding the Code

Assuming most of you have had a few handshakes with Arduino, you should be familiar with things like `void setup()` and `void loop()`. If not, you can check out my [Arduino Basic Code](blink-with-an-external-led) before proceeding.

Moving ahead, let's break down the important bits of our program.

First, we have `#include <WiFi.h>`. This header provides the Wi-Fi interface for the ESP32's Arduino framework.

*Now, what's a library? Think of it as a collection of pre-written code, containing functions and other resources that we can use in our own programs instead of writing everything from scratch.*

Next, we have:

```cpp
const char* ssid = "SiliconPen_ESP32";
const char* password = "12345678";
```

The `const` keyword tells the compiler that we don't intend to modify these values during the program's execution. Here, we're storing our network name (SSID) and password.

You can name these variables whatever you like, but using meaningful names makes your code much easier to understand and maintain.

*And speaking of SSID, it's simply the technical term for the name of a Wi-Fi network.*

Moving on:

```cpp
WiFi.mode(WIFI_AP);
```

This tells the ESP32 which Wi-Fi operating mode to use. In our case, we're selecting `WIFI_AP`, which stands for Access Point mode. This allows the ESP32 to create and broadcast its own Wi-Fi network.

Next comes the interesting part:

```cpp
bool result = WiFi.softAP(ssid, password);
```

This function actually starts the Access Point using the SSID and password we defined earlier.

But notice something interesting: we're storing its return value in a `bool` variable called `result`. **Why?**

Well, `WiFi.softAP()` returns either `true` or `false`, depending on whether the Access Point was successfully started. This gives us a simple way to check whether our operation was successful.

And that's exactly what we're doing with the `if-else` statements that follow.

If `result` is `true`, we print a success message, display our network name, and retrieve the ESP32's local IP address using:

```cpp
WiFi.softAPIP();
```

This function returns the IP address assigned to the ESP32's Access Point interface. We'll understand why this address matters when we start communicating with the ESP32.

If the operation fails, the `else` block simply prints an error message.

And that's pretty much it! We've just instructed our ESP32 to create its own Wi-Fi network.

<hr class="section-divider"/>

# Lesson 2: Scanning nearby networks
When your ESP32 scans for Wi-Fi networks, it listens for wireless beacon frames and collects information about the networks it can detect. I'd suggest you to turn ON your laptop hotspot too!

We'll inspect four things:
- **SSID:** Network name.
- **RSSI:** Received signal strength, measured in dBm. Closer to zero generally means a stronger signal.
- **Channel:** The Wi-Fi channel the network is using.
- **Encryption:** Whether the network advertises security such as WPA/WPA2.

## Lab 02 — Your ESP32 as a Wi-Fi scanner
Replace your previous code with this:

```cpp

#include <WiFi.h>

void setup() {
    Serial.begin(115200);

    WiFi.mode(WIFI_STA);
    WiFi.disconnect();

    delay(1000);

    Serial.println("\nStarting Wi-Fi scan...");

    int networks = WiFi.scanNetworks();

    if (networks == 0) {
        Serial.println("No networks found.");
    } else {
        Serial.printf("%d networks found:\n\n", networks);

        for (int i = 0; i < networks; i++) {
            Serial.printf(
                "%d. SSID: %s | RSSI: %d dBm | Channel: %d | Encryption: %d\n",
                i + 1,
                WiFi.SSID(i).c_str(),
                WiFi.RSSI(i),
                WiFi.channel(i),
                WiFi.encryptionType(i)
            );
        }
    }

    WiFi.scanDelete();
}

void loop() {
}

```
**A small detail:** WIFI_STA puts the ESP32 into station mode, but we aren't connecting to any router. We're only using its Wi-Fi radio to scan.

## You Should Observe
Something similar to the following in your serial monitor

```cpp
Starting Wi-Fi scan...
2 networks found:

1. SSID: RISHI 8002 | RSSI: -44 dBm | Channel: 6 | Encryption: 3
2. SSID: VITC-HOS2-4 | RSSI: -58 dBm | Channel: 6 | Encryption: 5

```
## Understanding the Code

In our previous experiment, we configured the ESP32 to create its own Wi-Fi network. This time, we'll do the opposite: make it scan for existing networks around it.

Let's look at the interesting bits.

First, we have:

```cpp
WiFi.mode(WIFI_STA);
```

Remember how we used `WIFI_AP` in the previous experiment? Well, `WIFI_STA` puts the ESP32 into Station mode.

In this mode, the ESP32 can connect to an existing Wi-Fi network, much like your phone or laptop does. However, for this experiment, we'll use the station interface to scan for available networks instead.

Next:

```cpp
WiFi.disconnect();
```

This disconnects the ESP32 from any existing Wi-Fi connection. We're essentially starting with a clean slate before performing our scan.

Moving ahead:

```cpp
int networks = WiFi.scanNetworks();
```

Here's where the actual scanning happens!

`WiFi.scanNetworks()` scans for available Wi-Fi networks in the surrounding area and returns the number of networks it discovers. We're storing that value in an integer variable called `networks`.

We then use an `if-else` statement to check whether any networks were found.

If the scan returns zero, we print a message saying no networks were found. Otherwise, we enter a `for` loop and retrieve information about each discovered network.

You'll notice four functions being used here:

```cpp
WiFi.SSID(i).c_str(),
WiFi.RSSI(i),
WiFi.channel(i),
WiFi.encryptionType(i)
```

We've already discussed what these four values represent earlier, so I won't repeat their explanations here. The important thing to understand is that the `i` passed to each function represents the index of the network we're currently examining.

Finally, we have:

```cpp
WiFi.scanDelete();
```

Once we're done processing the scan results, this function clears the stored scan results and frees up the associated memory.

And that's our second experiment done! We've successfully used the ESP32 to discover nearby Wi-Fi networks and retrieve information about them.

> **A small observation from my testing:** I initially couldn't find my laptop's hotspot in the scan results. After some investigation, I discovered that it was operating on the 5 GHz band.<p>
The ESP32 supports 2.4 GHz Wi-Fi, so it simply couldn't detect that network. Switching my laptop hotspot to 2.4 GHz resolved the issue.</p>

![screenshot-2026-12-07-105136.png](/images/esp32-wi-fi-from-fundamentals-to-implementation/screenshot-2026-12-07-105136.png)

So, if your ESP32 doesn't detect a particular network, don't immediately assume something is wrong with your code. Check the network's frequency band first! 

<sp-quote>
Another interesting observations:
During my testing, I came across another interesting observations worth discussing. Rather than interrupting our code walkthrough, I've documented it separately in the debugging section towards the end of this article.</sp-quote>


## Connecting To Your Hotspot

We've scanned the environment. Now let's actually associate with one of those access points.

Replace the scanner code with:

```cpp

#include <WiFi.h>

const char* ssid = "HOTSPOT_NAME"; // Your Hotspot name here (for me it was RISHI 8002)
const char* password = "HOTSPOT_PASSWORD"; // Your password here

void setup() {
    Serial.begin(115200);

    WiFi.mode(WIFI_STA);
    WiFi.begin(ssid, password);

    Serial.print("Connecting");

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }

    Serial.println("\n\nConnected!");

    Serial.print("IP Address: ");
    Serial.println(WiFi.localIP());

    Serial.print("Gateway: ");
    Serial.println(WiFi.gatewayIP());

    Serial.print("Signal Strength: ");
    Serial.print(WiFi.RSSI());
    Serial.println(" dBm");
}

void loop() {
}

```
Hit Upload, and open the serial monitor!

## You Should Observe

```cpp
Connecting...

Connected!
IP Address: 192.168.137.227
Gateway: 192.168.137.1
Signal Strength: -42 dBm
```
Similar result in your serial monitor. Let's understand what just happened.

- **Why does the ESP32 have an IP address?**
<p>Your laptop's hotspot is acting as a small router.<br>
When the ESP32 connected, it requested network configuration using DHCP (Dynamic Host Configuration Protocol).</p>

The laptop assigned it:
`192.168.137.227`

This is the ESP32's **address** on that local network. Other devices on the same network can use this address to communicate with it.

- **What is the gateway?**
<p><code>192.168.137.1</code><br>
This is the gateway address provided to the ESP32. In your setup, it's the laptop's hotspot interface.

Think of it this way:
- ESP32: `192.168.137.227`
- Laptop gateway: `192.168.137.1`

The ESP32 can communicate directly with devices on the same local network. When it needs to communicate with devices outside that network, it sends the traffic through the gateway.

If internet sharing is enabled and configured, the laptop can then forward that traffic to the internet.

## Understanding the Code

### `WiFi.begin(ssid, password);`
- The `WiFi.begin()` function initiates the connection process with the specified Wi-Fi access point.
- It takes two parameters: `ssid` (Wi-Fi network name) and `password` (network password).
### `WiFi.status()` and `WL_CONNECTED`
- `WiFi.status()` returns the current connection status of the ESP32.
- `WL_CONNECTED` is a predefined status constant indicating that the ESP32 has successfully connected to the Wi-Fi network.
- By comparing these two, we can check whether the ESP32 has established a connection.

<hr class="section-divider"/>

# Lesson 3: Connection management and Wi-Fi events
Now we're moving from making a connection to managing a connection.

So far, our ESP32 can join your laptop hotspot. But imagine this device is deployed somewhere:
- The router restarts.
- Wi-Fi temporarily disappears.
- The signal becomes too weak.
- The password is changed.
- The connection drops while the device is operating.

A real embedded device shouldn't just give up when that happens. Our magic is never giving up! :)

## First, Understand the Connection Lifecycle
<sp-flow title="ESP32 Wi-Fi Connection Lifecycle" badge="STATE FLOW">
  <sp-step title="WiFi.begin()" color="green" tag="INIT">Request connection to an access point</sp-step>
  <sp-step title="Connecting" color="blue" tag="HANDSHAKE">Scanning, authentication and association</sp-step>
  <sp-step title="WL_CONNECTED" color="green" tag="READY">Connected and network configuration obtained</sp-step>
  <sp-step title="Disconnection event" color="amber" tag="EVENT">Connection lost or disconnected</sp-step>
</sp-flow>

The ESP32 Arduino framework provides two useful mechanisms:
- `WiFi.status()` — checks the current connection state.
- `WiFi.onEvent()` — registers a callback that gets notified when Wi-Fi events occur.

The second one is particularly interesting. Instead of repeatedly asking whether something happened, your program can respond when it does.

## Lab 03A — Observe Wi-Fi events
Let's register an event handler and observe what happens when your ESP32 connects and disconnects.


```cpp

#include <WiFi.h>

const char* ssid = "YOUR_HOTSPOT_NAME";
const char* password = "YOUR_HOTSPOT_PASSWORD";

void WiFiEvent(WiFiEvent_t event) {

    switch (event) {

        case ARDUINO_EVENT_WIFI_STA_START:
            Serial.println("Wi-Fi station started");
            break;

        case ARDUINO_EVENT_WIFI_STA_CONNECTED:
            Serial.println("Connected to access point");
            break;

        case ARDUINO_EVENT_WIFI_STA_GOT_IP:
            Serial.println("IP address obtained");
            Serial.println(WiFi.localIP());
            break;

        case ARDUINO_EVENT_WIFI_STA_DISCONNECTED:
            Serial.println("Disconnected from access point");
            break;

        default:
            break;
    }
}

void setup() {
    Serial.begin(115200);

    WiFi.onEvent(WiFiEvent);

    WiFi.mode(WIFI_STA);

    Serial.println("Starting connection...");
    WiFi.begin(ssid, password);
}

void loop() {
    delay(1000);
}

```
After uploading:
1. Watch the Serial Monitor during startup.
2. Once connected, switch off your laptop hotspot.
3. Observe the disconnection event.
4. Switch the hotspot back on.
5. Observe whether the ESP32 reconnects automatically.
## You Should Observe

```cpp
Starting connection...
Wi-Fi station started
Connected to access point
IP address obtained
192.168.137.94
Disconnected from access point
Disconnected from access point
Disconnected from access point
Disconnected from access point
Disconnected from access point
Connected to access point
IP address obtained
192.168.137.193
```

## Understanding the Code
### `void WiFiEvent(WiFiEvent_t event)`
- `WiFiEvent()` is a user-defined function that handles the different events generated by the Wi-Fi library.
- `WiFiEvent_t` event is a parameter of the `WiFiEvent_t` data type. Whenever a Wi-Fi event occurs, the corresponding event identifier is passed to this function through this parameter.
- The function then identifies which event has occurred and executes the corresponding instructions.
### `switch` (event) and `case`
- `switch` is a conditional statement, similar to an `if-else` structure, but it is particularly useful when we need to compare a variable against multiple predefined values.
- Each case represents a possible value of the variable being checked.
- Depending on the event received, the corresponding case is executed.
- break terminates the current case and exits the switch statement, preventing execution from continuing into subsequent cases.
### Wi-Fi Event Identifiers

These are predefined event identifiers provided by the ESP32 Wi-Fi library.
|Event|	When it occurs|
|--|--|
|ARDUINO_EVENT_WIFI_STA_START|	When the Wi-Fi station interface is started.|
|ARDUINO_EVENT_WIFI_STA_CONNECTED|	When the station successfully connects to the access point.|
|ARDUINO_EVENT_WIFI_STA_GOT_IP|	When the station obtains an IP address through the network's DHCP server.|
|ARDUINO_EVENT_WIFI_STA_DISCONNECTED|	When the station gets disconnected from the access point.|

### `WiFi.onEvent(WiFiEvent);`
- This function registers our user-defined `WiFiEvent()` function as a Wi-Fi event handler (callback).
- Whenever a Wi-Fi event occurs, the ESP32 Wi-Fi library invokes our registered function and passes the corresponding event identifier as its parameter.
- This allows us to respond to Wi-Fi events automatically without continuously checking the connection status inside loop().


<div class="sp-warning-box">
  <div class="sp-warning-title">A small technical warning</div>
Wi-Fi event callbacks can execute from a separate task. Avoid performing lengthy operations inside them. For now, we're only printing messages. In larger firmware, we'll use events to update application state and let the main application handle more complex work.
</div>

## Lab 03B — Investigating disconnection reasons
Change your `ARDUINO_EVENT_WIFI_STA_DISCONNECTED` switch case by adding the `Serial.println(info.wifi_sta_disconnected.reason);` line along with the previous code.

```cpp

case ARDUINO_EVENT_WIFI_STA_DISCONNECTED:

    Serial.println("Disconnected from access point");

    Serial.print("Reason code: ");
    Serial.println(info.wifi_sta_disconnected.reason);

    break;

```
and adjust `WiFIEvent` function we created by adding another parameter `WiFiEventInfo_t info`, besides the original `WiFiEvent_t event`.

```cpp
void WiFiEvent(WiFiEvent_t event, WiFiEventInfo_t info)
```
Now you'll receive the error code with your disconnection prompt.
Here are few error code and their corresponding error reasons.
|Code|	Meaning|	What happened|
|--|--|--|
|39|	TIMEOUT|	A timeout-related disconnection|
|200|	BEACON_TIMEOUT|	ESP32 stopped receiving expected access-point beacons|
|201|	NO_AP_FOUND|	ESP32 couldn't find the target access point during scanning|

## Lab 03C — Non-Blocking Reconnection Manager
We've observed the framework's automatic recovery. Time to implement a simple reconnection manager.

Our first version will:
- Detect when Wi-Fi disconnects.
- Wait before attempting reconnection.
- Retry at controlled intervals.
- Track whether the ESP32 is online.

We'll use a non-blocking timer with millis() rather than a long delay(), so the rest of the firmware can continue operating. That is how the actual firmwares in real world work.


```cpp

#include <WiFi.h>

const char* ssid = "YOUR_HOTSPOT_NAME";
const char* password = "YOUR_HOTSPOT_PASSWORD";

unsigned long lastAttempt = 0;
const unsigned long retryInterval = 10000;

bool wasConnected = false;

void WiFiEvent(WiFiEvent_t event, WiFiEventInfo_t info) {

    switch (event) {

        case ARDUINO_EVENT_WIFI_STA_GOT_IP:
            Serial.println("Wi-Fi connected!");
            Serial.print("IP: ");
            Serial.println(WiFi.localIP());
            break;

        case ARDUINO_EVENT_WIFI_STA_DISCONNECTED:
            Serial.print("Disconnected. Reason: ");
            Serial.println(info.wifi_sta_disconnected.reason);
            break;

        default:
            break;
    }
}

void setup() {

    Serial.begin(115200);

    WiFi.onEvent(WiFiEvent);

    WiFi.mode(WIFI_STA);

    Serial.println("Starting Wi-Fi...");
    WiFi.begin(ssid, password);
}

void loop() {

    bool connected = (WiFi.status() == WL_CONNECTED);

    if (connected) {

        if (!wasConnected) {
            Serial.println("Network is available.");
            wasConnected = true;
        }

    } else {

        if (wasConnected) {
            Serial.println("Network is unavailable.");
            wasConnected = false;
        }

        unsigned long now = millis();

        if (now - lastAttempt >= retryInterval) {

            Serial.println("Attempting reconnection...");

            WiFi.reconnect();

            lastAttempt = now;
        }
    }

    delay(50);
}

```

<div class="sp-warning-box">
  <div class="sp-warning-title">Important:</div>
   This is a basic demonstration, not a complete production reconnection manager.
</div>

Now,
1. Upload the code.
2. Let it connect to your hotspot.
3. Switch the hotspot off.
4. Wait and observe the retry messages.
5. Turn the hotspot back on.
6. Check whether it recovers and obtains an IP address.

## You Should Observe

```cpp
Starting Wi-Fi...
Wi-Fi connected!
IP: 192.168.137.193
Network is available.
Disconnected. Reason: 200
Network is unavailable.
Attempting reconnection...
E (28114) wifi:sta is connecting, return error
Disconnected. Reason: 201
Disconnected. Reason: 36
Disconnected. Reason: 201
Disconnected. Reason: 36
Wi-Fi connected!
IP: 192.168.137.209
Network is available.
```

## Understanding the Code

### `unsigned long` and Time Tracking

We use the `unsigned long` data type for our time-related variables because the `millis()` function returns an `unsigned long` value.

Unlike a simple counter, `millis()` keeps track of the time elapsed since the ESP32 started running, in milliseconds. This value can become quite large, making `unsigned long` suitable for storing it.

We use two important variables for managing reconnection attempts:

- `lastAttempt`: Stores the time (in milliseconds) at which the last reconnection attempt was made.
- `retryInterval`: Defines the minimum time interval between consecutive reconnection attempts. Here, it is set to 10,000 milliseconds (10 seconds).

### `bool connected = (WiFi.status() == WL_CONNECTED);`

- `WiFi.status() == WL_CONNECTED` checks whether the ESP32 is currently connected to a Wi-Fi network.
- The comparison evaluates to either `true` or `false`.
- We store this result in the Boolean variable `connected`, allowing us to easily use the connection status in our conditional statements.

### `millis()`

The `millis()` function returns the number of milliseconds elapsed since the ESP32 started running.

We use it to keep track of time without pausing program execution.

### Non-Blocking Reconnection Mechanism

```cpp
unsigned long now = millis();

if (now - lastAttempt >= retryInterval) {

    Serial.println("Attempting reconnection...");

    WiFi.reconnect();

    lastAttempt = now;
}
```

This is the core of our non-blocking reconnection mechanism.

Instead of using `delay()` to wait for a fixed interval before attempting reconnection, we use `millis()` to keep track of elapsed time.

Here's how it works:

1. `now` stores the current time returned by `millis()`.
2. `now - lastAttempt` calculates the time elapsed since the previous reconnection attempt.
3. We compare this elapsed time with `retryInterval`.
4. If the elapsed time is greater than or equal to the specified interval, a reconnection attempt is initiated using `WiFi.reconnect()`.
5. We then update `lastAttempt` with the current time so that the interval can be measured again for the next attempt.

This approach allows the ESP32 to continue executing other tasks while keeping track of when the next reconnection attempt should occur.

**Why not use `delay()`?**

Using something like `delay(10000)` would pause normal program execution for 10 seconds, preventing other tasks in the `loop()` from being processed during that period.

By using `millis()`, we can check whether enough time has elapsed without introducing such a long blocking delay.

### Understanding the Program Flow

The program follows this sequence:

1. **Initialization:** The ESP32 initializes Serial communication, registers the Wi-Fi event handler, sets its Wi-Fi mode to Station, and starts the connection process using `WiFi.begin()`.

2. **Connection Monitoring:** In the `loop()`, the ESP32 continuously checks its Wi-Fi connection status using `WiFi.status()`.

3. **Connection Detection:** If a connection is established, the program checks `wasConnected` to determine whether this is a newly established connection. This prevents repeatedly printing the connection message in every iteration of the loop.

4. **Disconnection Detection:** If the connection is lost, `wasConnected` is updated accordingly, and the program proceeds to the reconnection mechanism.

5. **Reconnection:** The program checks whether the specified retry interval has elapsed. If it has, `WiFi.reconnect()` is called to initiate another connection attempt.

6. **Repeat:** The loop continues running, allowing the ESP32 to monitor the connection and manage reconnection attempts throughout its operation.

The `WiFiEvent()` function separately handles Wi-Fi events, such as obtaining an IP address or getting disconnected, and prints the corresponding information to the Serial Monitor.


## Why Make a Custom Manager?
Our application level manager manages decision level of our firmware while the in-built functions handle the execution level.
|Built-in behaviour	|Our application-level manager|
|--|--|
|Handles Wi-Fi connection mechanics	|Decides when to request reconnection|
|Manages association and authentication	|Can implement retry intervals|
|Handles network events	|Can track application state|
|Provides connection status	|Can decide what the device should do offline|

<hr class="section-divider"/>

# Lesson 4: IP addressing and DHCP
We've been receiving IP addresses from your laptop hotspot without doing anything manually. <br>Now, we're going to understand **who assigns those addresses**, why they're necessary, and how devices use them to communicate.

## 1. Why does an ESP32 need an IP address?
<p>
Imagine your ESP32 is connected to your laptop's hotspot.

Both devices have established a wireless connection, but how does your laptop know where to send data?

The wireless connection establishes the link. IP addressing gives devices logical addresses that allow them to exchange network packets.

Think of it as two separate operations:
- Wi-Fi: Establishes the wireless connection.
- IP: Provides addressing for communication over the network.

Your ESP32 needs an IP address to participate in IP-based communication.
</p>

## 2. Understanding the Four Important Parameters
Your previous network configuration
```
ESP32 IP ADDRESS
192.168.137.235
Address assigned to your ESP32

GATEWAY

192.168.137.1
Router interface through which traffic can leave the local network

SUBNET MASK

255.255.255.0 (example; we'll read the actual value)
Defines which addresses belong to the local subnet

DNS SERVER

To be discovered in our experiment
Helps translate domain names into IP addresses
```
Let's break these down.

### A. IP address
Your ESP32's network identity:
`192.168.137.235`

This is an IPv4 address, consisting of four 8-bit numbers called octets.
Each octet ranges from 0 to 255.

### B. Subnet mask
Suppose the subnet mask is:
`255.255.255.0`

In binary:
`11111111.11111111.11111111.00000000`

The first **24 bits** identify the **network portion**, and the remaining **8 bits** identify **individual addresses** within that subnet.

In my example:
```
Network: 192.168.137.0/24

Laptop:  192.168.137.1
ESP32:   192.168.137.235
```

Both belong to the **same subnet**.

This allows them to communicate directly over the local network without routing through an external gateway.

### C. Gateway
What happens when your ESP32 wants to communicate with an IP address outside its local subnet?

It sends the packet towards its default gateway.

In my setup, that's:
`192.168.137.1`

My laptop's hotspot interface acts as the gateway.

### D. DNS
Suppose your ESP32 wants to access:
`www.siliconpen.com`

Computers communicate using IP addresses, not domain names directly.
**DNS (Domain Name System)** helps resolve the domain name into an IP address.

*We'll explore actual DNS requests later when we reach networking and web services.*

## 3. DHCP — Who assigned your IP address?
**DHCP** stands for **Dynamic Host Configuration Protocol**.

It's the mechanism that automatically provides network configuration to devices joining a network.

The process is commonly described using four steps: **DORA**

<sp-flow title="The DHCP Process" badge="DORA">
  <sp-step title="Discover" color="green" tag="1.">ESP32 broadcasts a DHCP discovery message, asking whether a DHCP server is available.</sp-step>
  <sp-step title="Offer" color="blue" tag="2.">The DHCP server offers an available IP address.</sp-step>
  <sp-step title="Request" color="green" tag="3.">The ESP32 requests the offered address.</sp-step>
  <sp-step title="Acknowledge" color="amber" tag="4.">The DHCP server confirms the assignment and provides network configuration.</sp-step>
</sp-flow>

In our case:
- ESP32 = DHCP client.
- Laptop hotspot = DHCP server.
- 192.168.137.235 = assigned address.

You didn't write any DHCP code. The networking stack handled it automatically.
*That's one of the nice things about using a higher-level framework.*

## Lab 04A — Inspect your network configuration
Let's retrieve all four parameters directly from the ESP32.


```cpp

#include <WiFi.h>

const char* ssid = "YOUR_HOTSPOT_NAME";
const char* password = "YOUR_HOTSPOT_PASSWORD";

void setup() {
    Serial.begin(115200);

    WiFi.mode(WIFI_STA);
    WiFi.begin(ssid, password);

    Serial.print("Connecting");

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }

    Serial.println("\n\nCONNECTED!");

    Serial.print("IP Address: ");
    Serial.println(WiFi.localIP());

    Serial.print("Gateway: ");
    Serial.println(WiFi.gatewayIP());

    Serial.print("Subnet Mask: ");
    Serial.println(WiFi.subnetMask());

    Serial.print("DNS Server 1: ");
    Serial.println(WiFi.dnsIP(0));

    Serial.print("DNS Server 2: ");
    Serial.println(WiFi.dnsIP(1));
}

void loop() {
}

```

1. Hit Upload
2. Check the serial monitor


<div class="sp-fact-box">
  <div class="sp-fact-title">Do Try Out</div>
  <p>Try resetting the ESP, forcing reconnection to observe the assigned IP address. Is it the same everytime?</p>
</div>

DHCP doesn't guarantee that a device always receives the same IP address. It uses leases, and the server can assign different addresses. But next we'll force our own IP address to it.

## You Should Observe

```cpp
IP Address: 192.168.137.71
Gateway: 192.168.137.1
Subnet Mask: 255.255.255.0
DNS Server 1: 192.168.137.1
DNS Server 2: 0.0.0.0
```
Here, lets discuss what each means
### 1. Your actual network configuration
ESP32 network configuration `192.168.137.71`

|Parameter	|Value	|Purpose|
|--|--|--|
|IP address	|192.168.137.71	|ESP32 identity|
|Gateway	|192.168.137.1	|Default route|
|Subnet mask	|255.255.255.0	|Defines local subnet|
|DNS 1	|192.168.137.1	|DNS resolver|
|DNS 2	|0.0.0.0	|No second DNS server configured|

### 2. What does your subnet mask tell us?
Your subnet mask is:
`255.255.255.0`

In CIDR notation, that's `/24`.

Therefore, your local subnet is:
`192.168.137.0/24`

```
Our local network

Laptop / Gateway     192.168.137.1
ESP32                        192.168.137.71
```
The first three octets identify the network, while the last octet identifies the host within this particular subnet.

Technically, the subnet has **256 total address values**, of which **254 are normally usable host addresses**.

## Understanding the Code
Network Information Functions<br>
Once connected to a Wi-Fi network, the ESP32 can retrieve its network configuration using the following functions:
- `WiFi.localIP()`
- `WiFi.gatewayIP()`
- `WiFi.subnetMask()`
- `WiFi.dnsIP(0)`
- `WiFi.dnsIP(1)`

Each function returns the corresponding network parameter, which is then displayed on the Serial Monitor.

## Lab 04B — DHCP vs Static IP
Now let's take control of the configuration ourselves.<br>
Currently, your ESP32 asks the DHCP server for an address.<br>
What if we tell it exactly which address to use?


```cpp

#include <WiFi.h>

const char* ssid = "YOUR_HOTSPOT_NAME";
const char* password = "YOUR_HOTSPOT_PASSWORD";

// Static network configuration
IPAddress local_IP(192, 168, 137, 220);
IPAddress gateway(192, 168, 137, 1);
IPAddress subnet(255, 255, 255, 0);
IPAddress dns(192, 168, 137, 1);

void setup() {
    Serial.begin(115200);

    WiFi.mode(WIFI_STA);

    if (!WiFi.config(local_IP, gateway, subnet, dns)) {
        Serial.println("Static IP configuration failed!");
        return;
    }

    WiFi.begin(ssid, password);

    Serial.print("Connecting");

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }

    Serial.println("\n\nConnected!");

    Serial.print("IP: ");
    Serial.println(WiFi.localIP());

    Serial.print("Gateway: ");
    Serial.println(WiFi.gatewayIP());
}

void loop() {
}

```

<div class="sp-warning-box">
  <div class="sp-warning-title">Conflication Alertt</div>
  <p>The address <code>192.168.137.220</code> is an example. Make sure it isn't already assigned to another device and isn't inside a conflicting DHCP allocation.</p>
</div>

## You Should Observe

```cpp
Connected!
IP: 192.168.137.220
Gateway: 192.168.137.1
```
|Parameter	|Result|
|--|--|
|Connection	|Successful|
|IP assignment	|Static|
|Gateway	|192.168.137.1|
|Subnet	|/24|

Static IP doesn't mean the ESP32 has become independent of the router.

It still needs:
- Wi-Fi association with the access point.
- A valid IP configuration.
- A reachable gateway for communication outside its local subnet.

Also, static IPs need careful address management. If DHCP assigns `.220` to another device, you'll have an IP conflict.

## Understanding the Code

### Static IP Configuration

By default, the ESP32 obtains its network configuration automatically from the router using DHCP (Dynamic Host Configuration Protocol).

However, we can manually assign network parameters to the ESP32 instead. This is known as **Static IP Configuration**.

The following `IPAddress` objects define the network parameters we want to assign:

- `local_IP`: IP address assigned to the ESP32.
- `gateway`: Gateway address of the network.
- `subnet`: Subnet mask.
- `dns`: DNS server address.

### `WiFi.config(local_IP, gateway, subnet, dns);`

- The `WiFi.config()` function applies the specified static network configuration to the ESP32.
- It accepts the local IP address, gateway, subnet mask and DNS server address as parameters.
- It returns `true` if the configuration is successfully applied and `false` otherwise.

In our code, we check the return value to determine whether the static IP configuration was successful before proceeding with the Wi-Fi connection.

<hr class="section-divider"/>

# Lesson 5: Your first ESP32 web server
We've spent several experiments understanding how the ESP32 joins a network.

Now let's make it do something with that connection.
We'll introduce a simple HTTP web server.

**The ESP32 will host a webpage, and your phone will open it.**

## Lab 05 — HTTP server

```cpp

#include <WiFi.h>
#include <WebServer.h>

const char* ssid = "YOUR_HOTSPOT_NAME";
const char* password = "YOUR_HOTSPOT_PASSWORD";

// Static network configuration
IPAddress local_IP(192, 168, 137, 220);
IPAddress gateway(192, 168, 137, 1);
IPAddress subnet(255, 255, 255, 0);
IPAddress dns(192, 168, 137, 1);

// Create HTTP server on port 80
WebServer server(80);

// HTML webpage
const char webpage[] PROGMEM = R"rawliteral(
<!DOCTYPE html>
<html>
<head>
    <title>SiliconPen Controller</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        body {
            font-family: Arial;
            text-align: center;
            background: #151515;
            color: white;
            padding: 40px;
        }

        button {
            padding: 18px 35px;
            margin: 10px;
            font-size: 18px;
            cursor: pointer;
        }
    </style>
</head>

<body>
    <h1>SiliconPen Controller</h1>
    <p>ESP32 Web Server</p>

    <h2>Connection established!</h2>
    <p>Your laptop is communicating with the ESP32.</p>

    <button onclick="sendCommand('UP')">UP</button>
    <br>
    <button onclick="sendCommand('LEFT')">LEFT</button>
    <button onclick="sendCommand('RIGHT')">RIGHT</button>
    <br>
    <button onclick="sendCommand('DOWN')">DOWN</button>

    <p id="status">Waiting for input...</p>

    <script>
        function sendCommand(command) {
            fetch('/command?value=' + command)
                .then(response => response.text())
                .then(data => {
                    document.getElementById('status').innerText = data;
                });
        }
    </script>
</body>
</html>
)rawliteral";

// Serve the webpage
void handleRoot() {
    server.send(200, "text/html", webpage);
}

// Receive controller commands
void handleCommand() {
    if (server.hasArg("value")) {
        String command = server.arg("value");

        Serial.print("Received command: ");
        Serial.println(command);

        server.send(200, "text/plain",
                    "Command received: " + command);
    } else {
        server.send(400, "text/plain", "Missing command");
    }
}

void setup() {
    Serial.begin(115200);

    WiFi.mode(WIFI_STA);
    WiFi.config(local_IP, gateway, subnet, dns);

    WiFi.begin(ssid, password);

    Serial.print("Connecting");

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }

    Serial.println("\nWi-Fi connected!");

    Serial.print("ESP32 IP: ");
    Serial.println(WiFi.localIP());

    server.on("/", handleRoot);
    server.on("/command", handleCommand);

    server.begin();

    Serial.println("HTTP server started!");
}

void loop() {
    server.handleClient();
}

```

1. Upload the program.
2. Connect your phone to the same hotspot.
3. Open a browser on the phone.
4. Visit:
   `http://192.168.137.220`
5. Click the directional buttons.
6. Watch the ESP32 Serial Monitor.

## You should Observe

![whatsapp-image-2026-12-07-at-8.30.47-pm.jpeg](/images/esp32-wi-fi-from-fundamentals-to-implementation/whatsapp-image-2026-12-07-at-8.30.47-pm.jpeg)

In the serial monitor,
```cpp
HTTP server started!
Received command: UP
Received command: LEFT
Received command: RIGHT
```

## What happened when you opened it on your phone?
### Let's trace one button press.

Suppose you clicked UP.
1. Your phone's browser executes JavaScript.
2. fetch('/command?value=UP') creates an HTTP request.
3. The request travels through the Wi-Fi network.
4. It reaches 192.168.137.220:80.
5. ESP32's WebServer processes the request.
6. handleCommand() extracts UP.
7. The ESP32 prints it to Serial Monitor.
8. The server sends an HTTP response back.
You have successfully demonstrated communication between two devices on the same local network.

And the internet isn't required for this communication. Your laptop hotspot is providing the local network.

## Possible Harmless Error Message
If you get,

```cpp
[E][WebServer.cpp:638] _handleRequest():
request handler not found
```
It doesn't mean your server failed.

We registered two routes:
```
server.on("/", handleRoot);
server.on("/command", handleCommand);
```
So the server knows how to handle:
- /
- /command

### But what if the browser requests something else?
For example:
- /favicon.ico
- /some-other-path

There is no registered handler for those routes, so the library reports that it couldn't find one.

## Understanding the Code
### `WebServer server(80);`
- The `WebServer` class, provided by the ESP32 Arduino framework, allows us to create an HTTP server on the ESP32.
- We create an instance named server and pass `80` as its parameter, specifying the port on which the server will listen for HTTP requests.
- `Port 80` is the standard port used for HTTP communication.
### `handleRoot()` – Serving the Webpage
```
void handleRoot() {
    server.send(200, "text/html", webpage);
}
```
This function handles requests made to the root URL of our server.
- `server.send()` is used to send an HTTP response to the client.
- It accepts three important parameters:
  - `200`: HTTP response status code indicating that the request was successful.
  - `"text/html"`: Specifies the content type of the response, indicating that we are sending HTML content.
  - `webpage`: The actual HTML content that we want to send to the browser.

Whenever a client accesses the ESP32's root URL, this function sends the webpage to its browser.

### `handleCommand()` – Receiving Commands
This function handles incoming controller commands from the webpage.

- `server.hasArg("value")`
  - Checks whether the incoming HTTP request contains a parameter named value.
  - Returns true if the parameter exists and false otherwise.
- `server.arg("value")`
  - Retrieves the value associated with the specified request parameter.
  - In our example, if the browser sends /command?value=UP, this function retrieves UP.

### `server.send()` – Sending the Response

We use `server.send()` to respond to the client's request.
- `200`: Indicates that the command was successfully received and processed by our handler.
- `"text/plain"`: Specifies that the response contains ordinary text rather than HTML.
- `"Command received: " + command`: The message sent back to the browser.

If the request does not contain the expected value parameter, we send a 400 status code, indicating a bad request, along with the message `"Missing command"`.

### `server.on()` – Registering Request Handlers
```
server.on("/", handleRoot);
server.on("/command", handleCommand);
```
- The `server.on()` function associates a URL path with a function that should handle requests made to that path.
- It accepts two parameters: the URL path and the corresponding handler function.

In our code:
- `/` is mapped to `handleRoot()`, which serves the webpage.
- `/command` is mapped to `handleCommand()`, which receives and processes controller commands.

This allows the server to execute different functions depending on the URL accessed by the client.

`server.begin()`
- Starts the HTTP server and makes it ready to accept incoming client requests.
- We call this function after registering the request handlers.

`server.handleClient()`
- Checks for incoming client requests and processes them using the registered request handlers.
- We place this function inside `loop()` so that the ESP32 continuously checks for and handles incoming HTTP requests.

Note: Unlike `server.begin()`, which starts the server, `server.handleClient()` must be called repeatedly to process incoming requests using this synchronous WebServer implementation.

<sp-line>The webpage functioning will be explained in the next article when we put our knowledge to build a practical project!</sp-line>


<hr class="section-divider"/>

# Lesson 6: AP + STA mode
So far, we've used the ESP32 in two separate roles:
- AP mode: ESP32 creates a Wi-Fi network. Other devices connect to it.
- STA mode: ESP32 joins an existing Wi-Fi network.
But what if we want both?

The classic ESP32 supports **AP+STA mode**, also called *station and soft-AP coexistence*.

Think of an ESP32 device that normally connects to your home router, but can also create its own network so that a phone can configure it without knowing the home Wi-Fi password.

## Lab 06A — Enable Both Interfaces

```cpp

#include <WiFi.h>

// Existing network
const char* sta_ssid = "YOUR_HOTSPOT_NAME";
const char* sta_password = "YOUR_HOTSPOT_PASSWORD";

// Network created by ESP32
const char* ap_ssid = "SiliconPen_Device";
const char* ap_password = "12345678";

void setup() {
    Serial.begin(115200);

    WiFi.mode(WIFI_AP_STA);

    // Start ESP32's own access point
    bool apStarted = WiFi.softAP(ap_ssid, ap_password);

    // Connect to the existing network
    WiFi.begin(sta_ssid, sta_password);

    Serial.println("\nAP + STA mode enabled");

    if (apStarted) {
        Serial.println("ESP32 Access Point started");
        Serial.print("AP IP: ");
        Serial.println(WiFi.softAPIP());
    } else {
        Serial.println("AP startup failed");
    }

    Serial.print("Connecting to existing Wi-Fi");

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }

    Serial.println("\n\nSTA connected!");

    Serial.print("STA IP: ");
    Serial.println(WiFi.localIP());
}

void loop() {
}

```
Once uploaded, open Serial Monitor at 115200 baud.

### Experiment A — Check both interfaces
You should see two different IP addresses:
- AP IP: usually 192.168.4.1
- STA IP: an address assigned by your laptop hotspot, such as 192.168.137.x

These belong to two different network interfaces.

### Experiment B — Connect your phone
1. Keep the ESP32 connected to your laptop hotspot.
2. Open your phone's Wi-Fi settings.
3. Find SiliconPen_Device.
4. Connect using 12345678.
5. Check whether your phone successfully joins the ESP32 network.

*Your phone may warn that this network has no internet. That's expected: the ESP32 is providing a local network, not automatically sharing internet access.*

## You Should Observe

```cpp
AP + STA mode enabled
ESP32 Access Point started
AP IP: 192.168.4.1
Connecting to existing Wi-Fi....

STA connected!
STA IP: 192.168.137.253
```
Your ESP32 has two network interfaces, but it isn't automatically acting as a router.

When your phone requests a website, that traffic reaches the ESP32's AP interface. The ESP32 doesn't automatically forward it through its STA interface to the laptop hotspot.

That would require additional networking functionality, such as IP forwarding and potentially NAT.

AP+STA means two simultaneous Wi-Fi roles, not automatic internet sharing.

<hr class="section-divider"/>

# Lesson 7: Building a reliable connection manager
So far, we've deliberately caused disconnections by switching your laptop hotspot off and on. We've seen reason codes, reconnection attempts and changing IP addresses.

But consider, say, a wireless game controller.

What happens if the laptop hotspot disappears while someone is playing?

The controller shouldn't crash, freeze, or get stuck waiting forever. It should recognise that the network is unavailable and recover when possible.

## Two approaches to connection management
### Approach A — Blocking connection

```cpp
while (WiFi.status() != WL_CONNECTED) {
    delay(500);
}
```
This is what we used in some earlier experiments.

The problem? Everything after this loop waits until Wi-Fi connects. If the network never appears, your application never gets to do its normal work.

### Approach B — Non-blocking connection management
<sp-flow title="Non-Blocking Logic" numbered="false" loop="Return to connection monitoring">
  <sp-step title="Start Wi-Fi connection" color="cyan" shape="pill"></sp-step>
  <sp-branch condition="Monitor connection state">
    <sp-path label="YES" color="green" title="Connected">Continue normal operation</sp-path>
    <sp-path label="NO" color="amber" title="Disconnected">Schedule retry</sp-path>
  </sp-branch>
<sp-step title="Reconnect when retry interval expires" color="cyan" shape="pill">Return to connection monitoring.</sp-step>
</sp-flow>
The ESP32 continues running its application while checking the network state.
<br>This is the approach we'll implement.

## Lab 07 — Non-Blocking Connection Manager

```cpp

#include <WiFi.h>

const char* ssid = "YOUR_HOTSPOT_NAME";
const char* password = "YOUR_HOTSPOT_PASSWORD";

unsigned long lastAttempt = 0;

unsigned long retryInterval = 2000;
const unsigned long maxRetryInterval = 30000;

volatile bool disconnectedEvent = false;
volatile bool connectedEvent = false;

bool wasConnected = false;

void WiFiEvent(WiFiEvent_t event) {
    switch (event) {

        case ARDUINO_EVENT_WIFI_STA_GOT_IP:
            connectedEvent = true;
            break;

        case ARDUINO_EVENT_WIFI_STA_DISCONNECTED:
            disconnectedEvent = true;
            break;

        default:
            break;
    }
}

void setup() {
    Serial.begin(115200);

    WiFi.onEvent(WiFiEvent);

    WiFi.mode(WIFI_STA);
    WiFi.setAutoReconnect(false);

    Serial.println("Starting Wi-Fi...");
    WiFi.begin(ssid, password);

    lastAttempt = millis();
}

void loop() {

    // Handle successful connection
    if (connectedEvent) {
        connectedEvent = false;

        wasConnected = true;
        retryInterval = 2000;

        Serial.println("Wi-Fi connected!");

        Serial.print("IP Address: ");
        Serial.println(WiFi.localIP());
    }

    // Handle disconnection
    if (disconnectedEvent) {
        disconnectedEvent = false;

        if (wasConnected) {
            Serial.println("Network lost!");
            wasConnected = false;
        }
    }

    // Attempt reconnection when required
    if (!wasConnected && millis() - lastAttempt >= retryInterval) {

        Serial.println("Attempting reconnection...");

        WiFi.reconnect();

        lastAttempt = millis();

        retryInterval *= 2;

        if (retryInterval > maxRetryInterval) {
            retryInterval = maxRetryInterval;
        }
    }

    // Your other application tasks can run here
    // even while Wi-Fi is disconnected.

    delay(10);
}

```
Upload the code and test these situations:
1. Start with your laptop hotspot enabled.
2. Confirm that the ESP32 connects and prints its IP.
3. Switch the laptop hotspot off.
4. Watch the disconnection message and retry attempts.
5. Wait for the retry interval to increase.
6. Switch the hotspot back on.
7. Check whether the ESP32 reconnects and obtains an IP address.

## You Should Observe

```cpp
Starting Wi-Fi...
Wi-Fi connected!
IP Address: 192.168.137.209
Network lost!
Attempting reconnection...
E (35218) wifi:sta is connecting, return error
Attempting reconnection...
Attempting reconnection...
```

## Understanding the Code
### `volatile bool disconnectedEvent` and `volatile bool connectedEvent`
- These Boolean variables act as flags to communicate Wi-Fi events to the main program.
- `connectedEvent` is set to `true` when the ESP32 successfully obtains an IP address.
- `disconnectedEvent` is set to `true` when the ESP32 disconnects from the Wi-Fi network.
- The `volatile` keyword tells the compiler that these variables can change unexpectedly 
outside the normal program flow, preventing certain compiler optimizations that could otherwise cause outdated values to be used.

We use these flags because the Wi-Fi event handler and the main `loop()` handle different parts of the program. The event handler updates the flags, while `loop()` checks them and performs the corresponding actions.

### `WiFi.setAutoReconnect(false);`
- Disables the ESP32's automatic Wi-Fi reconnection mechanism.
- We disable it because we want to manage reconnection attempts ourselves, including controlling the retry interval.

### Exponential Backoff
This is the major improvement over our previous reconnection manager.

Instead of attempting reconnection at a fixed interval, we progressively increase the waiting time between attempts. This technique is called **Exponential Backoff**.
```
retryInterval *= 2;

if (retryInterval > maxRetryInterval) {
    retryInterval = maxRetryInterval;
}
```

Here's how it works:
1. Initially, `retryInterval` is set to 2 seconds.
2. After each reconnection attempt, the interval is doubled.
3. The interval continues increasing until it reaches `maxRetryInterval`, which is set to 30 seconds.
4. Once the maximum interval is reached, subsequent attempts continue using that interval.

The resulting sequence looks like this:

<sp-graph
  title="Exponential Backoff"
  subtitle="Comparing retry intervals"
  type="bar"
  x-label="Retry Attemps"
  y-label="Waiting Time (before Retry)"
  unit="s"
  values="true"
  labels="1, 2, 3, 4,5">
  <sp-series name="Reconnection interval" color="cyan" data="2,4,16,30,30"></sp-series>
</sp-graph>

This prevents the ESP32 from repeatedly attempting to reconnect at very short intervals when the network is unavailable.

### `retryInterval = 2000;`
When a successful connection is detected, we reset the retry interval to 2 seconds.

This ensures that if the ESP32 disconnects again later, the reconnection process starts with the initial interval rather than the previously accumulated backoff interval.

### Understanding the Updated Program Flow
The program now follows this sequence:
1. **Initialization**: The ESP32 registers the Wi-Fi event handler, disables automatic reconnection and initiates the Wi-Fi connection.
2. **Event Detection**: Whenever a relevant Wi-Fi event occurs, the event handler updates the corresponding Boolean flag.
3. **Event Processing**: The main loop checks these flags and handles connection or disconnection events.
4. **Reconnection**: If the ESP32 is disconnected, it checks whether the retry interval has elapsed. If so, it initiates another connection attempt.
5. **Backoff**: After each attempt, the retry interval is doubled, up to the configured maximum.
6. **Reset**: Once a successful connection is established, the retry interval is reset to its initial value.

This allows the ESP32 to manage Wi-Fi connectivity independently while continuing to execute other application tasks.
<hr class="section-divider"/>

# Lesson 8 — Three layers of connectivity
We'll investigate three levels:
1. Wi-Fi connectivity: Has the ESP32 joined the access point?
2. IP connectivity: Can it reach another device using its IP address?
3. Application connectivity: Is the service we're trying to use actually responding?

## Lab 08 — ESP32 communicates with your laptop
### Step A — Start a server on your laptop
Open a terminal on Windows and run:

```cpp
python -m http.server 8000 --bind 0.0.0.0
```
*Better if you run it directory in the VS-Code terminal, you'll probably get a result closer to mine.<br>*

This starts a simple HTTP server on `port 8000`.

Now open this address in your laptop browser: `http://127.0.0.1:8000`
<br>You should see a directory listing.

*If Windows Firewall asks for permission, allow Python on your private network.*

My laptop hotspot gateway address from our previous experiments was: `192.168.137.1`
<br>I'll use that as the server address.

### Step B — Connect the ESP32 to the laptop server
Upload this PlatformIO program:

```cpp

#include <WiFi.h>

const char* ssid = "YOUR_HOTSPOT_NAME";
const char* password = "YOUR_HOTSPOT_PASSWORD";

const char* serverIP = "192.168.137.1";
const uint16_t serverPort = 8000;

WiFiClient client;

void setup() {
    Serial.begin(115200);

    // LEVEL 1: Wi-Fi connectivity
    WiFi.mode(WIFI_STA);
    WiFi.begin(ssid, password);

    Serial.print("Connecting to Wi-Fi");

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }

    Serial.println("\n\nWi-Fi connected!");

    Serial.print("ESP32 IP: ");
    Serial.println(WiFi.localIP());

    Serial.print("Gateway: ");
    Serial.println(WiFi.gatewayIP());

    Serial.print("RSSI: ");
    Serial.println(WiFi.RSSI());

    // LEVEL 2: TCP connectivity
    Serial.println("\nConnecting to laptop server...");

    if (client.connect(serverIP, serverPort)) {

        Serial.println("TCP connection successful!");

        // LEVEL 3: HTTP application communication
        client.println("GET / HTTP/1.1");
        client.println("Host: 192.168.137.1");
        client.println("Connection: close");
        client.println();

        Serial.println("\nHTTP response:");

        unsigned long timeout = millis();

        while (client.connected() || client.available()) {

            if (client.available()) {
                char c = client.read();
                Serial.write(c);
                timeout = millis();
            }

            if (millis() - timeout > 5000) {
                Serial.println("\nResponse timeout!");
                break;
            }
        }

        client.stop();

    } else {
        Serial.println("TCP connection failed!");
    }
}

void loop() {
}

```


<div class="sp-fact-box">
  <div class="sp-fact-title">Notice something important:</div>
 client.connect() establishes a TCP connection. It does not prove that the HTTP application is working. That's why we're also sending a request and reading the response.<br>
<div class="sp-warning-box">
If the TCP connection fails, check that the Python server is running, the laptop hotspot permits communication with its host, and Windows Firewall isn't blocking port 8000.
</div></div>

## You Should Observe

```cpp
Connecting to Wi-Fi.

Wi-Fi connected!
ESP32 IP: 192.168.137.36
Gateway: 192.168.137.1
RSSI: -34

Connecting to laptop server...
TCP connection successful!

HTTP response:
HTTP/1.0 200 OK
Server: SimpleHTTP/0.6 Python/3.14.6
Date: Sat, 21 Nov 2026 14:44:42 GMT
Content-type: text/html; charset=utf-8
Content-Length: 572

<!DOCTYPE HTML>
<html lang="en">
<head>
<meta charset="utf-8">
<style type="text/css">
:root {
color-scheme: light dark;
}
</style>
<title>Directory listing for /</title>
</head>
<body>
<h1>Directory listing for /</h1>
<hr>
<ul>
<li><a href=".gitignore">.gitignore</a></li>
<li><a href=".pio/">.pio/</a></li>
<li><a href=".vscode/">.vscode/</a></li>
<li><a href="include/">include/</a></li>
<li><a href="lib/">lib/</a></li>
<li><a href="platformio.ini">platformio.ini</a></li>
<li><a href="src/">src/</a></li>
<li><a href="test/">test/</a></li>
</ul>
<hr>
</body>
</html>
```

### Let's dissect the output
|Test	|Result	|What it proves|
|--|--|--|
|Wi-Fi	|Connected	|ESP32 associated with hotspot|
|IP configuration	|192.168.137.36	|DHCP assigned an address|
|Gateway	|192.168.137.1	|ESP32 knows its gateway|
|RSSI	|-34 dBm	|Very strong received signal|
|TCP	|Successful	|Connection to laptop port 8000 established|
|HTTP	|200 OK	|Laptop's HTTP server processed the request|


## Understand the Code
### Python provides a built-in HTTP server module that we can run directly from the terminal:
- `python -m http.server`: Starts Python's built-in HTTP server.
- `8000`: Specifies the port on which the server will listen.
- `-bind 0.0.0.0`: Allows the server to accept connections from other devices on the network, rather than restricting access to localhost.

<div class="sp-fact-box">
<p>An important detail: The server shares the contents of the directory from which the command is executed.<br>
<br>For example, if we execute this command from our PlatformIO project directory (as in my case), the ESP32 will be able to access the files and folders within that directory through HTTP.</p></div>

### `WiFiClient client;`
- WiFiClient is a class that allows the ESP32 to establish TCP connections with other devices.
- We create an instance named client, which will be used to connect to our laptop's HTTP server and exchange data.

### `client.connect(serverIP, serverPort)`
```
if (client.connect(serverIP, serverPort)) {
```
- The connect() function attempts to establish a TCP connection with the specified server.
- It takes two parameters:
  - serverIP: IP address of the destination server.
  - serverPort: Port on which the server is listening.
- Returns true if the TCP connection is successfully established and false otherwise.

In our example, the ESP32 attempts to connect to the laptop at 192.168.137.1 on port 8000.

### Sending an HTTP Request
Once the TCP connection is established, we send an HTTP GET request to the server.
```
client.println("GET / HTTP/1.1");
client.println("Host: 192.168.137.1");
client.println("Connection: close");
client.println();
```

Let's understand the individual components:

`GET / HTTP/1.1`
- `GET` specifies the HTTP request method, which is used to retrieve information from the server.
- `/` specifies the requested resource. In this case, it refers to the root directory served by the HTTP server.
- `HTTP/1.1` specifies the HTTP protocol version being used.

`Host: 192.168.137.1`
- Specifies the hostname or IP address of the server we are communicating with.
- This is a required header in `HTTP/1.1` requests.

`Connection: close`
- Informs the server that we want to close the TCP connection after completing the response.

Empty `println()`
- Marks the end of the HTTP request headers.
- This signals that the request is complete and can be processed by the server.

### Receiving the HTTP Response
```
while (client.connected() || client.available()) {

    if (client.available()) {
        char c = client.read();
        Serial.write(c);
        timeout = millis();
    }

    if (millis() - timeout > 5000) {
        Serial.println("\nResponse timeout!");
        break;
    }
}
```

Here, we continuously check for incoming data from the server.

`client.available()`
- Returns the number of bytes available to be read from the TCP connection.
- If data is available, we can retrieve it using client.read().

`client.read()`
- Reads one byte of incoming data from the connection.
- We store the received byte in the character variable c.

`Serial.write(c)`
- Writes the received character directly to the Serial Monitor.
- Since we're reading one byte at a time, repeatedly calling this function allows us to display the complete HTTP response.

`client.connected()`
- Checks whether the TCP connection is still active.

We use `client.connected() || client.available()` so that we continue reading even if the server has closed its connection but some received data is still waiting to be processed.

### Response Timeout
We also introduce a timeout mechanism to prevent the ESP32 from waiting indefinitely for a response.
- `timeout` initially stores the current time using `millis()`.
- Whenever a byte is received, we update timeout with the latest time.
- If no new data arrives for 5 seconds, the condition becomes true and we exit the receiving loop.

This ensures that the ESP32 doesn't remain stuck waiting for incoming data indefinitely.

`client.stop()`
- Closes the TCP connection between the ESP32 and the server.
- We call this after receiving the response or exiting the receiving loop.

<hr class="section-divider"/>

# Quick Recap
We've now covered:
|Topic	|Status|
|--|--|
|AP mode	|Done|
|STA mode	|Done|
|Wi-Fi scanning	|Done|
|Connection events and disconnections	|Done|
|Reconnection strategies	|Done|
|DHCP and static IP	|Done|
|AP + STA coexistence	|Done|
|Non-blocking connection manager	|Done|
|TCP and HTTP communication	|Done|

There are deeper topics we could explore, but we have achieved the objectives of this course without turning it into an entire networking textbook :).

<hr class="section-divider"/>

# BUT WAIT...

Before we close the books, it's time to put all that knowledge to work!
<br>That's where the second part of this course comes in.

**The next article turns everything you've learned here into a real project:** *your phone becomes a motion controller, the ESP32 receives its commands over Wi-Fi, and a game on your laptop responds to your tilts and button presses. Along the way we'll meet HTTPS, certificates, the ESP32's filesystem and serial communication, and at the end you'll have the tools to build a controller for any game.*

## **Can't wait? The finished project is already on GitHub:** <br>[Wireless-Game-Controller](https://github.com/Rishi-SrivastavaECE/Wireless-Game-Controller)

Follow the **README** and you'll be steering a game from your phone in about ten minutes. You'll need an ESP32 DevKit, a USB cable, a phone, and a laptop with VS Code, PlatformIO and Python. Your phone will show a security warning along the way. That's expected, and the README explains why.

It's a copy-and-run version, so some of it will look like magic until Part 2 explains how and why it all works. That's what the article is for.

Want to know when Part 2 is out?

- Subscribe to the free newsletter to get notified.
- Follow me on LinkedIn for updates.
- Or simply revisit this article later. 

[Click here for - Part 2](turning-your-phone-into-a-wireless-game-controller-using-esp32)
<br>See you in Part 2! 🚀

<hr class="section-divider"/>

# Appendix

Here are some technical details, interesting observations, and little discoveries I came across while creating this course.

**This isn't part of the main course**. Think of it as a collection of small detours and musings. But if you're a tech geek who enjoys understanding what's happening behind the scenes, you might enjoy these!

## 1. One Wi-Fi Network, Multiple Access Points?

While experimenting with `WiFi.scanNetworks()`, I noticed something unusual.

Instead of finding just a few different networks, my ESP32 detected 11 entries, all broadcasting the same SSID:

```text
Starting Wi-Fi scan...
11 networks found:

1. SSID: VITC-HOS2-4 | RSSI: -53 dBm | Channel: 11
2. SSID: VITC-HOS2-4 | RSSI: -64 dBm | Channel: 11
3. SSID: VITC-HOS2-4 | RSSI: -70 dBm | Channel: 6
4. SSID: VITC-HOS2-4 | RSSI: -75 dBm | Channel: 1
...
```

At first, this might seem strange. Why are there so many entries with exactly the same network name?

The likely explanation is that the hostel uses multiple Wi-Fi access points distributed across the building.

### Multiple Access Points (APs)

In places like colleges, hostels, offices and airports, a single router usually isn't sufficient to provide coverage across the entire premises.

Instead, multiple access points are deployed at different locations. These access points can broadcast the same SSID and use the same authentication credentials.

This allows users to connect to what appears to be a single Wi-Fi network while their devices communicate through different access points depending on their location.

For example, imagine walking from one end of a hostel to another. Your phone might initially connect to an access point near your room and eventually switch to another access point closer to the common area.

Ideally, this transition happens without requiring you to manually connect to another network.

### But how do we distinguish these access points?

This is where BSSID comes into the picture.

### BSSID (Basic Service Set Identifier)

An SSID identifies the Wi-Fi network by its name, whereas a BSSID identifies a particular Basic Service Set, typically through the MAC address of the access point's wireless interface.

We can retrieve it using:

```cpp
uint8_t* bssid = WiFi.BSSID(i);
```

Here, `i` represents the index of the network discovered during the scan.

I modified my scanning code to include the BSSID and got the following output:

```text
Starting Wi-Fi scan...
6 networks found:

1. SSID: RISHI 8002 | BSSID: EE:65:38:22:4D:D5 | RSSI: -38 dBm | Channel: 11
2. SSID: VITC-HOS2-4 | BSSID: B0:1F:8C:85:A6:21 | RSSI: -70 dBm | Channel: 11
3. SSID: VITC-HOS2-4 | BSSID: A8:5B:F7:77:7B:01 | RSSI: -76 dBm | Channel: 11
4. SSID: VITC-HOS2-4 | BSSID: A8:5B:F7:74:2A:41 | RSSI: -77 dBm | Channel: 11
5. SSID: VITC-HOS2-4 | BSSID: B0:1F:8C:8A:DE:C0 | RSSI: -79 dBm | Channel: 1
6. SSID: VITC-HOS2-4 | BSSID: B0:1F:8C:DA:A2:21 | RSSI: -87 dBm | Channel: 6
```

Now we can distinguish the individual wireless networks even though they share the same SSID.

One important distinction: a BSSID identifies a wireless access point interface or BSS, not necessarily an entire physical access point. A single physical access point can advertise multiple BSSIDs, for example, for different frequency bands or virtual networks.

So, the 5 different BSSIDs don't necessarily mean there are exactly 5 physical access points.

## 2. Why Do Wi-Fi Access Points Use Different Channels?

Looking at the scan results, you'll notice that the access points aren't all operating on the same channel.

Some use channel 1, others use channel 6, and some use channel 11.

This is intentional.

Wi-Fi networks operating in the 2.4 GHz band use different channels to communicate. However, these channels aren't completely independent of each other.

For typical 20 MHz channel widths, channels 1, 6 and 11 are commonly used because they are non-overlapping.

<image-placeholder />

If nearby access points use overlapping channels, their transmissions can interfere with one another, potentially reducing network performance.

By distributing access points across different channels, network administrators can reduce interference and improve the overall network experience.

Of course, channels can be reused when access points are sufficiently separated. You don't need a completely unique channel for every access point in an entire building.


## 3. The Sticky Client Problem

Here's something you might have experienced without even realising it.

Imagine you're connected to a Wi-Fi access point in your hostel room. You walk to another part of the building, where a different access point provides a much stronger signal.

However, your phone continues communicating with the original access point even though the signal is now considerably weaker.

This behaviour is often referred to as the **Sticky Client Problem**.

Why does this happen?

The decision to roam between access points is generally made by the client device (your phone or laptop), rather than being entirely controlled by the access points.

Different devices have different roaming algorithms and thresholds. Some devices are more aggressive about switching to a stronger access point, while others prefer to maintain their existing connection for longer.

As a result, your device might remain connected to a weaker access point even when a better option is available.

### The Airplane Mode Trick

One simple workaround is to toggle Airplane Mode on and off.

Doing this forces the wireless connection to disconnect and subsequently reconnect.

During reconnection, your device performs network discovery again and can select a more suitable access point.

This is why the Airplane Mode trick sometimes fixes a seemingly poor Wi-Fi connection even when you're still in the same location.

It's not guaranteed to select the strongest access point, though. The final selection still depends on the device's network selection logic.

Modern Wi-Fi networks can also use roaming assistance mechanisms such as 802.11k and 802.11v to help clients discover and move between access points more efficiently.
