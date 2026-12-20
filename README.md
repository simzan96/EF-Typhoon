# Typhoon DCS Flight Kneeboard & Systems Guide

Interactive web kneeboard and quick-reference guide for the **Eurofighter Typhoon** mod in **DCS World** (distilled from RAF AP101B-5400 manuals and streamlined for simulator use).

## Features
- **Interactive Checklists**: Startup, Takeoff, Cruise, and Landing checklists with progress tracking and persistent state (`localStorage`).
- **Detail Modes**: Switch between *DCS Essentials* and *Extended Realism*.
- **Cockpit Quick-Reference**: Interactive SVG schematic of the HUD, UFCP/DDU, and 3x MHDD layout plus key operating limits.
- **Navigation & Sensors**: Filterable and searchable guide covering EGI/INS, TACAN/ILS, CAPTOR-M, PIRATE IRST, HMSS, Praetorian DASS, and MIDS/Link-16.
- **Weapons & Kill-Chain**: Interactive employment guide for A/A, A/G, BK-27 cannon, and Litening III pod.
- **PWA / Offline Ready**: Installable on Android tablets/phones and desktop browsers (Chrome/Edge) via `manifest.json` and `sw.js`.
- **Export Notes**: Download the active checklist as a `.txt` file ready for your DCS kneeboard.

## Repository Structure
```text
├── index.html            # Main SPA (UI, styles, logic, PWA hooks)
├── api-shim.js           # Browser shim (localStorage persistence & .txt export)
├── manifest.json         # Web App Manifest for PWA install
├── sw.js                 # Service Worker for offline caching
├── icon.svg              # Vector app icon
├── icon-192.png          # Raster icon (192x192)
├── icon-512.png          # Raster icon (512x512)
├── icon-maskable-512.png # Adaptive/maskable icon for Android
├── README.md             # Documentation
├── .gitignore            # Git ignore rules
└── LICENSE               # MIT License
```

## GitHub Pages Deployment
1. Upload all files to the root of your repository.
2. Go to **Settings -> Pages -> Build and deployment**.
3. Select **Deploy from a branch**, choose `main` (or `master`) and `/ (root)`, then **Save**.
4. Open the published `https://<user>.github.io/<repo>/` URL in Chrome/Edge to install as an app.
