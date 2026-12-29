# novaForge 🚀

> **Where next?** — One destination. Every journey connected.

A futuristic smart mobility platform frontend built for university/technology competitions.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite 5 |
| Styling | Pure CSS3 (no UI library) |
| Fonts | Orbitron (display) + Inter (body) |
| Animation | CSS keyframes + JS parallax |
| Build | Vite |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

### Open in VS Code
```bash
code .
```

---

## Project Structure

```
novaForge/
├── index.html                    # Root HTML (fonts loaded here)
├── vite.config.js                # Vite configuration
├── package.json
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root component (all state)
    ├── App.css                   # App layout + grid
    ├── styles/
    │   ├── global.css            # Design tokens, resets, all keyframes
    │   ├── Navbar.css
    │   ├── HeroSection.css
    │   ├── AnimatedCity.css
    │   ├── SearchBar.css
    │   ├── QuickDestinations.css
    │   ├── TravelModes.css
    │   ├── JourneyIntelligence.css
    │   ├── ExploreRouteButton.css
    │   └── MobileBottomNav.css
    └── components/
        ├── Navbar.jsx            # Top navigation + logo + live indicator
        ├── HeroSection.jsx       # Full-viewport hero wrapper
        ├── AnimatedCity.jsx      # SVG city scene (buildings, vehicle, drone)
        ├── SearchBar.jsx         # Glassmorphism search with voice
        ├── QuickDestinations.jsx # 3 destination cards
        ├── TravelModes.jsx       # 4 mode buttons (Fastest/Greenest/…)
        ├── JourneyIntelligence.jsx # Metrics + route visualization
        ├── ExploreRouteButton.jsx  # Animated gradient CTA
        └── MobileBottomNav.jsx     # Fixed bottom nav (mobile only)
```

---

## Key Features

### 🎨 Design
- **Glassmorphism** panels with blur + border effects
- **Neon** cyan / electric blue / purple / green color system
- **Dark navy** (#050a18) futuristic background
- **Orbitron** display font for sci-fi feel
- CSS custom properties (design tokens) throughout

### ✨ Animations
| Element | Effect |
|---------|--------|
| Vehicle | Float + glow pulse (CSS keyframes) |
| Drone | Fly across viewport (18s loop) |
| Rotor blades | Spin animation |
| City windows | Flicker + glow |
| Road lines | Dash + glow pulse |
| Stars | Twinkle (seeded random positions) |
| Search bar | Glow expand on focus |
| Destination cards | Scale + glow + lift on hover |
| CTA button | Shimmer sweep + pulse halo |
| Nav live dot | Expand ring pulse |
| Route vis | Animated path grow |
| Parallax | Mouse-tracking (desktop) |

### 📱 Responsive Breakpoints
| Breakpoint | Layout |
|------------|--------|
| < 480px | Mobile single-column |
| 480–767px | Wider mobile |
| 768–1023px | Tablet, no bottom nav |
| 1024–1279px | Desktop 2-column grid |
| 1280–1599px | Wide desktop |
| ≥ 1600px | Ultra-wide, max padding |

### ♿ Accessibility
- `aria-label` on all interactive elements
- `aria-current="page"` for active nav
- `aria-pressed` for toggle buttons
- `aria-checked` for radio-style mode selection
- `prefers-reduced-motion` respected (all animations disabled)
- Keyboard navigable
- Semantic HTML (`header`, `main`, `nav`, `section`, `h1`-`h2`)

---

## Interactions

| Action | Result |
|--------|--------|
| Click destination card | Fills search bar |
| Click travel mode | Activates that mode (color-matched) |
| Type + Enter in search | Triggers explore |
| Click voice button | Listening animation (4s) |
| Click "Explore Route" | Marks route as explored |
| Mouse move (desktop) | Parallax on hero layers |
| Mobile hamburger | Slide-down nav menu |

---

## Connecting to a Real API

The `handleExploreRoute` function in `App.jsx` is the integration point:

```js
const handleExploreRoute = () => {
  if (searchQuery.trim()) {
    // Replace console.log with your API call:
    fetch('/api/route', {
      method: 'POST',
      body: JSON.stringify({
        destination: searchQuery,
        mode: selectedMode,
      }),
    })
    .then(r => r.json())
    .then(data => {
      // Update JourneyIntelligence with real data
    });
  }
};
```

---

## Build for Production

```bash
npm run build
# Output: dist/ folder — deploy anywhere
```

---

## License

Built for novaForge Smart Mobility Platform · Competition Edition 2026
