---
title: "Before Opening the Schematic Editor: Understanding Your Circuit"
date: "2026-12-11"
cover: "/images/kicad-workshop/cover.webp"
series: "kicad-workshop"
order: 4
draft: true
---

# Before Opening the Schematic Editor: Understanding Your Circuit

**Break down your project into functional blocks, understand the components involved and plan your first analogue circuit.**

So far, we've explored KiCad, installed the software and created our first project.

You might be tempted to open the Schematic Editor and start placing components. But there's something we should do first.

Before drawing a circuit, we need to understand what the circuit is supposed to accomplish.

Think about it: if we don't know what we're building, how will we know which components to use, how they should be connected, or whether our final design is working correctly?

In this article, we'll approach our first project from an engineering perspective.

We'll break down the Pizza Temperature Coaster into functional blocks, understand the electronic components involved and establish a basic circuit architecture.

By the end, we'll have a clear plan to translate into a schematic in the next article.

Let's begin!

---

## 1. Start with the problem, not the components

Our project is a temperature-indicating coaster.

The idea is simple: place a cup on the coaster, adjust a knob to select your preferred temperature condition, and let the coaster indicate whether the drink has reached that condition.

We want two visual states:

- **Red LED:** The drink is still above the selected temperature threshold.
- **Green LED:** The measured temperature has reached or fallen below the selected threshold.

But how do we make an electronic circuit do this?

We need to answer a few questions:

1. How will the circuit sense temperature?
2. How will the user select their preferred temperature?
3. How will the circuit compare the measured temperature with the selected threshold?
4. How will we communicate the result?
5. How will the entire circuit be powered?

These questions help us identify the functional blocks of our circuit.

## 2. Breaking the project into functional blocks

A functional block represents one particular job performed by a circuit.

Instead of thinking about every resistor, capacitor and connection immediately, we divide the project into smaller sections.

Our coaster can be divided into five main blocks:

**1. Temperature sensing**

Measures the temperature at the coaster's sensing surface.

**2. Temperature adjustment**

Allows the user to select their preferred temperature threshold.

**3. Comparison**

Determines whether the measured temperature is above or below the selected threshold.

**4. Visual indication**

Uses red and green LEDs to communicate the result.

**5. Power supply**

Provides the electrical energy required by the circuit.

Here's how these blocks interact:

[Image placement: A functional block diagram showing Temperature Sensor and User Temperature Setting feeding into a Comparator, which controls Red/Green LEDs. A Battery supplies the circuit.]

Notice that we haven't discussed individual component values or drawn electrical connections yet.

That's intentional.

First, we establish what each section needs to accomplish. Then we select the components and work out how to connect them.

---

## 3. Understanding the temperature sensor: NTC Thermistor

Let's begin with the most important part of our project: measuring temperature.

For this, we'll use an **NTC thermistor**.

A thermistor is a temperature-sensitive resistor. Its electrical resistance changes depending on the temperature.

There are two common types:

- **NTC (Negative Temperature Coefficient):** Resistance decreases as temperature increases.
- **PTC (Positive Temperature Coefficient):** Resistance increases as temperature increases.

For our coaster, we'll use an NTC thermistor.

### How does an NTC thermistor work?

Imagine measuring the resistance of an NTC thermistor at two different temperatures.

At a lower temperature, it has a relatively higher resistance.

As its temperature increases, its resistance decreases.

This relationship can be represented as:

\[
T \uparrow \quad \Rightarrow \quad R_{\text{NTC}} \downarrow
\]

[Image placement: NTC thermistor component photograph alongside a graph showing resistance decreasing as temperature increases.]

But there's a problem.

Our circuit needs to work with electrical signals, particularly voltages. A resistance value by itself isn't directly suitable for the comparison circuit we have in mind.

So how do we convert this changing resistance into a voltage?

### Introducing the voltage divider

A voltage divider is a simple circuit consisting of two resistors connected in series across a supply voltage.

The voltage at the junction between them depends on their resistance values.

Its output voltage is:

\[
V_{\text{out}}=V_{\text{in}}\frac{R_2}{R_1+R_2}
\]

Now, if we replace one of these resistors with an NTC thermistor, the output voltage changes with temperature.

That's exactly what we need!

As the thermistor's resistance changes, the voltage at the divider's output changes as well.

[Image placement: A voltage divider schematic containing a fixed resistor and an NTC thermistor, with the output taken from their junction.]

One important detail: the thermistor can be placed either above or below the fixed resistor in the divider. This changes whether the output voltage increases or decreases with temperature.

We'll decide the arrangement when designing the actual circuit.

For now, remember:

**An NTC thermistor allows us to convert temperature changes into resistance changes, and a voltage divider allows us to convert those resistance changes into voltage changes.**

---

## 4. Setting the preferred temperature: Potentiometer

Next, we need a way for the user to select their preferred temperature condition.

For this, we'll use a potentiometer.

A potentiometer is a three-terminal variable resistor.

It has two outer terminals connected to the ends of a resistive track and a third terminal connected to a movable contact called the wiper.

As we rotate the knob, the wiper changes position along the resistive track.

This allows us to obtain a variable voltage when the potentiometer is connected as a voltage divider.

[Image placement: A physical potentiometer alongside its schematic symbol.]

For our coaster, the potentiometer will provide an adjustable reference voltage.

This voltage represents the temperature threshold selected by the user.

For example, turning the knob changes the reference voltage, which changes the temperature condition at which the indicator switches from red to green.

There's an important distinction here:

The potentiometer doesn't directly measure or set the temperature. It adjusts a reference voltage that our circuit will use to determine the desired temperature threshold.

We'll calibrate its markings against actual temperature measurements later.

---

## 5. Comparing the two voltages: Comparator

Now we have two voltage signals:

1. A voltage that changes with the temperature measured by the thermistor.
2. A reference voltage adjusted using the potentiometer.

We need a circuit that can compare them.

This is where a **comparator** comes in.

A comparator is an electronic circuit that compares two input voltages and changes its output state depending on which input is higher.

For example:

- If the sensor voltage is higher than the reference voltage, the comparator produces one output state.
- If the sensor voltage is lower than the reference voltage, it produces the opposite output state.

[Image placement: Comparator symbol showing its two inputs, labelled + and −, and its output.]

The comparator doesn't directly understand temperature.

It only compares voltages.

Our voltage divider and potentiometer allow us to represent temperature and the user's selected threshold as voltages. The comparator then determines the relationship between them.

This is the central idea behind our coaster.

### What about the LM393?

For our project, we'll investigate the LM393 comparator.

It is a commonly used dual comparator IC, meaning it contains two independent comparator circuits inside one package.

We'll explore its pinout, electrical characteristics and output configuration when selecting components and drawing the actual schematic.

One characteristic worth knowing in advance is that the LM393 uses an open-collector output. This means its output requires an appropriate pull-up arrangement to produce the logic levels needed by the rest of the circuit.

We'll handle that during circuit implementation.

### Introducing hysteresis

There's another problem we should consider.

Imagine the temperature is very close to the selected threshold.

Small temperature fluctuations or electrical noise could cause the comparator output to switch repeatedly between its two states.

The LEDs might flicker between red and green.

That's undesirable.

To prevent this, we can introduce **hysteresis**.

Hysteresis creates two slightly different switching thresholds:

- One threshold for switching from red to green.
- Another threshold for switching from green back to red.

This creates a small temperature band in which the circuit retains its previous state instead of continuously switching.

[Image placement: Comparator hysteresis graph showing separate rising and falling switching thresholds.]

We'll explore how to implement this using feedback in our comparator circuit.

For now, understand why hysteresis is useful: it makes the indicator more stable when the measured temperature is close to the selected threshold.

---

## 6. Communicating the result: LEDs

Once the comparator determines the temperature condition, we need to communicate the result to the user.

We'll use two LEDs:

- Red LED for the hotter-than-selected condition.
- Green LED for the ready condition.

LED stands for Light Emitting Diode.

It is a semiconductor device that emits light when current flows through it in the appropriate direction.

[Image placement: Red and green LEDs with their schematic symbols.]

LEDs are polarized components, meaning they have an anode and a cathode.

They also require current limiting, typically using a series resistor, to prevent excessive current from damaging them.

Our comparator circuit will control which indicator is active.

We'll design the output stage so that the red and green indicators represent the two temperature conditions clearly.

---

## 7. Powering the coaster

Every electronic circuit needs a power source.

For our first version, we'll use a replaceable battery.

This keeps the design relatively simple because we don't need to introduce a charging circuit, USB power management or rechargeable battery protection into our first project.

However, choosing a battery isn't just about finding one that physically fits.

We need to consider:

- The circuit's operating voltage.
- The current consumed by the comparator and other components.
- LED current consumption.
- Battery capacity.
- Expected operating time.

Since our device is intended to be a coaster, we also need to keep the battery and electronics away from the hot cup-contact surface.

We'll calculate the actual power budget before selecting the battery and final component values.

---

## 8. Putting everything together

We now understand the purpose of each functional block and the components that will help us implement them.

Let's bring the complete concept together.

| Functional block | Component or circuit | Purpose |
|---|---|---|
| Temperature sensing | NTC thermistor | Detects temperature changes |
| Signal conversion | Voltage divider | Converts resistance changes into voltage changes |
| Temperature adjustment | Potentiometer | Sets the reference voltage |
| Comparison | LM393 comparator | Compares sensor and reference voltages |
| Stability | Hysteresis feedback | Prevents rapid switching near the threshold |
| Visual indication | Red and green LEDs | Communicates the temperature condition |
| Power | Replaceable battery | Supplies energy to the circuit |

[Image placement: Complete functional block diagram of the Pizza Temperature Coaster.]

At this point, we have a clear understanding of how the device should work.

But there are still some engineering considerations to resolve before we finalize the schematic.

### A note about measuring the drink temperature

Our thermistor is located in the coaster, not inside the drink.

This means it measures the temperature at its own sensing location, which is thermally coupled to the bottom of the cup.

It does not directly measure the liquid temperature.

Different cup materials, contact surfaces and thermal transfer rates can influence the measurement.

We'll investigate the mechanical arrangement and calibrate the sensor during prototyping.

We should avoid claiming that the coaster measures the exact temperature of the drink.

### A note about temperature markings

The potentiometer provides an adjustable voltage, but the relationship between its rotation and the actual temperature threshold isn't automatically linear.

The NTC thermistor has a nonlinear resistance-temperature relationship.

We'll need to calibrate the complete circuit before printing precise temperature markings around the knob.

This is another interesting engineering problem we'll solve as the project develops.

---

## 9. What's next?

We've now gone from a simple idea to a functional circuit architecture.

We understand why we're using an NTC thermistor, how a voltage divider converts its resistance into a voltage, how a potentiometer establishes a reference and how a comparator can determine the temperature condition.

We've also identified the need for hysteresis, current limiting and a suitable power source.

The next step is to translate this understanding into an actual electrical schematic.

In the next article, we'll open KiCad's Schematic Editor and begin placing components, connecting wires, adding power symbols and organizing our circuit.

We'll finally start drawing!

**See you in the next one.**
