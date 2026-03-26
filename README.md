<p align="center">
  <img src="src/icons/icon_128.png" width="80" height="80" alt="Epochsy">
</p>

<h1 align="center">Epochsy</h1>

<p align="center">
  <strong>Instant epoch converter — right in your toolbar.</strong><br>
  No new tabs. No clutter. Just a clean popup that gets the job done.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/manifest-v3-blue" alt="Manifest V3">
  <img src="https://img.shields.io/badge/permissions-none-green" alt="Zero Permissions">
  <img src="https://img.shields.io/badge/bundle-~11KB-orange" alt="Bundle Size">
  <img src="https://img.shields.io/badge/offline-ready-brightgreen" alt="Offline Ready">
</p>

---

## Why Epochsy?

Most epoch converter extensions open a full browser tab — Epochsy doesn't. It's a **compact popup dropdown** that stays out of your way. Click the icon, get your answer, move on.

- **Zero permissions** — no access to your tabs, browsing data, or anything else
- **Fully offline** — no network requests, ever
- **Instant** — opens in milliseconds, not seconds
- **Lightweight** — ~11KB JavaScript bundle, vanilla JS, no frameworks

## Screenshots

| Convert | Live Clock |
|:---:|:---:|
| ![Convert](screenshots/01-convert.png) | ![Live Clock](screenshots/02-live.png) |

| Bounds | Duration |
|:---:|:---:|
| ![Bounds](screenshots/03-bounds.png) | ![Duration](screenshots/04-duration.png) |

## Features

### Convert
Paste an epoch or date string — auto-detects seconds (10-digit), milliseconds (13-digit), or human-readable dates. Instantly shows local time, UTC, epoch seconds, and epoch milliseconds.

### Live Clock
Real-time epoch display (seconds + milliseconds) with local and UTC time. Updates every second.

### Bounds
Pick a date and period (Day / Month / Year) to get the exact start and end timestamps. Useful for API queries, database filters, and log searches.

### Duration
Enter seconds to see a full breakdown into years, months, days, hours, minutes, and seconds with a human-readable summary.

### Info
Quick reference on what epoch time is, seconds vs milliseconds, and why it matters.

## One-Click Copy

Every value has a copy button. Click it, get a checkmark confirmation, paste it wherever you need it.

## Install

### From Source (Developer)

```bash
git clone https://github.com/toddalex/epochsy.git
cd epochsy
npm install
npm run build
```

Then in Chrome:

1. Go to `chrome://extensions/`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select the `dist/` folder

### From Chrome Web Store

[Install Epochsy from the Chrome Web Store](https://chromewebstore.google.com) _(review pending)_

## Development

```bash
npm run watch    # auto-rebuild on file changes
npm run build    # production build
npm run package  # build + create epochsy.zip for CWS upload
```

The `dist/` folder is the complete extension. All source lives in `src/`.

## Project Structure

```
src/
  popup/
    index.html     Entry point
    main.js        Mode switching, init, localStorage
    ui.js          DOM rendering for all 5 modes
    events.js      Input handling, debounce, clipboard, live clock
  lib/
    epoch.js       Epoch detection, conversion, boundaries
    parse.js       Auto-detect input type (epoch s/ms/date string)
    format.js      Intl.DateTimeFormat wrappers
    duration.js    Seconds → duration breakdown
  styles/
    popup.css      All styles, light + dark mode
  icons/
    icon_16.png
    icon_32.png
    icon_48.png
    icon_128.png
```

## Tech Stack

- Vanilla JavaScript (ES modules)
- esbuild (bundling + minification)
- Chrome Extension Manifest V3
- Zero runtime dependencies

## Design

- Auto dark mode via `prefers-color-scheme`
- 368px popup width
- Keyboard navigable (arrow keys on tabs, tab through controls)
- Monospace values for easy reading
- Responsive scroll for longer content (Bounds mode)

## License

MIT
