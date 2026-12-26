# Ferrous M0: theme and screens (fake data)

Static preview of every screen in PLAN.md section 3, in light, dark and private palettes, at phone (390x844 dp) and tablet (1024x640) sizes. It is not the Android app.

- `theme.css`: all design tokens (PLAN.md section 2). Screens use only these variables.
- `screens.css`: layout for the mock screens.
- `index.src.html`: screen markup. `build.mjs` inlines the icons into `index.html`.
- `screenshots/`: one PNG per screen plus `gallery-overview.png`.
- `shoot.mjs`: renders the screenshots with Playwright (`DESIGN_DIR`, `CHROME_PATH` env vars optional).

Rebuild: `node build.mjs`. Open `index.html` in any browser.
