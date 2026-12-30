# novaForge

> **Where next?** — One destination. Every journey connected.

A futuristic smart-mobility UI/UX competition prototype. Built with React, Vite, Leaflet and custom CSS, featuring a cinematic city hero, neon glassmorphism, route discovery and an accessibility-focused interface.

## Getting started

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

```bash
npm test       # Demo journey data and progress tests
npm run build  # Production build in dist/
npm run preview
```

## Explore the prototype

- Search for a destination using the keyboard-accessible autocomplete, or choose a quick destination.
- Select **KDU Ratmalana** to open a route-discovery map and compare three sample options.
- Choose any route to launch a 90-second simulated journey, including pause, resume, replay, map recentering and route fitting.
- Select Fastest, Greenest, Accessible or Smart Pick to compare illustrative metrics on the Journey Intelligence panel.
- Open Profile to toggle large text and save accessibility preferences locally.
- The hero video can be paused; reduced-motion preferences disable autoplay and start the journey simulation paused.

## Project structure

```text
public/
  images/             Competition artwork and card images
  videos/             Cinematic hero video
src/
  components/         UI components and journey screens
  data/demoJourney.js Shared sample route data and progress helpers
  styles/             Design tokens and component styles
  App.jsx             Screen navigation and preferences
  App.css             Responsive layout
tests/                Node.js unit tests
```

## Prototype scope

Route metrics, fares, arrival times, confidence and emissions are illustrative competition data, not real transport estimates. The three KDU choices share a sample map corridor. Leaflet displays OpenStreetMap tiles when available; the route remains visible if tiles fail. The voice interaction is a concept preview, not speech recognition. Except for text size, accessibility settings are preferences for a future routing integration.

Third-party map tiles and web fonts require an internet connection. No backend, accounts, live location tracking or API key are required for this demo.

## Technology

React 18 · Vite 5 · Leaflet / React Leaflet · CSS · Orbitron / Inter

Competition Edition 2026.
