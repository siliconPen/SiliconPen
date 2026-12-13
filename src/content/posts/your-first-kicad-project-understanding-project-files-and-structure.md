---
title: "Your First KiCad Project: Understanding Project Files and Structure"
date: "2026-12-11"
cover: "/images/kicad-workshop/cover.webp"
series: "kicad-workshop"
order: 3
draft: true
---

# Your First KiCad Project: Understanding Project Files and Structure

**Create your first KiCad project, understand its file structure and learn how your schematic and PCB layout work together.**

We've installed KiCad, explored its interface and familiarized ourselves with the different tools available.

Now it's time to create our first project.

You might be wondering why we're spending an entire article just understanding project files. Isn't PCB design about drawing circuits and connecting components?

Well, before we start designing anything, it's worth understanding how KiCad organizes our work. A PCB design isn't just one file. It consists of several related files, each responsible for a different part of the design.

Understanding this structure will help us organize our projects, avoid losing important information and work more efficiently as our designs become complex.

Let's create our first project!

---

## 1. Creating a new KiCad project

Open KiCad to access the Project Manager.

There are two ways to create a new project:

- Click **File → New Project** from the menu.
- Use the New Project button in the toolbar.

You can also use the keyboard shortcut `Ctrl + N` on the default configuration.

[Image placement: KiCad Project Manager highlighting File → New Project.]

A project creation window will appear.

For now, we'll use the default project template. This gives us a clean starting point without any predefined circuit or PCB layout.

Select the Default template and click OK if the template selection window appears.

[Image placement: KiCad project template selection window.]

Next, choose where you want to save your project and enter its name.

Since we'll be using this project throughout our course, let's call it:

`Pizza_Temperature_Coaster`

Make sure the **Create a new folder for the project** option is enabled.

This is important because it keeps all the files associated with the project together in a dedicated directory.

Click Save to create the project.

[Image placement: New Project dialog showing Pizza_Temperature_Coaster as the project name and the new-folder option enabled.]

Congratulations! You've just created your first KiCad project.

The Project Manager should now display the files associated with it.

---

## 2. Understanding the project folder

Let's take a look at the folder we just created.

Open the project directory using your operating system's file explorer.

You'll find several files with different extensions.

[Image placement: File explorer showing the newly created Pizza_Temperature_Coaster project directory.]

The three most important files we'll encounter initially are:

| File | Purpose |
|---|---|
| `Pizza_Temperature_Coaster.kicad_pro` | Stores project-level settings |
| `Pizza_Temperature_Coaster.kicad_sch` | Stores the schematic design |
| `Pizza_Temperature_Coaster.kicad_pcb` | Stores the PCB layout |

Let's understand what each of them does.

### A. The project file — `.kicad_pro`

This is the main project file.

It stores project-level settings shared between the Schematic Editor and PCB Editor.

For example, it contains settings related to the design rules and other project configuration options.

Think of it as the configuration file that tells KiCad how the project is set up.

### B. The schematic file — `.kicad_sch`

This file contains the electrical schematic of our design.

It stores information about the schematic symbols, their properties and the electrical connections between them.

For example, when we eventually draw the thermistor circuit for our coaster, the symbols and connections will be stored in this file.

A project can also contain multiple schematic sheets, which we'll explore when we discuss schematic design.

### C. The PCB file — `.kicad_pcb`

This file stores the physical PCB design.

It contains information such as:

- Component footprints and their positions.
- Copper tracks and vias.
- Board outlines.
- Copper zones.
- Layer information.
- Other physical design objects.

When we eventually create the pizza-shaped board, its physical layout will be stored here.

[Image placement: Three-column illustration showing the project file, schematic file and PCB file with their respective purposes.]

Notice something important?

The schematic and PCB layout are stored in separate files, even though they belong to the same project.

This separation allows us to work on the electrical design and physical layout independently while keeping them associated with one another.

---

## 3. How does KiCad connect the schematic and PCB?

This is one of the most important concepts to understand.

Although the schematic and PCB are separate files, KiCad provides tools to keep their electrical design information coordinated.

Consider what happens when we design a circuit.

First, we create the schematic and define the electrical connections between components.

Then, we assign footprints to those components and transfer the design information to the PCB Editor.

KiCad uses this information to associate schematic components with their corresponding physical footprints and establish the required connections.

If we later modify the schematic, we can use:

**Tools → Update PCB from Schematic**

This updates the PCB layout with changes made to the schematic.

[Image placement: KiCad schematic editor and PCB editor side by side, illustrating the update from schematic to PCB workflow.]

However, there's an important distinction here.

KiCad doesn't simply make every change in one editor appear instantly in the other. The schematic and PCB are separate design documents, and we use the appropriate update workflow to synchronize their design information.

This is especially useful when working on larger projects where circuit changes happen frequently.

We'll explore this process in detail when we begin working with schematics and PCB layouts.

---

## 4. What about the other files and folders?

Apart from the three main files, you may notice additional files and folders appearing as you work.

Some of these are generated automatically by KiCad.

Let's briefly look at a few.

### A. Project backup folder

KiCad can create a backup directory associated with your project.

This directory stores backup copies of project files according to the configured backup settings.

These backups can be useful if you accidentally make changes that you later want to recover.

You can configure backup behaviour through:

**Preferences → Preferences → Common → Project Backup**

[Image placement: KiCad project backup preferences.]

Remember that backups are not a replacement for maintaining your own copies of important projects.

### B. Project-local settings — `.kicad_prl`

You may also encounter a file with the `.kicad_prl` extension.

This file stores project-local settings, such as certain preferences associated with your working environment.

Unlike the main project file, these settings are generally specific to the local user's workspace.

You normally don't need to include this file when sharing a project with someone else.

### C. Other generated files

As your project grows, KiCad may generate additional files and folders.

For example, it may create footprint information caches and other supporting files.

Some of these are temporary or automatically regenerated, while others may contain important project information.

**A useful rule:** Don't randomly delete files just because you don't recognize their extensions. Understand their purpose before modifying the project directory.

---

## 5. Opening the schematic and PCB editors from the project

Now let's return to the KiCad Project Manager.

You should see the project files listed on the left and the available tools on the right.

Try opening the Schematic Editor.

[Image placement: Project Manager highlighting the Schematic Editor launcher.]

An empty schematic workspace should appear.

Close it and return to the Project Manager.

Now open the PCB Editor.

[Image placement: Project Manager highlighting the PCB Editor launcher.]

You'll see an empty PCB workspace.

Notice that both editors open the corresponding files belonging to the project we just created.

This is one reason why it's generally recommended to launch the editors through the Project Manager rather than opening them independently.

When you launch an editor from the active project, KiCad can use the project context and provide features such as schematic-to-PCB synchronization.

Standalone editor operation is possible, but some project-related features may not be available.

---

## 6. Organizing your projects

As you begin working on more designs, keeping your files organized becomes increasingly important.

Imagine having several projects:

- A temperature-indicating coaster.
- A drone flight controller.
- A power supply.
- A sensor interface board.

You wouldn't want all their files mixed together in one directory.

A good approach is to maintain a separate folder for each KiCad project.

For example:

```text
Electronics_Projects/
│
├── Pizza_Temperature_Coaster/
│   ├── Pizza_Temperature_Coaster.kicad_pro
│   ├── Pizza_Temperature_Coaster.kicad_sch
│   └── Pizza_Temperature_Coaster.kicad_pcb
│
├── Drone_Controller/
│   ├── Drone_Controller.kicad_pro
│   ├── Drone_Controller.kicad_sch
│   └── Drone_Controller.kicad_pcb
│
└── Power_Supply/
    ├── Power_Supply.kicad_pro
    ├── Power_Supply.kicad_sch
    └── Power_Supply.kicad_pcb
```

This is only an illustrative structure. KiCad may create additional files and folders as the projects develop.

Keeping each design in its own directory makes it easier to back up, archive, share and manage your projects.

If you eventually want to share a complete design, KiCad also provides an option to create a project archive containing the relevant project files.

---

## 7. A small exercise

Before moving on, let's make sure everything is working.

Try the following:

1. Create a new project named `Pizza_Temperature_Coaster`.
2. Locate the project directory using your file explorer.
3. Identify the `.kicad_pro`, `.kicad_sch` and `.kicad_pcb` files.
4. Open the Schematic Editor from the Project Manager.
5. Return to the Project Manager and open the PCB Editor.
6. Close both editors and reopen the project.

That's all for now!

We haven't designed a single component yet, but we've established the foundation on which the rest of our work will be built.

---

## 8. What's next?

We now understand how KiCad organizes projects and how the schematic and PCB layout fit together.

It's finally time to start thinking about the electronics themselves.

Before opening the Schematic Editor, however, we need to understand what we're actually trying to build.

In the next article, we'll break down the Pizza Temperature Coaster into its functional blocks, identify the electrical requirements and explore the components and principles behind its operation.

We'll go from a simple idea to an actual circuit design plan.

**See you in the next one!**
