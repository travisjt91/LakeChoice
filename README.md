# LakeChoice Utah MVP

A GitHub Pages-ready static web app for choosing the best Utah lake by activity, area, day, and time window.

## What's new in this build

- Cleaner, less-wordy mobile UI
- Area selector: Salt Lake / Wasatch, North Utah, Bear Lake, St. George, Flaming Gorge, All Utah
- Activity selector: wakesurfing, wakeboarding, water skiing, swimming, fishing
- Day toggle: Right now / Tomorrow
- Time bands: All windows, 6–12, 12–5, 5–8
- Activity-specific scoring weights
- Apple Weather-style image cards with large scores and condition tiles
- Camera/link rail on lake cards
- Transparent source details on each card
- Wind forecast caveat: wind comes from Open-Meteo and can be wrong over lakes/canyons

## Data sources used in V1

- Wind/weather: Open-Meteo forecast API
- Water temperature: USGS Water Services parameter code `00010`, with fallback estimates when no nearby station is found
- Public camera links: official/third-party web pages where found
- Ramp/parking: placeholder values until community reports are added

## Camera notes

This version links to public camera pages rather than copying or re-hosting feeds.

Confirmed/useful public links included:

- Utah Lake State Park webcams: North Marina, South Marina, Parking
- Jordanelle State Park current conditions/webcam page
- Pineview Yacht Club live web cam
- Bear Lake webcam pages
- Flaming Gorge webcams
- UDOT camera page for nearby road-condition cameras

Some camera feeds are hard to embed directly because of iframe restrictions, stream players, API keys, or third-party terms. The safest MVP pattern is to link users to the official live-view page and later pursue explicit partnerships/API access.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js`, `manifest.json`, and `README.md` to the root of the repo.
3. Go to Settings → Pages.
4. Under Build and deployment, select `Deploy from a branch`.
5. Choose `main` and `/root`, then save.
6. Open the GitHub Pages URL.

## Phase 2 ideas

- Supabase community reports
- Expiration rules:
  - Water temperature: 7 days
  - Wind reports: 2 hours
  - Parking: 2 hours
  - Ramp wait: 1 hour
  - Algae: 7 days or official update
- User-submitted parking/ramp reports without photo uploads initially
- Optional camera partnerships and AI trailer-lot occupancy later
