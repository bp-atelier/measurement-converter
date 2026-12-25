# Pip & Scale — Playful Offline Measurement Converter PWA

A cozy, tactile, zero-friction measurement converter Progressive Web App built with **React**, **TypeScript**, and **Vite**. Designed to feel alive and rewarding while running **100% client-side and offline-first** — zero backend, zero accounts, zero tracking, zero ads.

## Features

- **Instant Live Conversions:** Converts on every keystroke (`Source → Base → Target`) with clean decimal formatting (up to 4 decimal places, trailing zeros trimmed) and a smooth rolling number display.
- **Two Switchable Themes:**
  - **Pastel Light** (default) — airy, dreamy soft UI.
  - **Serene Dim Dark** — velvety charcoal-slate with gentle moonlight contrast.
- **42 Measurement Categories across 5 Domains:**
  - **Everyday Essentials:** Weight & Mass (incl. short/long tons, troy oz), Length & Distance (`nm`, `µm`, `nmi`, `ly`), Volume & Capacity (US & UK + cubic units), Area & Land (incl. acres, hectares, guntha, bigha), Temperature (`°C`, `°F`, `K`, `°R`), Time (`ns` → century).
  - **Engineering & Physics:** Speed, Pressure, Energy & Work, Power, Force, Torque, Angles, Frequency (`Hz`–`GHz`, `RPM`), Density, Flow Rate, Dynamic Viscosity.
  - **Digital & Computing:** Data Storage (SI & binary IEC `KiB`–`TiB`), Data Transfer Speed, **Number Bases & Roman Numerals** (Binary, Octal, Decimal, Hexadecimal, Roman `I–MMMCMXCIX`).
  - **Electricity, Light & Chem:** Voltage, Current, Resistance, Charge, Capacitance, Inductance, Magnetic Field & Flux, Illuminance, Luminous Flux & Intensity, Radioactivity, Radiation Dose, Absorbed Dose, Moles, Molarity, PPM/PPB.
  - **Practical & Lifestyle:** **Fuel Economy** (inverse `L/100km` ↔ `km/L` ↔ US/UK `mpg`), **Currency (Offline)** (static reference snapshot, zero network calls), **Cooking & Baking** (ingredient-specific weight ↔ volume + butter sticks), Typography & CSS (`px`/`pt`/`rem`/`em`/`pc`/print), **Shoe Sizes** (`US`/`UK`/`EU`/`IN`/`cm` for Men's & Women's).
- **Tactile Delight (Layer 2):**
  - Real-world **Comparison Badge** (e.g., `≈ 1.4 medium apples 🍎`) with a persistent **✨ Fun** toggle.
  - Adaptive **Tactile Ruler** slider for numeric categories and a color-shifting **Thermometer** gauge (`-40°C` to `220°C`) for Temperature.
  - Recipe **Scale Multipliers** (`×0.5`, `×2`, `×3`) for Weight and Volume.
  - **Multi-Unit Live Grid** below the fold — tap any card to promote it to the active target unit.
- **Play & Polish (Layer 3):**
  - Opt-in **Make a Guess** mode with blurred `???` mask, `localStorage` streak counter, tiered feedback (`≤ 5%` spot-on + confetti burst, `≤ 15%` so close, `> 15%` reset).
  - **Web Audio API Sound Synthesizer** (muted by default) — zero external MP3s, 100% offline.
  - **Recent Pairs** chip bar recalling your last 5 conversions.
  - Full `prefers-reduced-motion` support and keyboard-accessible dialogs (`Escape` to close).

## Local Development

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run build   # Type-checks and builds production bundle + service worker into dist/
npm run lint    # Runs oxlint
npm run preview # Serves dist/ locally
```

## GitHub Pages Deployment

The repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and uses `base: './'` in [`vite.config.ts`](vite.config.ts). To publish:

1. Open **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or trigger the workflow manually from the **Actions** tab).

## Offline PWA Notes

- `vite-plugin-pwa` generates `dist/sw.js` and `dist/manifest.webmanifest` during `npm run build`, precaching all app assets with zero external network requests.
- Theme, Fun Units toggle, Sound toggle, Guess Mode streak, and Recent Pairs are persisted locally via `localStorage`.

## License

MIT
