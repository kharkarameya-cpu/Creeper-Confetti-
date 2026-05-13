# Team Workflow: Building Without Merge Conflicts

Welcome to the project! To ensure that multiple teammates can work on different themes simultaneously without stepping on each other's toes or dealing with Git merge conflicts, we have adopted an isolated workspace structure.

## 🏗️ Folder Structure Architecture

We are using Next.js App Router's colocation features to keep everything isolated. Each theme has its own self-contained mini-workspace inside the `src/app/` directory:

- **Theme 1 Team:** `src/app/1/`
- **Theme 2 Team:** `src/app/2/`
- **Theme 3 (Global):** `src/app/3/` 

## 📜 The Golden Rules

To guarantee zero merge conflicts, please adhere strictly to these rules:

### 1. Stay in Your Lane 🛣️
If you are assigned to Theme 1, **all** of your work should happen inside `src/app/1/`. 
If you are assigned to Theme 2, **all** of your work should happen inside `src/app/2/`.

### 2. Do Not Use Shared Global Components ⛔
Do not import from the global `src/components/` folder unless it's a completely generic UI component that will never change.
We have removed the global `SiteLayout.tsx` dependency from your routes.

### 3. Build Your Own Components 🧱
Each theme has its own isolated `components` and `styles` folders:
- Build Theme 1 components in `src/app/1/components/`
- Build Theme 2 components in `src/app/2/components/`

This means if Team 1 needs a Navbar, they build `src/app/1/components/Navbar.tsx`. If Team 2 also needs a Navbar, they build `src/app/2/components/Navbar.tsx`. **Do not share them.**

### 4. Layouts are Local 🖼️
Your pages are wrapped in local layout providers (`Theme1Layout.tsx` and `Theme2Layout.tsx`). Use these to inject your theme-specific styles, fonts, or global wrappers without affecting the rest of the application.

## 🤝 Why Does This Work?

Because Git tracks changes line-by-line in specific files, merge conflicts only occur when two people edit the *exact same file* (or the exact same lines in a file) at the same time. 

By physically forcing Team 1 and Team 2 to create and edit files in entirely different sub-directories, Git will cleanly auto-merge PRs to the `main` branch 100% of the time. 

Happy coding! 🚀
