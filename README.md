# Typhoon DCS Flight Kneeboard & Systems Guide

Interactive web kneeboard and quick-reference guide for the **Eurofighter Typhoon** mod in **DCS World** (distilled from RAF AP101B-5400 manuals and streamlined for simulator use).

## Features
- **Interactive Checklists**: Startup, Takeoff, Cruise, and Landing checklists with progress tracking and persistent state (`localStorage`).
- **Detail Modes**: Switch between *DCS Essentials* and *Extended Realism*.
- **Cockpit Quick-Reference**: Interactive SVG schematic of the HUD, UFCP/DDU, and 3x MHDD layout plus key operating limits[cite: 1].
- **Navigation & Sensors**: Filterable and searchable guide covering EGI/INS, TACAN/ILS, CAPTOR-M, PIRATE IRST, HMSS, Praetorian DASS, and MIDS/Link-16[cite: 1].
- **Weapons & Kill-Chain**: Interactive employment guide for A/A, A/G, BK-27 cannon, and Litening III pod[cite: 1].
- **Export Notes**: Download the active checklist as a `.txt` file ready for your DCS kneeboard[cite: 1].

## Repository Structure
```text
├── Index.html    # Main single-page application (UI, styles, logic)
├── api-shim.js   # Browser shim (localStorage persistence & .txt export)
├── README.md     # Documentation
├── .gitignore    # Git ignore rules
└── LICENSE       # MIT License