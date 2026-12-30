# 🚀 novaForge — Smart Mobility Platform

> **Where next?** One destination. Every journey connected.

A competition-oriented smart mobility frontend exploring destination discovery, journey visualization and an immersive travel interface. novaForge combines an animated city scene, responsive design and a Leaflet map demonstration.

**Status:** Interactive frontend prototype · Route data simulated · No new deployment

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [How the journey experience works](#how-the-journey-experience-works)
- [System architecture](#system-architecture)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Installation](#installation)
- [Interaction guide](#interaction-guide)
- [API integration](#api-integration)
- [Validation](#validation)
- [Troubleshooting](#troubleshooting)

## Overview

novaForge is designed as a visual smart mobility concept for a university or technology competition. It brings destination search, journey exploration and a simulated route display into a single React application.

It is a **frontend demonstration**, not a verified real-time navigation or transport booking service.

## Features

| Feature | Implementation |
| --- | --- |
| Destination discovery | Search input, suggestions and destination cards |
| Animated city | Layered illustration, animated vehicles and desktop parallax |
| Journey intelligence | Frontend journey metrics and exploration state |
| KDU journey flow | A dedicated destination page with a transition to the live journey demonstration |
| Map visualization | React Leaflet, route geometry and OpenStreetMap tiles |
| Simulated vehicle tracking | Time-based animation along predefined route coordinates |
| Responsive interface | Desktop layout, mobile navigation and CSS design tokens |
| Voice control visual | A simulated listening state; no speech recognition service is connected |

## How the journey experience works

### 1. Destination discovery and state

`App.jsx` stores the search query, selected destination, active page, journey exploration state and pointer position. Destination cards can populate the search and the KDU card opens its dedicated journey page.

### 2. Smart journey demonstration

The KDU journey page can transition into `LiveJourneyPage.jsx`, which renders `LiveJourneyMap.tsx`. The map uses predefined route coordinates, interpolation and timed progress to move a vehicle marker and update the remaining route.

Map controls support following the vehicle, recentering and fitting the route. Route progress and estimated remaining time are simulated from the demonstration timeline, not obtained from live GPS or transport APIs.

### 3. Visual experience

Glassmorphism-inspired panels, dark navy backgrounds, neon accents and motion effects create the competition interface. Desktop mouse movement adds parallax when applicable; the application checks reduced-motion preferences.

### 4. Extension points

The code includes a travel-mode component and profile/accessibility page component. The current application entry point does not render these as separate active pages. They are extension points, not fully integrated user-facing features.

## System architecture

```mermaid
flowchart TD
    A[User interaction] --> B[React App state]
    B --> C[Search and destination cards]
    B --> D[Journey intelligence]
    B --> E[KDU journey page]
    E --> F[Live journey page]
    F --> G[React Leaflet map]
    H[Predefined route coordinates] --> G
    I[Timed interpolation] --> G
    J[OpenStreetMap tiles] --> G
    G --> K[Vehicle and route visualization]
```

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18 |
| Build | Vite 5 |
| Languages | JavaScript, TypeScript/TSX map component, CSS |
| Map rendering | Leaflet, React Leaflet |
| Map background | OpenStreetMap tiles |
| Styling | CSS custom properties and visual design tokens |
| Motion | CSS keyframes, JavaScript pointer tracking and route interpolation |
| Fonts | Orbitron and Inter |

See [package.json](package.json) for exact dependencies.

## Project structure

```text
novaForge-BCS-competition/
├── public/images/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AnimatedCity.jsx
│   │   ├── SearchBar.jsx
│   │   ├── QuickDestinations.jsx
│   │   ├── JourneyIntelligence.jsx
│   │   ├── ExploreRouteButton.jsx
│   │   ├── KduJourneyPage.jsx
│   │   ├── LiveJourneyPage.jsx
│   │   ├── LiveJourneyMap.tsx
│   │   ├── MobileBottomNav.jsx
│   │   ├── TravelModes.jsx
│   │   └── ProfileAccessibilityPage.jsx
│   └── styles/
├── index.html
├── vite.config.js
└── package.json
```

## Installation

Requirements: Node.js 24 (recommended; matches the proposed CI workflow), npm and Git.

```bash
git clone https://github.com/dehemi21nova/novaForge-BCS-competition.git
cd novaForge-BCS-competition
npm ci
npm run dev
```

Open the local URL displayed by Vite (usually `http://localhost:5173`).

## Interaction guide

| Interaction | Current behavior |
| --- | --- |
| Select a regular destination | Populate the search state |
| Select KDU | Open the dedicated journey page |
| Select the smart journey on that page | Open the live journey demonstration |
| Explore a destination | Mark the search as explored; actual routing is not connected |
| Click voice control | Show a temporary listening animation |
| Move the pointer on supported desktop settings | Update the hero parallax |
| Use map controls | Follow, recenter or fit the simulated route |

## API integration

`handleExploreRoute` in [App.jsx](src/App.jsx) is the existing route-planning extension point. It currently updates frontend state and logs the selected destination and mode; it does not make a real route-planning request.

A future backend integration would need to return validated route coordinates, durations and transport information, and distinguish live data from simulations. Real speech recognition and GPS tracking would also require separate implementation and user permission.

The map background requests OpenStreetMap tiles over the network; production usage should follow the tile provider's applicable usage requirements.

## Validation

```bash
npm run build
npm run preview
```

The resulting production bundle is generated in `dist/` when the build succeeds. The existing project has no separate lint or automated test script defined in its package manifest. Review the [proposed CI workflow](https://github.com/dehemi21nova/novaForge-BCS-competition/pull/1), which has not been merged into the default branch at the time of this review, and test the flows below locally.

### Manual review checklist

- Destination search and KDU navigation.
- Map loading, following and reset controls.
- Simulated route animation and back navigation.
- Mobile and desktop layouts.
- Reduced-motion behavior and keyboard interaction.

Add actual application screenshots to this README after capturing the verified local experience. Existing destination photography is not represented as a screenshot of the application.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Map tiles are blank | Confirm network access to the tile service and review browser errors. |
| Route does not use current traffic | Route and progress are intentionally simulated. |
| Voice does not transcribe speech | The current voice feature is a visual listening state only. |
| Build fails | Install locked dependencies with `npm ci` and inspect the Vite output. |

## Project credit

novaForge Smart Mobility Platform · Competition Edition 2026.

The existing competition attribution is retained; no new software license or team attribution is asserted by this documentation update.
