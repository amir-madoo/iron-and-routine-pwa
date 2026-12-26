# Iron & Routine — GitHub Pages Android PWA

## Included Files
- `index.html` — App shell & full icon/manifest metadata
- `style.css` — Dark-mode Android-friendly styling
- `app.js` — Rolling PPL queue, auto-calibration, wall-clock rest timer, dual-mirrored storage, JSON export/import
- `manifest.json` — PWA manifest with standard + maskable icons
- `sw.js` — Offline asset cache for Android Chrome
- `favicon.svg` — Vector browser icon
- `icons/favicon-32.png` — 32x32 PNG favicon
- `icons/apple-touch-icon.png` — 180x180 iOS/fallback touch icon
- `icons/icon-192.png` — 192x192 standard app icon
- `icons/icon-512.png` — 512x512 standard app icon
- `icons/icon-192-maskable.png` — 192x192 safe-zone maskable icon
- `icons/icon-512-maskable.png` — 512x512 safe-zone maskable icon

## Deploy to GitHub Pages
1. Extract the zip and upload all files (keeping the `icons/` folder structure) to the root of your GitHub repository.
2. Open **Settings -> Pages**, choose **Branch: main** and **Folder: /(root)**, then save.
3. Open your live GitHub Pages URL in **Chrome on Android** -> **Menu (three dots) -> Install app** (or **Add to Home screen**).
