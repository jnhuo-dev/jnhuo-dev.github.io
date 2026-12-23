---
title: Building the Development Environment for Revit Add-ins
summary: The unseen groundwork behind the features. I put the team's development environment in place piece by piece, from code structure and Git to login, multi-version builds and deployment.
type: Development environment · Shared foundation
role: Code restructuring, introducing Git and showing the team how to use it, login and logging system, multi-version builds, shared WPF styles, automated deployment and obfuscation, icon design
featuredLabel: Changing how the team works
featuredText: "Git, login, multi-version builds and automated deployment: the foundation that lets the team keep building and shipping features."
captions:
  cover.png: Concept diagram. The add-in's features are what you see, and the development environment holds them up (the icons here are illustrative, not the actual ones)
---

It is hard to see, but I consider this the most important work I have done. Rather than a single new feature, I built the foundation that lets us keep making, fixing and shipping features.

## Where it started

I joined a civil engineering company in January 2025. The team was building Revit add-ins with C# and AI, drawing on earlier Dynamo experience. There were working features, but the development environment was not in place yet.

- A lot of code was concentrated in single files.
- Folders were not divided by role.
- Git was not in use.

My time at my previous company was short, but I applied what I had learned there one piece at a time.

## What I changed

| Area | Work |
|---|---|
| Code structure | Applied the MVVM pattern, organized the folders |
| Collaboration | Introduced Git and showed the team how to use it |
| User management | Firebase login, login and usage logs |
| Version support | SDK-style projects supporting multiple versions such as Revit 2024 and 2025 |
| Design | Shared WPF styles, icon design |
| Deployment and security | Automated deployment with PowerShell scripts, introduced obfuscation |

## Code structure

### The MVVM pattern

This came first. MVVM separates the screen (View), the screen's state and behavior (ViewModel), and the data and logic (Model). I split code that had been mixed together in one file according to its role.

Below are the folders of the culvert feature. The screens are in `View` and their state and behavior in `ViewModels`, and the rest of the code is divided into `Core`, `Data`, `Domain`, `Pipeline` and `Services`.

![Folders of the culvert feature](mvvm-folders.png)

### Folder structure

I sorted files into folders by role, so it is clear where to find existing code and where new code belongs.

- **Before**: most files sat in one flat list directly under the project.
- **Now**: features live under `Commands`, split into modeling and utilities, with a separate folder for each feature. Shared code, resources and the ribbon menu each have their own folder too.

![Solution Explorer before the cleanup (left) and now (right)](folder-before-after.png)

## Collaboration

### Git

I taught the team how to use Git and introduced it. It keeps a record of who changed what and when, and if something breaks we can compare with an earlier state or go back to it.

## User management

### Login and logs

I came up with the idea of adding a login to the add-in and built the login system with Firebase. Logins and usage are also recorded in logs.

![Firebase, used for the login system](firebase.png)

## Supporting multiple Revit versions

A Revit add-in has to be built against the Revit API of each version. The runtime differs too: Revit 2024 uses .NET Framework 4.8, while 2025 uses .NET 8. I moved the project to the SDK style and changed the code so that multiple versions, such as 2024 and 2025, are handled automatically.

## Design

### Shared WPF styles

I made WPF styles that are shared across windows. Each window uses the same styles instead of having its design decided from scratch.

### Icons

I also designed the add-in's icons myself, using Illustrator and Rhino.

![The add-in's ribbon menu with the icons I designed](ribbon-icons.png)

## Deployment and security

### Automated deployment

I automated the process of making the deployment files that go out to users with PowerShell scripts.

### Obfuscation

With a program written in C#, something close to the original code can be recovered fairly easily from the distributed files. I introduced obfuscation, which makes the code hard to read, with security in mind.
