# Malsor Qelaj Portfolio

Premium personal portfolio website for a frontend developer, built as a modern recruiter-facing single-page experience with a brighter dark cyberpunk aesthetic, handcrafted HTML structure, custom CSS styling, and polished interactions.

## Overview

This project presents `Malsor Qelaj` as a `Frontend Developer & UI Engineer` through:

- a premium hero section with floating UI cards
- featured projects with strong visual previews
- recruiter-friendly case studies with metrics
- an about section focused on product value
- grouped skills and toolbox cards
- a GitHub-inspired developer panel
- a compact credibility strip
- a glassmorphism contact form with real UI states

The app uses `Next.js` as the application framework, while the interface itself is built with semantic components and custom CSS rather than utility-first styling.

## Tech Stack

- `Next.js 16`
- `React`
- `TypeScript`
- `Framer Motion`
- `lucide-react`
- `@fontsource/manrope`
- `@fontsource/space-grotesk`
- custom `CSS`

## Project Structure

```text
app/
  globals.css          Global styles, theme tokens, layout, responsiveness
  layout.tsx           App shell and metadata
  page.tsx             Main single-page composition

components/
  layout/
    Navbar.tsx         Sticky navigation with mobile menu
    Footer.tsx         Footer with social links
  sections/
    Hero.tsx
    Projects.tsx
    CaseStudies.tsx
    About.tsx
    Skills.tsx
    GitHubPanel.tsx
    CredibilityStrip.tsx
    Contact.tsx
  ui/
    Button.tsx
    GlassCard.tsx
    ProjectPreview.tsx
    Reveal.tsx
    SectionHeading.tsx
    StatCard.tsx
    Tag.tsx

data/
  portfolio.ts         Centralized editable content and typed data

lib/
  utils.ts             Small shared utility helpers

start-project.ps1      Starts dev server and opens the site in Google Chrome
start-project.cmd      Windows wrapper for one-command startup
```

## Main Features

- sticky translucent navigation with active section state
- premium hero layout with subtle floating motion
- project cards with hover lift and preview visuals
- expandable case studies with challenge, process, solution, and result
- responsive about and skills sections
- GitHub-style credibility panel with a contribution-inspired grid
- contact form with validation, loading, and success states
- responsive design for desktop, tablet, and mobile
- reduced-motion friendly animation behavior

## Editable Content

All main content is centralized in:

- [data/portfolio.ts](./data/portfolio.ts)

You can update:

- name and role
- intro and bio text
- project cards
- case studies
- skills
- GitHub-style panel content
- contact info and social links

## Available Commands

```bash
npm install
npm run dev
npm run build
npm run typecheck
npm run chrome
```

## One-Command Startup in Google Chrome

This project includes a Windows startup file that:

1. checks if dependencies are installed
2. starts the Next.js dev server if it is not already running
3. waits until the server is ready
4. opens `http://localhost:3000` directly in `Google Chrome`

### Option 1: Start with npm

```bash
npm run chrome
```

### Option 2: Start directly from the file

```powershell
.\start-project.cmd
```

You can also double-click `start-project.cmd` from Windows Explorer.

## How the Startup Script Works

`start-project.ps1`:

- detects whether a Next.js dev server for this project is already running
- prevents conflicts if port `3000` is used by another app
- writes logs to:
  - `dev-server.current.out.log`
  - `dev-server.current.err.log`
- opens Chrome automatically when the app is ready

If needed, you can pass a custom port:

```powershell
.\start-project.cmd -Port 3001
```

For testing the script without opening the browser:

```powershell
.\start-project.cmd -NoOpen
```

## Development Notes

- The UI is intentionally componentized and content-driven.
- Styling is managed in a single global CSS file for clear visual control.
- Motion is handled with `Framer Motion` and respects reduced-motion preferences.
- The form is frontend-only in this version and does not submit to a backend.

## Troubleshooting

### Port 3000 already in use

Run the project on another port:

```powershell
.\start-project.cmd -Port 3001
```

### Google Chrome does not open

If Chrome is not installed in the standard Windows location, the script falls back to the default browser.

### Dependencies missing

The startup script automatically runs `npm install` if `node_modules` is not present.

## Production Check

Verified locally with:

```bash
npm run typecheck
npm run build
```
