# IronRoutine

**IronRoutine** is a lightweight, offline-first Progressive Web App (PWA) for date-driven strength training, at-home core/posture mat routines, and recurring grooming cycles. Built with zero backend dependencies, it runs entirely in browser `localStorage` and deploys directly to GitHub Pages.

---

## What It Does

IronRoutine focuses daily execution into two streamlined mobile tabs:

1. **Today (Date-Driven Main Screen)**
   - **3-Day Retroactive Logging Window:** Switch between `Today`, `Yesterday`, `-2d`, and `-3d` to log offline gym or mat sessions; entries older than 3 days lock read-only.
   - **Gym Workout Logger:** Displays the day's Push/Pull/Legs session (`Push A`, `Pull A`, `Legs A`, `Push B`, `Pull B`, `Legs B`; Sunday free) with pre-filled weights and reps, automatic warm-up guidance on main compounds, 1-tap set logging, and a wall-clock **Rest Timer** that starts automatically on each logged set.
   - **Chronological Double-Progression Engine:** Tracks top-of-range hits twice in a row before stepping load up by each lift's exact increment (`kg`, `kg/hand`, or `kg/side`), trims ~5% after 3 stalled sessions, and safely recomputes calibration chronologically when backfilling past days.
   - **Tiered Missed-Day Adaptation:** Respects the 3-day grace window with an explicit `Log` vs. `Skip & Adjust` prompt. Handles 1-day misses (no double-loading), 2-day misses (optional 3-day Busy Week A/B mode), and extended gaps (1-week 90%, 2-week 85%, and 3-week+ 80% Return Protocol with timeline re-anchoring).
   - **Quick Training Modes:** Built-in `Weeks 1–2 Ramp-In` (2-set cap), `Short on Time` mode, and `Lighter / Deload Week` toggle without overwriting earned baseline loads.
   - **At-Home Mat Routine (Mon / Wed / Fri):** Cleanly separated 6-drill floor routine with a guided **12-minute interval timer** (2 rounds × 40s work / 20s switch) and 1-tap completion logging.
   - **Due Today Grooming:** Surfaces only date-relevant maintenance (6-day beard cycle, 25-day haircut cycle, Mon/Wed/Fri hair wash, Wed/Sun exfoliation, Sunday clean reset).

2. **Progress & Setup**
   - **Bodyweight Trend:** Quick daily logger paired with a zero-dependency SVG chart showing both daily points and a 7-point rolling average.
   - **365-Day Roadmap Controls:** Tracks `Day X / 365` across 8-week review blocks, with toggles for Weekday Anchor vs. Rolling Shift, Busy Week, Lighter Week, and Ramp-In.
   - **History & Program Editor:** View session logs (editable within 3 days, locked thereafter) and customize any session's exercises, sets, rep ranges, rest timers, or starting loads directly in the UI.
   - **Backup Vault:** Dual-mirrored `localStorage` with automatic `v2 → v3` migration and one-tap JSON Export/Import.

---

## Technical Architecture

- **Stack:** Vanilla HTML5, CSS3, and ES6+ JavaScript — zero frameworks, zero build step, zero runtime dependencies.
- **Offline PWA (`sw.js`):** Uses a **network-first** strategy for core app files (`index.html`, `style.css`, `app.js`, `manifest.json`) so GitHub Pages updates propagate immediately while preserving offline gym reliability, and **cache-first** for static icons.
- **Resilient Persistence:** Dual-mirrored `localStorage` (`ironRoutine_v3_state` + `ironRoutine_v3_backup`), schema versioning (`schemaVersion: 3`), local-timezone `YYYY-MM-DD` date arithmetic (zero UTC midnight drift), and full JSON portability.

---

## Project Structure

```text
iron-routine/
├── index.html          # 2-tab mobile-first UI (Today + Progress)
├── style.css           # Dark theme, responsive grid & timer styling
├── app.js              # 365-day scheduler, calibration engine, timers & Program Editor
├── sw.js               # Network-first PWA Service Worker (cache v3.0)
├── manifest.json       # Web App Manifest (Android/iOS/Desktop installable)
├── favicon.svg         # Vector app icon
├── README.md           # Project documentation
└── icons/              # Standard and maskable PNG icons (32px, 180px, 192px, 512px)
```

---

## Running Locally

Serve the folder over HTTP so the Service Worker can register:

```bash
# Python
python3 -m http.server 8080

# Or Node
npx serve .
```

Then open `http://localhost:8080`.

---

## Deploying to GitHub Pages

1. Extract the package and upload the contents of `iron-routine/` to the root of your GitHub repository.
2. Open **Repository Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, and click **Save**.
4. Open your live GitHub Pages URL on mobile and select **Install App** / **Add to Home Screen**.

---

## Privacy & Data Ownership

IronRoutine makes zero external API calls, includes no analytics, and requires no account. All workout logs, bodyweight entries, program edits, and grooming dates remain strictly in your browser's `localStorage` and can be exported to JSON at any time.
