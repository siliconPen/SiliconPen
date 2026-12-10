---
title: "Customizing VS Code for Embedded Development."
subtitle: "Turn VS Code into a powerful development environment with IntelliSense, essential extensions, debugging, Git integration and productivity features."
description: "Learn how to customize Visual Studio Code for embedded development with useful extensions, C/C++ and Python IntelliSense, editor settings, debugging, Git integration, workspaces and productivity tips."
date: "2026-12-11"
cover: "/images/guide-to-esp32/cover.png"
series: "guide-to-esp32"
order: 7
tags:
  - "Visual Studio Code"
  - "VS Code"
  - "Embedded Development"
  - "ESP32"
  - "PlatformIO"
  - "C++"
  - "Python"
  - "IntelliSense"
  - "VS Code Extensions"
  - "Git"
  - "GitHub"
  - "Debugging"
  - "Developer Tools"
  - "Programming Tools"
  - "Code Editor"
draft: false
---

# Introduction


![screenshot-2026-12-10-213111.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-213111.png)

**Visual Studio Code** is more than just a code editor. Its flexibility, extension ecosystem and built-in development tools make it a powerful environment for working with different programming languages and development platforms.

When working with embedded systems, especially with platforms like ESP32 and frameworks such as PlatformIO, having a properly configured development environment can make a significant difference.

Features like **IntelliSense**, **code navigation**, **syntax highlighting**, **integrated terminals** and **useful extensions** can make writing and managing code considerably easier.

### In this guide, 
we'll explore some of the useful features of VS Code, understand how to customize its interface, install extensions for different programming languages, and configure it to create a more comfortable and productive development environment.

We'll primarily focus on features that are useful for embedded development, but most of these tips apply to general programming as well.

<hr class="section-divider"/>

# 1. Understanding the VS Code Interface

Before exploring extensions and customization, let's get familiar with the VS Code interface.

When you open VS Code, you'll find several sections that serve different purposes. Understanding them will make navigating larger projects much easier.

## 1.1 The Activity Bar and Sidebar

The Activity Bar is the vertical strip of icons, usually located on the left side of the VS Code window. Each icon provides access to a different view, which appears in the Sidebar next to it.

![screenshot-2026-12-10-213303.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-213303.png)

Some of the most commonly used views are:

- **Explorer:** Displays your project folders and files. This is where you'll spend a lot of time navigating your source code.
- **Search:** Allows you to search for specific words, functions or variables across your entire project.
- **Source Control:** Provides Git integration, allowing you to track changes, commit modifications and manage your repositories.
- **Run and Debug:** Provides access to debugging configurations and tools.
- **Extensions:** Allows you to browse, install, update and manage VS Code extensions.


![pasted-1796921108985.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921108985.png)

![pasted-1796921123213.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921123213.png)

![pasted-1796921145933.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921145933.png)

![pasted-1796921167494.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921167494.png)

![pasted-1796921187959.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921187959.png)


The Sidebar is particularly useful when working with embedded projects. For example, you can keep the Explorer open while switching between your `src`, `include` and `lib` directories in a PlatformIO project.

You can also hide or show the Sidebar using `Ctrl + B`, giving you more room for your code whenever needed.

## 1.2 The Editor Area

The Editor is the main area where you write and modify your code.

![screenshot-2026-12-10-213422.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-213422.png)

VS Code allows you to open multiple files simultaneously using tabs. You can also split the editor into multiple groups to view files side by side.

This is particularly useful when working with embedded systems, where you might need to refer to a header file while modifying its corresponding implementation file.

For example, you could keep `main.cpp` open alongside a custom header file such as `sensors.h`.


![screenshot-2026-12-10-213553.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-213553.png)

To split the editor, right-click a file tab and select **Split Right**, or use the editor's split controls.

## 1.3 The Integrated Panel

![screenshot-2026-12-10-213651.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-213651.png)

The Panel is generally located at the bottom of the VS Code window. It provides access to several useful tools:

- **Problems:** Displays errors and warnings reported by language tools and other extensions.
- **Output:** Displays logs and messages generated by extensions and development tools.
- **Debug Console:** Displays debugging information.
- **Terminal:** Provides an integrated command-line interface.

The integrated terminal is especially useful when working with PlatformIO. You can execute commands, manage project dependencies and run other development tools without opening a separate terminal window.

You can open new terminal using:

![screenshot-2026-12-10-213803.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-213803.png)


## 1.4 The Status Bar

The Status Bar is located at the bottom of the VS Code window. It displays contextual information about the currently active file and workspace.

Depending on the installed extensions and the type of file you're editing, it can display information such as:

- Current programming language.
- File encoding.
- Line ending format.
- Current cursor position.
- Git branch and repository status.
- Extension-specific information.


![screenshot-2026-12-10-213915.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-213915.png)


For example, when editing a C++ file, you can use the language mode indicator to check whether VS Code recognizes the file as C++.


<hr class="section-divider"/>

# 2. Customizing the Editor

One of the best things about VS Code is how much you can customize its appearance and behaviour. You don't have to stick with the default layout or settings. You can adjust everything from the font size and colour theme to how the editor handles files and displays code.

Let's look at some of the useful customization options.

## 2.1 Changing the Editor Font Size

If the default text size feels too small or too large, you can easily change it.

There are two ways to do this:

- **Using Zoom:** Press `Ctrl + +` to increase the overall interface size and `Ctrl + -` to decrease it. This changes more than just the code text.

![screenshot-2026-12-10-214825.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-214825.png)

![screenshot-2026-12-10-214843.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-214843.png)

- **Using Settings:** Open Settings using `Ctrl + ,`, search for `Editor: Font Size`, and enter your preferred font size.

![screenshot-2026-12-10-214917.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-214917.png)


You can also use the mouse wheel while holding `Ctrl` to zoom in and out if that option is enabled in your settings.

## 2.2 Changing the Font Family

VS Code allows you to use different fonts for your code editor.

To change the font, open Settings, search for `Editor: Font Family`, and enter the name of your preferred installed font.

![screenshot-2026-12-10-215111.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-215111.png)

Some popular programming fonts include:

- **Consolas:** A clean monospace font commonly available on Windows.
- **Cascadia Code:** Microsoft's programming font, with support for programming ligatures.
- **JetBrains Mono:** Designed specifically for reading and writing code.
- **Fira Code:** Popular for its programming ligatures.

You can also enable font ligatures using the `Editor: Font Ligatures` setting. These change certain combinations of characters into visual symbols, making operators easier to distinguish at a glance.

Remember that font ligatures are purely visual. They don't change how your code is interpreted or executed.

## 2.3 Changing the Color Theme

The color theme controls the appearance of the editor, including the background, text colours, keywords, strings and other syntax elements.

![screenshot-2026-12-10-215216.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-215216.png)

To change it:

1. Open the Command Palette using `Ctrl + Shift + P`.
2. Search for `Preferences: Color Theme`.
3. Browse the available themes and select one.

You can also install additional themes through the Extensions Marketplace.

![screenshot-2026-12-10-215319.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-215319.png)

Some popular choices include:

- One Dark Pro
- Dracula Official
- GitHub Theme
- Night Owl
- Tokyo Night

Choose a theme that makes your code comfortable to read, especially during longer development sessions.

## 2.4 Changing File Icon Themes

While color themes change the appearance of your editor, file icon themes change the icons displayed beside files and folders in the Explorer.

For example, different file types can have recognizable icons for C++, Python, JSON, Markdown and other formats.

To change the icon theme:

1. Open the Command Palette.
2. Search for `Preferences: File Icon Theme`.
3. Select one of the available options.

You can also install additional icon themes from the Extensions Marketplace.

## 2.5 Word Wrap and Minimap

Two editor features that can make a noticeable difference when working with code are Word Wrap and Minimap.

### **Word Wrap**

When a line of code exceeds the visible width of the editor, it normally extends beyond the screen, requiring you to scroll horizontally.

Word Wrap automatically moves the remaining text to the next visual line.

You can toggle it using `Alt + Z`.

### **Minimap**

The Minimap is a small overview of your entire file displayed on the right side of the editor. It provides a visual representation of the code and lets you quickly navigate through larger files.

![screenshot-2026-12-10-215507.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-215507.png)

If you find it distracting or don't use it, you can disable it through Settings by searching for `Editor: Minimap Enabled`.

## 2.6 Configuring Auto Save

VS Code normally requires you to save files manually using `Ctrl + S`.

However, you can enable Auto Save so that changes are saved automatically.

To enable it:

1. Open the File menu.
2. Select **Auto Save**.

Alternatively, search for `Files: Auto Save` in Settings and configure the save behaviour.

![screenshot-2026-12-10-215603.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-215603.png)

You can choose between different save conditions, such as saving after a delay, when switching focus to another application, or when changing editor tabs.

Auto Save can be particularly convenient when switching between multiple source files during development.

## 2.7 Understanding the Settings File

Most VS Code customization options can be managed through the Settings interface. However, if you want more control, you can edit the configuration directly through `settings.json`.

Open the Command Palette and search for:

`Preferences: Open User Settings (JSON)`

![screenshot-2026-12-10-215727.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-215727.png)

This opens the configuration file where you can specify your preferred settings.

For example:

```json
{
    "editor.fontSize": 16,
    "editor.wordWrap": "on",
    "editor.minimap.enabled": false,
    "files.autoSave": "afterDelay",
    "files.autoSaveDelay": 1000
}
```

![pasted-1796920103209.png](/images/customizing-vs-code-for-embedded-development/pasted-1796920103209.png)

These settings are simply examples. You can modify the values according to your preferences.

One important distinction is that VS Code supports both **User Settings** and **Workspace Settings**.

- **User Settings:** Apply to your VS Code environment across projects.
- **Workspace Settings:** Apply only to the currently opened project or workspace.

This is useful when different projects require different configurations. For example, you might prefer one set of editor settings for embedded C++ development and another for Python projects.

## 2.8 A Practical Example: My VS Code Settings

By now, we've explored several ways to customize the VS Code editor. Here's an example of an actual configuration I use in my development environment.

Instead of changing every setting through the graphical interface, VS Code allows you to edit the `settings.json` file directly.

```json
{
    "[html]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    },
    "[json]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    },
    "editor.fontSize": 24,
    "editor.stickyScroll.enabled": false,
    "files.autoSave": "afterDelay",
    "files.autoSaveDelay": 2000,
    "git.autofetch": true,
    "git.enableSmartCommit": true,
    "git.confirmSync": false
}
```

A few things worth noticing:

- **Language-specific settings:** The `[html]` and `[json]` sections configure Prettier as the default formatter for those languages.
- **Editor font size:** I've set the font size to 24, although this is entirely a personal preference.
- **Auto Save:** Files are automatically saved after a two-second delay.
- **Git integration:** Automatic fetching keeps remote repository information updated, while Smart Commit and Sync settings reduce some of the confirmation steps during everyday Git operations.

This is only a small portion of what can be configured through `settings.json`. You can explore additional settings through the graphical Settings interface or by searching the VS Code documentation.

You can also use this configuration as a starting point and modify it according to your own workflow.

**Remember:** These are User Settings, so they apply across projects. Workspace Settings can be used when you want different configurations for individual projects.

<hr class="section-divider"/>

# 3. Working Efficiently in VS Code

Once you've customized the editor, the next step is learning how to use it efficiently. VS Code provides several built-in features and keyboard shortcuts that can save time, especially when working with larger projects.

Let's explore some of them.

## 3.1 Working with Multiple Files

When developing embedded systems, you'll often find yourself switching between multiple files. For example, you might have a main program, separate sensor drivers, header files and configuration files.

Instead of constantly switching between tabs, you can split the editor and view multiple files simultaneously.

To do this, open the files you want to work with, right-click one of the editor tabs and select **Split Right** or **Split Down**.

You can also drag a file tab into another editor group.

This is particularly useful when referring to a header file while modifying its corresponding implementation, or when comparing two different source files.

## 3.2 Sticky Scroll

When working with longer files containing multiple functions, classes or nested blocks, it can become difficult to remember which section of code you're currently viewing.

Sticky Scroll helps solve this problem.

It keeps the relevant enclosing code structure, such as function or class declarations, visible at the top of the editor as you scroll through the file.

This makes it easier to understand where a particular piece of code belongs without constantly scrolling back to the beginning of a function or class.

You can enable or disable it through Settings by searching for `Editor: Sticky Scroll Enabled`.

## 3.3 Moving and Duplicating Lines

You don't always need to copy, cut and paste code just to move it around.

VS Code provides shortcuts that make rearranging code much easier.

- `Alt + Up`: Move the current line or selected lines upwards.
- `Alt + Down`: Move the current line or selected lines downwards.
- `Shift + Alt + Down`: Duplicate the current line or selected lines downwards.
- `Shift + Alt + Up`: Duplicate the current line or selected lines upwards.

These shortcuts are especially useful when rearranging statements, moving function calls or duplicating similar blocks of code.

## 3.4 Multiple Cursors and Selections

Sometimes you may need to make the same modification in several places within a file.

Instead of editing each occurrence individually, you can use multiple cursors to make changes simultaneously.

![pasted-1796920841287.png](/images/customizing-vs-code-for-embedded-development/pasted-1796920841287.png)

Some useful shortcuts are:

- `Alt + Click`: Place an additional cursor wherever you click.
- `Ctrl + D`: Select the next occurrence of the currently selected text.
- `Ctrl + Shift + L`: Select all occurrences of the currently selected text.

For example, if you have several occurrences of a variable name that you want to modify, you can select them together and edit them simultaneously.

You can also use column selection to create cursors across multiple lines.

## 3.5 Quick Open

The Explorer is useful for browsing project directories, but navigating through several folders just to open a particular file can become tedious.

Quick Open provides a much faster alternative.

Press `Ctrl + P` and start typing the name of the file you want to open.

![pasted-1796920872222.png](/images/customizing-vs-code-for-embedded-development/pasted-1796920872222.png)

VS Code will display matching files from your current workspace, allowing you to open them without manually navigating through the directory structure.

You can also search for files using partial names.

This becomes particularly useful when working with larger projects containing several source files and nested directories.

## 3.6 The Command Palette

The Command Palette is one of the most useful features in VS Code.

Press `Ctrl + Shift + P` to open it.

![pasted-1796920897971.png](/images/customizing-vs-code-for-embedded-development/pasted-1796920897971.png)

It allows you to search for and execute commands without having to navigate through menus or remember where a particular setting is located.

For example, you can use it to:

- Change the color theme.
- Open `settings.json`.
- Format a document.
- Toggle the Sidebar.
- Change the editor layout.
- Open a new terminal.
- Access extension commands.

If you aren't sure where a particular feature is located, the Command Palette is often the easiest place to look.

## 3.7 Go to Definition and Peek Definition

When working with larger C++ projects, you'll frequently encounter functions and variables defined in other files.

Instead of manually searching for their definitions, VS Code provides code navigation features.

**Go to Definition**

Place your cursor over a function, variable or class name and press `F12`.

If the language extension can resolve the symbol, VS Code will take you directly to its definition.

**Peek Definition**

If you don't want to leave your current file, press `Alt + F12`.

![pasted-1796920987848.png](/images/customizing-vs-code-for-embedded-development/pasted-1796920987848.png)

This opens the definition in a small embedded window, allowing you to inspect the code while keeping your current position.

These features are particularly useful when working with external libraries, sensor drivers and other components in an embedded project.

## 3.8 Find All References and Rename Symbol

Two more useful features for navigating and modifying larger codebases are Find All References and Rename Symbol.

**Find All References**

Place your cursor over a symbol and press `Shift + F12`.

![pasted-1796921053380.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921053380.png)

VS Code will display the locations where that symbol is referenced, provided the language extension can resolve it.

This is useful when trying to understand how a particular function or variable is used throughout a project.

**Rename Symbol**

Place your cursor over a variable, function or other supported symbol and press `F2`.

You can enter a new name, and the language extension will update its references across the relevant project files.

This is generally safer than manually using Find and Replace because it works with the language's understanding of symbols rather than simply matching text.

## 3.9 Quick Fix and Code Actions

While writing code, you may encounter warnings, errors or suggestions from language extensions.

VS Code provides a feature called Quick Fix that allows you to view available actions for the current problem or selected code.

Place your cursor on the highlighted code and press `Ctrl + .`.

Depending on the language and installed extensions, you may see options to:

- Fix certain code issues.
- Add missing imports or include statements.
- Apply suggested modifications.
- Refactor selected code.
- Perform other context-specific actions.

The available options depend on the language extension, so the suggestions you receive in C++ may differ from those in Python.

## 3.10 Code Folding

When working with longer source files, you might not always need to see every function or block of code.

![pasted-1796921755005.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921755005.png)

![pasted-1796921776651.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921776651.png)

Code Folding allows you to collapse sections of code and expand them whenever needed.

You can use the small arrows beside line numbers in the editor to collapse or expand functions, classes and other supported code blocks.

This is useful when navigating large files because you can temporarily hide implementation details and focus on the sections you're currently working on.


![pasted-1796921936541.png](/images/customizing-vs-code-for-embedded-development/pasted-1796921936541.png)

Perfect for people like me, who want all stuff to look organised!


<hr class="section-divider"/>

# 4. Extensions: Expanding VS Code's Capabilities

One of the biggest advantages of VS Code is its extension ecosystem.

Extensions allow you to add new functionality to the editor without having to install an entirely different development environment. Whether you want to work with C++, Python, web development or embedded systems, you can extend VS Code to support your requirements.

## 4.1 Installing Extensions

VS Code has a built-in Extensions Marketplace where you can browse and install extensions.

![pasted-1796922025756.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922025756.png)

To open it:

1. Click the Extensions icon in the Activity Bar, or press `Ctrl + Shift + X`.
2. Search for the extension you want.
3. Select the extension from the search results.
4. Click **Install**.

Once installed, some extensions work immediately, while others may require additional configuration or a reload of VS Code.

You can also manage installed extensions from the same view. This includes updating, disabling and uninstalling extensions.

## 4.2 Understanding Extension Types

Not all extensions serve the same purpose. Some provide programming language support, while others introduce entirely new tools or modify the editor's appearance.

A few common categories include:

- **Language support:** Adds syntax highlighting, autocomplete, code navigation and other language-specific features.
- **Development tools:** Provides debugging, build integration and project management features.
- **Formatters and linters:** Helps maintain consistent code formatting and identify potential issues.
- **Themes and appearance:** Changes the editor's colours, icons and visual appearance.
- **Productivity tools:** Adds features that make everyday development tasks easier.

Understanding these categories makes it easier to choose extensions without installing unnecessary tools.

## 4.3 Managing Extensions

You don't necessarily need every installed extension to remain active all the time.

VS Code allows you to enable, disable or uninstall extensions depending on your requirements.

For example, if you primarily work on an ESP32 project, you may not need certain web development extensions running in that workspace.

You can also configure extensions to be enabled or disabled for specific workspaces, depending on the extension's support.

It's worth keeping your extension list reasonably organised. Installing multiple extensions that provide overlapping functionality can sometimes cause conflicts or unnecessary complexity.

In the following sections, we'll look at some extensions that are particularly useful for C++, Python and embedded development.

<hr class="section-divider"/>

# 5. C/C++ Development in VS Code
C and C++ are among the most commonly used programming languages in embedded systems development. Whether you're writing firmware for an ESP32, developing drivers for sensors, or working with microcontrollers, having proper C/C++ support in your editor can make development much easier.

VS Code doesn't provide all C/C++ development capabilities out of the box. However, its extension ecosystem allows us to add features such as IntelliSense, code navigation, debugging and project management.

Let's look at some of the extensions and features that make this possible.
## 5.1 The Microsoft C/C++ Extension

<em>Extension ID: ms-vscode.cpptools</em>

![pasted-1796922169021.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922169021.png)

The Microsoft C/C++ extension is one of the most useful extensions for working with C and C++ in VS Code.

It adds several language-specific features, including:
- Syntax highlighting.
- IntelliSense and code completion.
- Function parameter information.
- Hover information and documentation.
- Code navigation.
- Error checking and diagnostics.
- Debugging integration.
One of its most useful features is IntelliSense, which helps you write code by providing suggestions and information as you type.

For example, when accessing members of a structure or class using the `.` or `->` operator, IntelliSense can suggest the available members. Similarly, when calling a function, it can display its expected parameters.

The extension also supports navigation features such as Go to Definition and Find All References, which are particularly useful when working with larger projects.

**An important distinction:** The C/C++ extension does not include a C or C++ compiler. It provides editor intelligence and debugging integration, but the actual compiler and debugger must be supplied separately by your development environment.

For a PlatformIO project, PlatformIO manages the build toolchain and project configuration.

## 5.2 Understanding the C/C++ Extension Pack
<em>Extension ID: ms-vscode.cpptools-extension-pack</em>

![pasted-1796922342162.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922342162.png)

If you search for C/C++ extensions in the Marketplace, you'll also come across the Microsoft C/C++ Extension Pack.

Instead of installing every related extension individually, the Extension Pack provides a convenient way to install a collection of tools commonly used for C++ development.

It includes:
- C/C++: The primary language support extension.
- C/C++ Themes: Additional syntax colorization themes.
- C/C++ DevTools: Additional development tooling, including integration with GitHub Copilot agent workflows.
- CMake Tools: Tools for configuring and building CMake-based projects.

You don't necessarily need every component for embedded development. For example, CMake Tools is useful when working with CMake-based projects, but it isn't required for a typical PlatformIO project.

If you're just starting with C++ in VS Code, installing the Extension Pack is a convenient option. You can always explore its individual components later.

## 5.3 Understanding IntelliSense
IntelliSense is one of the most useful features you'll encounter when working with C or C++.

It refers to a collection of code assistance features that help you write, understand and navigate your code. Instead of manually remembering every function, variable or class member, IntelliSense can provide relevant suggestions based on the code you're writing.

Some of its most useful capabilities include:
- Code Completion: Suggests functions, variables, classes and other symbols as you type.
- Parameter Information: Displays the expected parameters when calling a function.
- Quick Information: Shows information about a symbol when you hover over it.
- Member Lists: Suggests available members of a class, structure or object.
- Code Navigation: Helps you move between declarations, definitions and references.
- Diagnostics: Highlights certain errors and issues while writing code.

For example, consider the following code:
```cpp
#include <Arduino.h>

void setup() {
    Serial.begin(115200);

    Serial.println("Hello!");
}

void loop() {

}
```

When you type Serial. inside the editor, IntelliSense can display available methods such as `begin()`, `print()`, `println()` and others.

Similarly, when you start typing a function name, it can suggest matching functions and display their parameter information.

<em>Snippit Suggestion:</em>
![screenshot-2026-12-10-223734.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-223734.png)

<em>Code Completion Suggestion:</em>
![screenshot-2026-12-10-223743.png](/images/customizing-vs-code-for-embedded-development/screenshot-2026-12-10-223743.png)

This makes it easier to work with unfamiliar libraries and APIs without constantly switching between the editor and documentation.


## 5.4 IntelliSense Configuration and PlatformIO
Although the Microsoft C/C++ extension provides IntelliSense, it needs to understand your project's build environment to provide accurate suggestions.

For example, when working with an ESP32 project, your code may depend on:
- ESP32-specific header files.
- Arduino or ESP-IDF framework headers.
- External libraries.
- Board-specific compiler definitions.
- Include directories and compiler flags.

A generic C++ configuration may not know where all these files are located.

This is where PlatformIO becomes important.

![pasted-1796922626743.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922626743.png)

When you use PlatformIO IDE, it manages the project's build environment, dependencies and C/C++ project configuration. Its integration also maintains the autocomplete index as project configuration and installed libraries change.

**A useful tip:** If you're working with a PlatformIO project and IntelliSense isn't recognizing a library or header file, don't immediately start adding random include paths to c_cpp_properties.json.

First, check that PlatformIO has initialized the project correctly, that the required library is installed and that the project configuration is valid. Then investigate the IntelliSense configuration if the problem persists.

You can also explore PlatformIO's Project Tasks and its autocomplete configuration options.

![pasted-1796922680647.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922680647.png)

Official documentation: PlatformIO IDE for VS Code and Microsoft's IntelliSense Configuration Guide.

## 5.5 CMake Tools
<em>Extension ID: ms-vscode.cmake-tools</em>

![pasted-1796922726222.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922726222.png)


CMake is a build-system generator commonly used in C and C++ projects. The CMake Tools extension integrates CMake workflows directly into VS Code.

It provides features such as:
- Configuring CMake projects.
- Selecting build configurations.
- Building projects.
- Running and debugging configured targets.
- Managing CMake presets.

While CMake Tools isn't necessary for a typical PlatformIO project, it becomes useful when working with standalone C/C++ applications or projects that use CMake as their build system.

If you're interested in exploring C++ beyond microcontroller development, it's worth having a look at.

<hr class="section-divider"/>

# 6. Python Development in VS Code

Although our primary focus is embedded development, Python is another useful language to have set up in VS Code. It can be used for writing small utility scripts, processing sensor data, automating repetitive tasks, and even communicating with microcontrollers over serial interfaces.

VS Code provides Python support through a set of extensions.

## 6.1 Installing Python Extensions

The following extensions are useful for Python development:

- **Python:** The main extension from Microsoft. It provides Python language support, running and debugging tools, and integration with Python environments.

![pasted-1796922795905.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922795905.png)

- **Pylance:** Provides IntelliSense for Python, including code completion, type information, error detection, and code navigation.

![pasted-1796922815593.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922815593.png)

- **Python Debugger:** Adds debugging support, allowing you to set breakpoints, inspect variables, and step through your code.

![pasted-1796922836313.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922836313.png)

- **Python Environments:** Helps discover and manage Python interpreters and virtual environments.

![pasted-1796922852795.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922852795.png)

Together, these extensions provide a fairly complete Python development experience inside VS Code.

## 6.2 Selecting a Python Interpreter

Before running Python code, VS Code needs to know which Python interpreter to use.

Open the Command Palette using `Ctrl + Shift + P` and search for:

`Python: Select Interpreter`

VS Code will display the available Python installations and virtual environments. Select the one you want to use.

![pasted-1796922924935.png](/images/customizing-vs-code-for-embedded-development/pasted-1796922924935.png)

The selected interpreter is important because it determines which Python version and installed packages are available to your project.

### 6.3 Running Python Code

Once Python is configured, create a file with the `.py` extension.

For example, create a file named `hello.py`:

```python
print("Hello from VS Code!")
```

![pasted-1796923024807.png](/images/customizing-vs-code-for-embedded-development/pasted-1796923024807.png)

![pasted-1796923090542.png](/images/customizing-vs-code-for-embedded-development/pasted-1796923090542.png)

You can run the file using the **Run Python File** button in the editor or by opening the integrated terminal and executing:

```bash
python hello.py
```

The output will appear in the terminal.

## 6.4 Understanding Virtual Environments

When working on multiple Python projects, you may encounter situations where different projects require different versions of the same package.

A virtual environment helps solve this problem by keeping project dependencies separate.

You can create one from the integrated terminal:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\activate
```

And on Linux or macOS:

```bash
source .venv/bin/activate
```

Once activated, packages installed using `pip` will belong to that environment rather than being installed globally.

For example:

```bash
pip install pyserial
```

This is particularly useful when writing Python scripts to communicate with embedded boards through serial interfaces.

## 6.5 Python Debugging

The Python Debugger extension allows you to inspect your program while it is running.

You can place a breakpoint by clicking beside a line number, then start debugging using `F5`.

While debugging, you can:

- Pause execution at breakpoints.
- Inspect variable values.
- Step over or into functions.
- Follow the call stack.
- Identify where unexpected behaviour occurs.

This is useful when a script becomes more complex than a few lines and simply printing variables is no longer enough.

With these extensions and tools configured, VS Code can serve as a common environment for both embedded C/C++ development and the Python scripts that support it.

<hr class="section-divider"/>

# 7. Other Useful Extensions

Apart from language-specific extensions, VS Code has several tools that can improve the overall development experience. Some are useful for web development, while others help maintain code formatting or support different project types.

## 7.1 Prettier – Code Formatter

![pasted-1796923164497.png](/images/customizing-vs-code-for-embedded-development/pasted-1796923164497.png)

Prettier is a code formatter that automatically organizes code according to consistent formatting rules.

It supports languages and formats such as JavaScript, TypeScript, HTML, CSS, JSON and Markdown.

Instead of manually adjusting indentation, spacing and line breaks, you can format an entire document using:

`Shift + Alt + F`

You can also enable format-on-save through VS Code settings:

```json
{
    "editor.formatOnSave": true
}
```

Keep in mind that Prettier does not format every programming language. For C/C++, you would typically use a formatter such as `clang-format`, while Python commonly uses tools such as `Black` or `autopep8`.

## 7.2 Live Server

![pasted-1796923192100.png](/images/customizing-vs-code-for-embedded-development/pasted-1796923192100.png)

Live Server is particularly useful when working with web technologies.

It launches a local development server and automatically refreshes the browser when you make changes to supported files.

For example, when developing an HTML page, you can right-click the file and select **Open with Live Server**.

This saves you from repeatedly opening the file manually in a browser every time you make a change.

It is not required for embedded development, but it is convenient when working on web-based interfaces, documentation or dashboards.

## 7.3 CMake Tools

CMake Tools provides integration for projects that use the CMake build system.

It helps you configure projects, select build targets, build and debug applications, and work with CMake configurations directly from VS Code.

CMake is commonly used in larger C/C++ projects, including projects that are not tied to a particular embedded development framework.

However, if you are working with a typical PlatformIO project, you generally do not need CMake Tools. PlatformIO already manages its own project configuration and build process.

## 7.4 Choosing Extensions Carefully

It can be tempting to install every extension that looks useful, but having too many extensions can make the development environment unnecessarily complicated.

A better approach is to install extensions based on the languages, frameworks and tools you actually use.

For example, a typical embedded development setup might include:

- C/C++ for language support and IntelliSense.
- PlatformIO IDE for embedded project management.
- Python and Pylance for supporting scripts.
- A formatter appropriate for the language being used.

Other extensions can be installed whenever a project requires them.

The goal is not to install as many extensions as possible, but to build an environment that supports your workflow without getting in the way.

<hr class="section-divider"/>

# 8. Integrated Terminal and Source Control

As projects become larger, you will frequently need to execute commands, compile programs, install dependencies, manage files and keep track of code changes.

VS Code provides an integrated terminal and built-in Git support to make these tasks easier.

## 8.1 Using the Integrated Terminal

The integrated terminal allows you to execute commands directly inside VS Code without opening a separate command-line application.

You can open it using:

Go to **Terminal → New Terminal** from the menu.

The terminal usually opens in the root directory of your current project. This means you can directly execute commands related to that project.

For example, in a PlatformIO project, you can use:

```bash
pio run
```

To build the project, or:

```bash
pio run --target upload
```

To upload the compiled program to the connected board.

You can also use the terminal for everyday tasks such as installing Python packages, running scripts, navigating directories and managing Git repositories.

## 8.2 Managing Multiple Terminals

You do not have to restrict yourself to a single terminal.

VS Code allows you to create multiple terminal instances and switch between them. You can also split the terminal panel to work with multiple terminals simultaneously.

For example, you could:

- Run a Python serial-monitoring script in one terminal.
- Execute build commands in another.
- Run Git commands in a third.

![pasted-1796923336423.png](/images/customizing-vs-code-for-embedded-development/pasted-1796923336423.png)

This is particularly useful when working with embedded systems, where you may need to build firmware, monitor serial output and run supporting scripts at the same time.

## 8.3 Introduction to Git

Git is a version control system used to track changes in source code.

When working on a project, you will often make changes, experiment with different implementations, fix bugs and sometimes introduce new ones.

Without version control, keeping track of these changes can become difficult.

Git allows you to save snapshots of your project, compare changes, return to earlier versions and maintain a history of your development.

To use Git inside VS Code, you first need to have Git installed on your system.

You can then initialize a repository by opening the integrated terminal in your project directory and executing:

```bash
git init
```

This creates a Git repository in the current directory.

## 8.4 Using Source Control in VS Code

VS Code provides a graphical interface for many common Git operations.

Open the **Source Control** panel from the Activity Bar or use:

`Ctrl + Shift + G`

If your project is a Git repository, VS Code will display files that have been modified, added or deleted.

Some of the most useful operations are:

- **Stage Changes:** Select the files or individual changes you want to include in your next commit.
- **Commit:** Save the staged changes as a snapshot in the repository's history.
- **View Changes:** Compare your current file with its previous version.
- **Discard Changes:** Revert uncommitted modifications when you no longer want them.

![pasted-1796923408229.png](/images/customizing-vs-code-for-embedded-development/pasted-1796923408229.png)

For example, suppose you have modified your ESP32 firmware to add a new sensor.

You can inspect the changes, stage the relevant files and commit them with a message such as:

`Add BMP280 sensor support`

This gives you a record of when and why the functionality was introduced.

## 8.5 Understanding the Git Workflow

A basic Git workflow looks like this:

<sp-flow title="GIT Workflow" badge="GIT" loop="Continue Development">
  <sp-step title="Modify Project Files" color="green" ></sp-step>
  <sp-step title="Review Changes" color="blue"></sp-step>
  <sp-step title="Stage Selected Files" color="green"></sp-step>
  <sp-step title="Commit Changes" color="amber"></sp-step>
</sp-flow>

You can perform these operations through the Source Control panel or directly through the integrated terminal.

Some useful Git commands include:

```bash
git status
git add .
git commit -m "Add sensor support"
git log
```

Here, `git status` shows the current state of your working directory, `git add` stages changes, `git commit` creates a snapshot, and `git log` displays the commit history.

## 8.6 Why This Matters for Embedded Projects

Version control becomes particularly valuable when developing embedded systems because changes in firmware can affect hardware behaviour.

Imagine having a working version of your ESP32 firmware, then modifying its sensor-reading logic, communication protocol and control algorithm.

If something stops working, Git allows you to inspect exactly what changed and compare it with an earlier working version.

It also makes experimentation less risky. You can try new implementations while retaining a history of previous working versions.

For larger projects, you can also connect your local Git repository to platforms such as GitHub, allowing you to maintain an online backup and collaborate with others.

Together, the integrated terminal and Git support make VS Code much more capable of handling the complete development workflow, from writing code to building, testing and maintaining a project.

<hr class="section-divider"/>

# 9. Debugging in VS Code

Writing code is only one part of software development. At some point, your program may behave differently than expected, produce incorrect results or stop working altogether.

While printing variable values can help identify simple problems, it becomes less practical as projects grow. This is where debugging tools become useful.

VS Code provides an integrated debugging interface that allows you to pause program execution, inspect variables and follow the execution flow.

## 9.1 Understanding the Debugging Interface

VS Code provides a dedicated **Run and Debug** panel, accessible through the Activity Bar or the shortcut:

`Ctrl + Shift + D`

The debugging interface includes several useful sections:

- **Variables:** Displays the values of variables currently in scope.
- **Watch:** Allows you to monitor specific expressions or variables.
- **Call Stack:** Shows the sequence of function calls that led to the current point in execution.
- **Breakpoints:** Lists the locations where program execution will pause.
- **Debug Console:** Allows you to inspect expressions and interact with the debugging session.

The exact features available depend on the debugger and language being used.

## 9.2 Breakpoints and Stepping Through Code

A breakpoint is a marker that tells the debugger to pause program execution when it reaches a particular line.

You can set one by clicking in the space beside a line number.

Once execution pauses, you can inspect variable values and control how the program proceeds.

Some useful debugging operations include:

- **Continue:** Resume execution until the next breakpoint.
- **Step Over:** Execute the current line without entering a function call.
- **Step Into:** Enter the function being called.
- **Step Out:** Finish executing the current function and return to its caller.
- **Restart:** Restart the debugging session.
- **Stop:** End the debugging session.

These operations make it possible to follow the execution of a program line by line instead of relying entirely on printed output.

## 9.3 Debugging Python Programs

Python debugging is relatively straightforward with the Python Debugger extension.

Open a Python file, set a breakpoint and press `F5` to start debugging.

When execution reaches the breakpoint, VS Code pauses the program and displays the current variable values.

You can then step through the program, inspect expressions and identify where unexpected behaviour occurs.

This is especially useful when working with scripts that process sensor readings, communicate over serial interfaces or perform data analysis.

## 9.4 Debugging C/C++ Programs

VS Code also supports C/C++ debugging through the Microsoft C/C++ extension.

However, the extension itself does not provide a debugger. You need a compatible debugger, such as GDB or LLDB, installed and configured for your development environment.

For a typical desktop C/C++ project, you can configure debugging through a `launch.json` file inside the `.vscode` directory.

The configuration specifies details such as the debugger to use, the executable to launch and the required debugging options.

For embedded projects, the process is different.

When working with a microcontroller such as the ESP32, debugging generally requires support from the target platform, a compatible debug probe or interface, and an appropriate debugging configuration.

PlatformIO provides debugging integration for supported boards and debugging hardware. However, not every board supports the same debugging capabilities, so the available options depend on the hardware and toolchain being used.

## 9.5 Debugging Is More Than Finding Errors

Debugging is not limited to fixing programs that crash.

It can also help you understand how your code behaves.

For example, when working with an ESP32, you might want to investigate:

- Whether a sensor-reading function is returning the expected values.
- Whether a variable is being updated correctly.
- Whether a particular condition is ever being reached.
- Whether a function is being called in the expected sequence.

Being able to inspect program execution makes it easier to understand unfamiliar code and diagnose problems systematically.

Once you become comfortable with breakpoints, variable inspection and stepping through code, debugging becomes a much more useful part of your everyday development workflow.

<hr class="section-divider"/>

# 10. Workspaces, Project Settings and Task Automation

As you work on more projects, you may find that each one requires a slightly different development environment.

For example, an ESP32 project might require PlatformIO, while a Python project might use a particular virtual environment and formatter. A web development project may need an entirely different set of extensions and settings.

VS Code provides workspaces and project-specific configurations to help manage these differences.

## 10.1 Understanding Workspaces

A workspace represents the environment in which you work on a project.

When you open a folder in VS Code, it generally becomes your workspace. VS Code remembers useful information associated with it, such as open files, editor layouts and workspace-specific settings.

You can also create a multi-root workspace, which allows you to open multiple project folders within the same VS Code window.

For example, you could have separate folders for:

- ESP32 firmware.
- Python scripts used for data logging.
- A web-based dashboard for displaying sensor data.

All three folders can be accessed from the same Explorer panel.

To save a workspace, open the Command Palette using `Ctrl + Shift + P` and search for:

`Workspaces: Save Workspace As`

VS Code saves the workspace configuration as a `.code-workspace` file, which you can open again whenever you want to restore that workspace.

![pasted-1796923768474.png](/images/customizing-vs-code-for-embedded-development/pasted-1796923768474.png)

## 10.2 User Settings vs Workspace Settings

VS Code provides two main levels of settings:

- **User Settings:** Apply globally to your VS Code installation, regardless of which project you open.
- **Workspace Settings:** Apply only to the currently opened workspace.

For example, you might prefer a font size of 16 across all projects, but want automatic formatting enabled only for a particular project.

You can configure these independently.

Workspace settings are generally stored inside the project's `.vscode` directory, usually in a file named `settings.json`.

For example:

```json
{
    "editor.formatOnSave": true,
    "editor.wordWrap": "on",
    "files.autoSave": "afterDelay"
}
```

This allows you to customize the behaviour of VS Code for a particular project without changing your global preferences.

## 10.3 Using Tasks to Automate Repetitive Commands

Another useful feature is VS Code Tasks.

Tasks allow you to define commands that can be executed directly from VS Code instead of repeatedly typing them into the terminal.

For example, imagine you frequently use a command to build a C++ project:

```bash
g++ main.cpp -o main
```

You can create a task for this command and execute it whenever required.

Tasks are configured using a `tasks.json` file, generally stored inside the workspace's `.vscode` directory.

A simple example looks like this:

```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "Build C++ Project",
            "type": "shell",
            "command": "g++",
            "args": [
                "main.cpp",
                "-o",
                "main"
            ],
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "problemMatcher": []
        }
    ]
}
```

Once configured, you can run the task using the Command Palette:

`Tasks: Run Build Task`

You can also use `Ctrl + Shift + B` to execute the default build task.

This example is intended for a simple desktop C++ project. Embedded projects may require more complex build commands and environment configuration.

## 10.4 Tasks in Embedded Development

Tasks can be useful when you have repetitive operations in your embedded development workflow.

For example, you might want to create tasks for:

- Building firmware.
- Uploading firmware to a connected board.
- Running a Python script for sensor-data processing.
- Executing a testing or verification script.

PlatformIO already provides its own project tasks and commands, so you generally do not need to recreate its build and upload operations manually.

However, VS Code Tasks can still be useful for combining PlatformIO commands with other project-specific operations.

## 10.5 Why Project-Specific Configuration Matters

The main advantage of workspaces and project settings is consistency.

You can configure an environment once and reuse it whenever you return to that project.

This becomes particularly helpful when working on multiple projects, switching between programming languages or collaborating with other developers.

Instead of constantly changing your editor settings and remembering which commands to execute, you can let VS Code handle much of that configuration for you.

<hr class="section-divider"/>

# 11. Using VS Code Profiles

As you work with different programming languages and development platforms, you may find that your preferred VS Code configuration changes depending on what you are working on.

For example, an embedded development setup may require C/C++, PlatformIO and debugging extensions, while a Python-focused setup may need Python, Pylance and other Python tools.

Instead of repeatedly enabling, disabling or reconfiguring extensions, VS Code allows you to create separate **Profiles**.

## 11.1 What Are VS Code Profiles?

A VS Code Profile is a collection of settings that defines how your editor is configured.

Depending on the profile, it can maintain separate:

- Extensions.
- User settings.
- Keyboard shortcuts.
- User snippets.
- UI customizations.

This allows you to maintain different development environments without having to manually reconfigure VS Code every time you switch between tasks.

## 11.2 Creating a New Profile

You can create a profile directly from VS Code.

1. Open the Manage menu using the gear icon in the lower-left corner.
2. Select **Profiles**.
3. Choose **Create Profile**.
4. Give your profile a name.
5. Choose whether to start with an empty profile or copy an existing configuration.

You can then install extensions and customize settings specifically for that profile.

## 11.3 Example: Creating Development Profiles

Suppose you regularly work with embedded systems and Python.

You could create two separate profiles:

**Embedded Development**
- C/C++.
- PlatformIO IDE.
- C/C++ IntelliSense and debugging tools.
- Embedded development-specific editor settings.

**Python Development**
- Python.
- Pylance.
- Python Debugger.
- Python Environments.
- Python-specific formatting and editor settings.

You can switch between these profiles whenever required.

## 11.4 Switching Between Profiles

To switch profiles, open the Manage menu and select **Profiles**.

Choose the profile you want to activate.

VS Code will load the corresponding extensions and configuration, giving you a different development environment without requiring a separate installation of the editor.

You can also export profiles and share them with other developers, making it easier to reproduce a similar development environment across different machines.

## 11.5 Profiles vs Workspaces

Although they may seem similar, profiles and workspaces solve different problems.

- **Workspaces** organize projects and store project-specific configuration.
- **Profiles** customize your overall VS Code environment, including extensions and editor preferences.

You can even use a particular profile while working with multiple workspaces.

Together, these features make VS Code flexible enough to support several development workflows without forcing everything into one configuration.

<hr class="section-divider"/>

## 12. Building a Practical Embedded Development Environment

We have explored several features of VS Code, from editor customization and extensions to debugging, Git and workspace management.

But how do these features come together in an actual embedded development workflow?

Let's put together a practical setup for someone working with an ESP32 and PlatformIO.

## 12.1 Essential Extensions

For a basic embedded development environment, the following extensions are a good starting point:

| Extension | Purpose |
|---|---|
| PlatformIO IDE | Embedded project management, building and uploading firmware |
| C/C++ | C/C++ language support and IntelliSense |
| Python | Python development and script execution |
| Pylance | Python IntelliSense and code analysis |
| Python Debugger | Debugging Python programs |

You can add other extensions depending on your requirements. For example, Prettier is useful for web-related files and Markdown, while CMake Tools is useful when working with CMake-based projects.

## 12.2 Recommended Editor Settings

Editor preferences are largely subjective, but a few settings can make everyday development more comfortable.

For example:

```json
{
    "editor.fontSize": 16,
    "editor.fontFamily": "Consolas",
    "editor.wordWrap": "on",
    "editor.minimap.enabled": false,
    "editor.stickyScroll.enabled": true,
    "editor.formatOnSave": true,
    "files.autoSave": "afterDelay",
    "files.autoSaveDelay": 1000
}
```

You can adjust these settings according to your preferences.

For example, you might prefer a different font, keep the minimap enabled or disable automatic formatting if you want to control formatting manually.

Remember that format-on-save requires a suitable formatter for the language being edited.

## 12.3 Organizing Your Projects

Keeping your projects organized makes it easier to maintain and revisit them.

A simple directory structure could look like this:

```text
Projects/
│
├── ESP32/
│   ├── Sensor_Node/
│   ├── Telemetry_System/
│   └── Quadruped_Robot/
│
├── Python/
│   ├── Data_Logger/
│   └── Sensor_Analysis/
│
└── Web/
    └── Dashboard/
```

Each project can have its own workspace settings, dependencies and Git repository.

For larger projects, you can also use a `.code-workspace` file to organize multiple related folders in one VS Code window.

## 12.4 A Few Habits Worth Developing

Apart from configuring the editor, a few habits can make a noticeable difference in your development workflow:

- **Use Git regularly:** Commit working versions of your code instead of waiting until a project is complete.
- **Understand your IntelliSense configuration:** If suggestions or header files are missing, investigate the project configuration rather than randomly changing include paths.
- **Use the integrated terminal:** Become comfortable executing build commands, running scripts and managing dependencies.
- **Learn debugging tools:** Breakpoints and variable inspection can save considerable time when troubleshooting.
- **Keep extensions relevant:** Install tools when you need them instead of collecting extensions that overlap in functionality.
- **Separate project and global settings:** Keep project-specific configurations with the project wherever appropriate.

## 12.5 Final Thoughts

VS Code is highly customizable, and there is no single configuration that works best for everyone.

The goal is to build an environment that supports your workflow. For embedded development, that means having reliable project management, useful code completion, convenient access to build tools, and the ability to inspect and troubleshoot your programs.

You do not need dozens of extensions or complicated configurations to get started. Begin with the tools you actually need, explore the built-in features and gradually adapt the editor as your projects become more complex.

Once configured properly, VS Code can serve as a common development environment for embedded firmware, Python utilities, web interfaces and many other parts of an engineering project.

### In future, I'll try to upload a video showcasing a walkthrough through these features but right I think this small guide will help you get started!
