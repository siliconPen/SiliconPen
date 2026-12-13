---
title: "Setting Up KiCad 10: Installation, Configuration and Interface"
date: "2026-12-11"
cover: "/images/kicad-workshop/cover.webp"
series: "kicad-workshop"
order: 2
draft: true
---

# Setting Up KiCad 10: Installation, Configuration and Interface

**Install KiCad, configure your workspace and get familiar with the tools you'll use to design your first PCB.**

In the previous article, we explored what printed circuit boards are, why they are important and how KiCad helps us design them.

Now it's time to get our hands dirty.

Before we start designing circuits, we need to install KiCad and become familiar with its workspace. We'll go through the installation process, configure the essential settings and take a look at the different tools available in the software.

By the end of this article, you'll have a working KiCad installation and know where to find the tools we'll be using throughout this series.

Let's begin!

---

## 1. Downloading KiCad

KiCad is available for Windows, macOS and Linux. You can download it directly from its official website.

**Official download page:** https://www.kicad.org/download/

[Image placement: KiCad official download page showing the operating system choices.]

For this course, we'll be using **KiCad 10**. Make sure you download the latest stable release available in the 10.0 series.

You may also encounter testing builds and nightly development builds on the download page. These are intended for testing newer changes and may contain bugs. For learning and designing our project, we'll stick to the stable release.

### System requirements

KiCad can run on a fairly wide range of computers. You don't need a dedicated workstation to get started.

According to the official system requirements, the general recommendations include:

- A supported 64-bit processor architecture.
- At least 1 GB of RAM, with more than 2 GB recommended.
- Up to 10 GB of available storage space.
- A graphics card supporting OpenGL 2.1 or newer.
- A display resolution of 1280 × 1024 or higher, with 1920 × 1080 recommended.

These are general requirements rather than a guarantee of good performance for every design. Larger boards and 3D models may require more resources.

You can check the latest requirements here:

https://www.kicad.org/help/system-requirements/

---

## 2. Installing KiCad

The installation process differs slightly depending on your operating system.

### A. Windows

[Image placement: KiCad Windows download page.]

1. Visit https://www.kicad.org/download/windows/.
2. Select the appropriate installer for your system.
3. Download the installer and run it.
4. Follow the installation wizard.
5. Keep the standard component and library options enabled.

If your computer uses a conventional Intel or AMD processor, choose the x64 installer. Windows on ARM systems should use the ARM64 installer.

[Image placement: Windows KiCad installation wizard.]

The installation may take a few minutes depending on your computer and internet connection.

Once the installation is complete, you can launch KiCad from the Start menu.

### B. macOS

[Image placement: KiCad macOS download page.]

1. Visit https://www.kicad.org/download/macos/.
2. Download the appropriate installer for your Mac.
3. Open the downloaded disk image.
4. Follow the installation instructions provided by the package.
5. Launch KiCad from your Applications folder.

Make sure you select the appropriate package for your Mac's processor architecture.

### C. Linux

Linux users can install KiCad using packages provided for their distribution or other officially documented installation methods.

Visit:

https://www.kicad.org/download/linux/

Choose the instructions appropriate for your distribution.

One thing to keep in mind is that distribution repositories may not always provide the latest stable KiCad release. If you want to follow this course using the same version and interface, check the installed version after installation.

---

## 3. First launch and library setup

When you launch KiCad for the first time, you'll be greeted by its initial configuration window.

[Image placement: KiCad first-launch configuration window.]

This setup process helps initialize your preferences and component libraries.

If you're installing KiCad for the first time, you'll generally be presented with options to:

- Start with the default settings.
- Import settings from a previous KiCad installation.
- Configure the component libraries.

For beginners, the recommended approach is to start with the default settings.

### Setting up the libraries

This is an important step.

KiCad uses libraries to store schematic symbols, PCB footprints and other reusable design elements.

We'll explore the difference between symbols and footprints in a later article. For now, all you need to know is that these libraries provide the components we'll use while designing circuits.

When asked how to initialize the libraries, select:

**Start with the built-in KiCad libraries.**

[Image placement: KiCad library initialization screen with built-in libraries selected.]

This will configure the default library tables and make the standard KiCad component libraries available.

You don't need to manually download individual component libraries at this stage.

### Updates and privacy settings

KiCad may also ask whether you want to enable update notifications and certain privacy-related options.

You can keep the default settings for now. These preferences can be changed later.

Once the setup is complete, KiCad will open its main window: the **Project Manager**.

---

## 4. Exploring the KiCad Project Manager

[Image placement: KiCad 10 Project Manager screenshot.]

The Project Manager is the central workspace from which we access the different KiCad tools and manage our projects.

You'll find the available design tools on the right side of the window and the project-related files in the main file list when a project is open.

Let's briefly understand the tools available here.

### Schematic Editor

The Schematic Editor is where we draw and organize our electronic circuits.

Instead of physically arranging components, we use standardized symbols to represent them and establish their electrical connections.

We'll use this editor extensively when designing the coaster's thermistor and comparator circuit.

### PCB Editor

The PCB Editor is where we translate our schematic into a physical board.

We place component footprints, define the board outline and connect components using copper tracks.

This is where our pizza-shaped PCB will gradually take form.

### Symbol Editor

The Symbol Editor allows us to create and modify schematic symbols.

If a component isn't available in the standard libraries, we can create a custom symbol for it.

### Footprint Editor

The Footprint Editor allows us to create and modify PCB footprints.

A footprint defines the physical pad arrangement and other mounting details required to place a component on a PCB.

### Gerber Viewer

The Gerber Viewer allows us to inspect Gerber files generated for PCB manufacturing.

These files describe the different layers and features of our board in a format that fabrication facilities can use.

### PCB Calculator

The PCB Calculator is a collection of utilities for various electrical and PCB-related calculations.

For example, it includes tools for calculating track width, resistance and other PCB parameters.

### 3D Viewer

The 3D Viewer allows us to visualize our PCB as a three-dimensional model.

This is particularly useful for checking component placement, connector orientation and the overall physical appearance of a board before manufacturing.

[Image placement: A collage showing the Schematic Editor, PCB Editor, PCB Calculator and 3D Viewer.]

These tools work together to form the KiCad design environment. We'll explore each one when we reach the relevant stage of our project.

---

## 5. Taking a first look at the editors

Before we start creating our first project, let's briefly open the two editors we'll use most frequently.

### A. Schematic Editor

Open the Schematic Editor from the Project Manager.

[Image placement: KiCad Schematic Editor with an empty workspace.]

The first thing you'll notice is a large drawing area surrounded by toolbars and panels.

This is where we'll create our circuit schematics.

Some important elements you'll encounter include:

- **Canvas:** The main area where the schematic is drawn.
- **Toolbars:** Provide access to frequently used commands.
- **Symbol placement tools:** Used to add electronic components.
- **Wiring tools:** Used to establish electrical connections.
- **Properties and editing panels:** Used to inspect and modify selected objects.

Don't worry about remembering all the buttons right now. We'll explore the editor properly when we begin schematic design.

### B. PCB Editor

Now open the PCB Editor.

[Image placement: KiCad PCB Editor showing an empty board workspace and layer manager.]

Unlike the Schematic Editor, this workspace is dedicated to the physical design of our PCB.

You'll notice that it contains several layers and tools for positioning components, drawing tracks and defining the board geometry.

Some important elements include:

- **Canvas:** The area where the PCB layout is created.
- **Layer Manager:** Used to select and manage different PCB layers.
- **Appearance Panel:** Controls the visibility and appearance of board objects.
- **Placement and routing tools:** Used to position footprints and create copper connections.
- **Design Rules and Constraints:** Used to configure physical design requirements.

We'll explore layers, footprints, routing and board setup in much greater detail in the upcoming articles.

For now, simply familiarize yourself with the two editors.

---

## 6. Configuring your workspace

KiCad provides several preferences that allow you to customize its appearance and behaviour.

You can access them through:

**Preferences → Preferences**

[Image placement: KiCad Preferences window.]

There are many settings available, but we don't need to modify most of them right now.

Here are a few things worth knowing.

### Appearance and themes

KiCad allows you to adjust the appearance of its interface and editor canvases.

Choose a theme that you find comfortable to work with. This is largely a matter of personal preference.

### Units

KiCad supports different measurement units, including millimetres and inches.

We'll generally use millimetres throughout this course, since they are commonly used for PCB dimensions and component footprints.

### Hotkeys

KiCad provides keyboard shortcuts for many frequently used commands.

Learning a few of these shortcuts can make your workflow considerably faster.

However, don't try to memorize everything immediately. We'll introduce useful shortcuts naturally as we work through the different editors.

### Saving your preferences

Once you're comfortable with the settings, apply your changes and close the preferences window.

You can always revisit these options later.

**A small recommendation:** Don't spend too much time customizing the interface before you've actually used the software. You'll understand which settings matter once you start designing.

---

## 7. What's next?

Congratulations! You now have KiCad installed and are familiar with its main workspace.

We've explored the Project Manager, taken a first look at the Schematic and PCB Editors, and understood the purpose of some of the other tools included in KiCad.

But there's one important thing we haven't done yet.

We haven't created a project.

In the next article, we'll create our first KiCad project and understand how its files are organized.

We'll also explore how the schematic and PCB layout belong to the same project and how KiCad keeps the two connected.

And that's where our actual PCB design journey begins!

**See you in the next one.**
