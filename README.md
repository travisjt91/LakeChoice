# LakeCast Utah MVP

A GitHub Pages-ready static web app for ranking Utah lakes by activity and timeframe.

## Features

- Activity ranking: wakesurfing, wakeboarding, water skiing, swimming, fishing
- Time toggle: Right now / Tomorrow
- Live wind and weather via Open-Meteo
- USGS water temperature hook using parameter code `00010`
- Transparent source and caveat details on every lake card
- Mobile-first PWA shell
- No backend required for V1

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js`, `manifest.json`, and `README.md` to the root of the repo.
3. Go to Settings → Pages.
4. Under Build and deployment, select `Deploy from a branch`.
5. Choose `main` and `/root`, then save.
6. Open the GitHub Pages URL.

## Important MVP notes

- Wind forecasts come from Open-Meteo. The app intentionally displays the source and warns users that wind near reservoirs can be wrong.
- Water temperature attempts to use USGS instantaneous values for parameter code `00010`. If no nearby station is found within 18 miles, the app labels water temperature as an estimate.
- Parking and ramp data are placeholders until Phase 2 community reports are added.
- Phase 2 should store reports in Supabase with expiration rules:
  - Water temperature: 7 days
  - Wind reports: 2 hours
  - Parking: 2 hours
  - Ramp wait: 1 hour
  - Algae: 7 days or official update
