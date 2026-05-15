# SPark - The Smart Way to Parking

A mobile-first parking assistant app built with React, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
cd spark
npm install
npm run dev
```

The app will open at http://localhost:5173

## Features

- 22 fully designed screens with smooth animations
- Interactive map with Leaflet.js (OpenStreetMap)
- Sparky AI chatbot powered by Claude API
- Parking slot grid with floor/zone switching
- QR code generation and scanning UI
- Payment flow with fee breakdown
- Parking history tracking
- Vehicle management with color picker

## AI Chatbot Setup (Optional)

To enable the Sparky chatbot with real AI responses:

1. Get an API key from [Anthropic](https://console.anthropic.com)
2. Edit `.env` and replace `your_api_key_here` with your key:
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-...
   ```

Without an API key, Sparky will respond with pre-written fallback messages.

## Tech Stack

- React 18 + Vite
- Tailwind CSS 3
- React Router 6
- Framer Motion
- Leaflet.js + React Leaflet
- Lucide React icons
- Anthropic Claude API

## App Flow

```
Splash → Welcome (3 slides) → Login / Sign Up
  → Add Vehicle → Add Payment (skippable) → Congrats → Home
  → Select Location → Parking Slots → Assigned Spot
  → Arrived → Parked → Scan QR → Pay (Ongoing)
  → End Session → Pay (Completed) → History
```

## Design

- Mobile-first layout: 390px max width, centered on desktop
- Primary blue (#1E74F2) with gold (#F5C518) accents
- Poppins + Bebas Neue typography
- White cards on blue backgrounds
- Smooth page transitions and micro-interactions
