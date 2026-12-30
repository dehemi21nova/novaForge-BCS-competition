<div align="center">

# novaForge

### Smart Mobility Platform

**Where next?** — One destination. Every journey connected.

A futuristic, user-centric frontend prototype developed for the BCS UI/UX Competition.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-00D4FF?style=for-the-badge&logo=render&logoColor=white)](https://novaforge-40t5.onrender.com/)

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)

**Interactive frontend prototype · Simulated route data**

[Explore novaForge](https://novaforge-40t5.onrender.com/)

</div>

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [Design gallery](#design-gallery)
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

novaForge explores a visual smart mobility concept for the BCS UI/UX Competition. It brings destination search, journey exploration and a simulated route display into a single React application.

It is a **frontend demonstration**, not a verified real-time navigation or transport booking service.

## Features

| Feature | Implementation |
| --- | --- |
| Destination discovery | Search input, suggestions and destination cards |
| Cinematic city hero | Video background, neon styling and desktop parallax |
| Journey intelligence concept | Sample metrics component and exploration state; not displayed in the current home layout |
| KDU journey flow | A dedicated destination page with a transition to the live journey demonstration |
| Map visualization | React Leaflet, route geometry and OpenStreetMap tiles |
| Simulated vehicle tracking | Time-based animation along predefined route coordinates |
| Responsive interface | Desktop layout, mobile navigation and CSS design tokens |
| Voice control visual | A simulated listening state; no speech recognition service is connected |


## Design gallery

Original artwork used in the deployed novaForge journey cards.

<table>
  <tr>
    <td align="center"><img src="public/images/a.jpeg" width="100%" alt="Futuristic transport artwork for the Smart Pick option"><br><strong>Smart Pick</strong></td>
    <td align="center"><img src="public/images/b.jpeg" width="100%" alt="Rail artwork for the Fastest option"><br><strong>Fastest</strong></td>
    <td align="center"><img src="public/images/c.jpeg" width="100%" alt="Shuttle artwork for the Greenest option"><br><strong>Greenest</strong></td>
  </tr>
</table>

Explore the interactive interface in the [live demo](https://novaforge-40t5.onrender.com/).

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
├── public/
│   ├── images/
│   └── videos/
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

Requirements: Node.js 24 (recommended), npm and Git.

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

The resulting production bundle is generated in `dist/` when the build succeeds. The existing project has no separate lint or automated test script defined in its package manifest. See [CI workflows](.github/workflows) for automated build validation, and test the flows below locally.

### Manual review checklist

- Destination search and KDU navigation.
- Map loading, following and reset controls.
- Simulated route animation and back navigation.
- Mobile and desktop layouts.
- Reduced-motion behavior and keyboard interaction.

The design gallery shows original route-card artwork. Visit the live demo for the interactive screens.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Map tiles are blank | Confirm network access to the tile service and review browser errors. |
| Route does not use current traffic | Route and progress are intentionally simulated. |
| Voice does not transcribe speech | The current voice feature is a visual listening state only. |
| Build fails | Install locked dependencies with `npm ci` and inspect the Vite output. |

## Project credit

novaForge · BCS UI/UX Competition · Competition Edition 2026.
