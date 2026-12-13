---
title: "KiCad Schematic Editor: Creating Your First Circuit"
date: "2026-12-11"
cover: "/images/kicad-workshop/cover.webp"
series: "kicad-workshop"
order: 5
draft: true
---

# KiCad Schematic Editor: Creating Your First Circuit

**Learn to place components, draw electrical connections, use labels and power symbols, and organize your first schematic in KiCad 10.**

We've installed KiCad, created our first project and understood how a circuit is planned before we begin drawing it.

Now it's time to open the Schematic Editor and create our first circuit.

In this article, we'll learn how to work with schematic symbols, connect components, add power symbols and labels, and organize our circuit.

We'll use a simple battery-powered LED circuit as our first exercise. It might look basic, but it will introduce most of the fundamental operations we'll need when designing more complicated circuits.

Let's get started!

---

## 1. Opening the Schematic Editor

Open KiCad and select the `Pizza_Temperature_Coaster` project we created in the previous article.

From the Project Manager, open the Schematic Editor.

[Image placement: KiCad Project Manager with the Schematic Editor highlighted.]

You'll be greeted by an empty schematic workspace.

[Image placement: Empty KiCad 10 Schematic Editor workspace.]

Before placing components, let's understand a few elements of this interface.

- **Canvas:** The main drawing area where we create our circuit.
- **Top toolbar:** Contains common operations such as saving, undoing, redoing and annotation.
- **Right toolbar:** Contains tools for placing symbols, drawing wires, adding labels and other schematic objects.
- **Left toolbar:** Provides selection and other editing tools.
- **Appearance panel:** Controls the visibility and appearance of different schematic elements.

You don't need to memorize every tool right now. We'll introduce the important ones as we use them.

## 2. Setting up the schematic sheet

Before drawing the circuit, let's configure the schematic sheet.

Go to:

**File → Page Settings**

[Image placement: KiCad Page Settings dialog.]

Here, you can configure details such as:

- Page size.
- Page orientation.
- Title.
- Date.
- Revision.
- Company name.
- Comments.

For our exercise, we'll use an A4 sheet in landscape orientation.

You can give the schematic a title such as:

`Battery Powered LED Circuit`

The title block is useful when documenting and sharing schematics, especially as designs become larger.

Click OK to apply the settings.

## 3. Understanding the schematic grid

You'll notice that the schematic workspace contains a grid of regularly spaced points.

This grid helps us position components and connect their pins accurately.

KiCad symbols are designed around standard grid spacing. Keeping components and wires aligned to the grid helps prevent accidental connection problems.

For the standard KiCad symbol libraries, a 50 mil grid is a commonly recommended spacing for schematic placement and wiring.

Remember:

1 inch = 1000 mils.

Therefore:

50 mil = 1.27 mm.

You can adjust the grid using the grid selection controls in the editor.

For now, stick to the default schematic grid.

**Why does this matter?**

Electrical connections in KiCad depend on exact coordinates. Two wires that visually appear to touch may not actually be connected if their endpoints don't coincide.

Using the grid helps us avoid this problem.

---

## 4. Placing components in the schematic

Let's create a simple circuit consisting of:

- A battery.
- A resistor.
- An LED.

The battery supplies electrical energy, the resistor limits current, and the LED produces light.

### Opening the symbol selection window

In KiCad, electronic components are represented by schematic symbols.

To place a symbol:

1. Move your cursor to an empty area of the schematic.
2. Press the `A` key.
3. The Choose Symbol window will appear.
4. Search for the component you need.
5. Select the appropriate symbol and press Enter or click OK.
6. Move the cursor to the desired position and click to place it.

[Image placement: Choose Symbol dialog with the LED symbol selected.]

Let's add the components one by one.

### A. Adding the battery

Press `A` and search for:

`Battery_Cell`

Select the generic battery cell symbol and place it on the left side of the schematic.

[Image placement: Battery symbol placed on the schematic.]

### B. Adding the resistor

Press `A` again and search for:

`R`

Select the generic resistor symbol from the Device library.

Place it to the right of the battery.

### C. Adding the LED

Press `A` and search for:

`LED`

Select the generic LED symbol and place it below the resistor.

[Image placement: Battery, resistor and LED arranged on the schematic.]

At this point, we have placed all the components required for our circuit.

Notice that the symbols contain pins. These pins represent the electrical terminals through which the components connect to the rest of the circuit.

We'll connect them in the next section.

---

## 5. Moving, rotating and editing symbols

Before connecting the components, let's learn a few basic editing operations.

Sometimes the symbols won't appear in the orientation or position we want.

KiCad provides several tools for modifying their placement.

### Moving a symbol

Hover over a symbol and press:

`M`

This activates the Move tool.

Move your cursor to the desired location and click to place the symbol.

### Rotating a symbol

Hover over a symbol and press:

`R`

Each press rotates the symbol by 90 degrees.

### Dragging a symbol

Press:

`G`

This activates the Drag tool.

Unlike moving, dragging attempts to preserve the connections attached to the object being moved.

This distinction becomes particularly useful when working with more complicated schematics.

### Deleting a symbol

Hover over the symbol and press:

`Delete`

### Editing symbol properties

Hover over a symbol and press:

`E`

This opens its properties window.

Here, you can inspect and modify information such as:

- Reference designator.
- Component value.
- Footprint assignment.
- Component fields.

For our example, we'll use:

| Component | Value |
|---|---|
| Battery | 3V |
| Resistor | 1k |
| LED | LED |

These values are for our simple demonstration circuit, not the final coaster design.

[Image placement: Symbol properties window showing resistor value and reference.]

We'll explore component properties, library management and footprints in much greater detail in Article 06.

---

## 6. Connecting components using wires

Now comes one of the most important operations in schematic design: establishing electrical connections.

In KiCad, these connections are called **nets**.

A net represents an electrical connection between one or more component pins.

To connect two pins, we use the Wire tool.

### Drawing a wire

There are two convenient ways to start drawing a wire:

- Press `W` while hovering over an unconnected pin.
- Select the Wire tool from the right toolbar.

Move the cursor to the first pin and click.

Move towards the second pin and click again to finish the connection.

You can also use intermediate clicks to create bends in the wire.

Press `Esc` to cancel an unfinished wire operation.

[Image placement: Drawing a wire between two component pins in KiCad.]

### Connecting our circuit

For our battery-powered LED circuit, establish the following connections:

1. Battery positive terminal to the resistor.
2. Resistor to the LED anode.
3. LED cathode to the battery negative terminal.

This creates a closed electrical loop.

[Image placement: Battery, resistor and LED connected in a complete series circuit.]

Notice that the LED has two terminals:

- **Anode:** Positive terminal.
- **Cathode:** Negative terminal.

The direction matters because an LED is a polarized component.

Our circuit is now electrically connected.

### Understanding junctions

Sometimes several wires meet at a common point.

KiCad uses a junction marker to indicate that the wires are electrically connected.

For example, imagine a wire branching into two separate paths.

If all three wire endpoints meet at the same location, KiCad can represent the connection using a junction.

[Image placement: Example of a connected junction compared with crossing wires without a junction.]

A useful distinction:

Two wires that merely cross each other are not necessarily connected. The actual connection depends on their endpoints and junctions.

Always inspect your connections instead of relying only on how they look.

---

## 7. Adding power symbols

As schematics become larger, drawing long wires from every power source can make the circuit difficult to read.

KiCad provides power symbols to represent connections to named power nets.

For example, we commonly use:

- `GND` for ground.
- `VCC` for a positive supply net.

To place a
