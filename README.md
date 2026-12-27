# Mohamed Yasser Ali — Clarity Through Data Portfolio

A modern, high-motion, zero-build Data Science portfolio engineered with vanilla HTML5, CSS3, and ES6+ JavaScript. Ready to deploy straight to **GitHub Pages**, **Netlify**, or **Vercel** in under a minute.

## Highlights
- **Dark & Light Mode** with smooth circular View Transition animation and `localStorage` persistence (defaults to user preference).
- **3 Live Accent Palettes** (`Clarity Cyan × Indigo`, `Analytical Emerald × Teal`, `Neural Violet × Rose`) switchable directly from the navbar.
- **Bilingual EN / عربي Toggle** with automatic `LTR` / `RTL` layout switching and Arabic typography (`Cairo`).
- **Interactive Animations & Canvas FX**:
  - Cursor-reactive node constellation background (`<canvas>`)
  - Hero live telemetry signal stream + 3D parallax card
  - Infinite pause-on-hover tech marquee
  - Scroll-triggered count-up metrics & self-drawing timeline spine
  - 3D tilt project cards with radial cursor spotlight glare
  - HiDPI interactive Capability Radar Chart (`<canvas>`)
  - **Project Case-Study Modals** with interactive demos (including an animated **Graph Coloring** simulation for Schedule Optimization)
  - **`Ctrl+K` / `⌘K` Command Palette** for fast navigation, theme toggling, and quick copy actions
- **Accessibility & Performance**: respects `prefers-reduced-motion`, semantic HTML, ARIA labels, keyboard `Esc` closing, responsive from mobile `360px` to widescreen.

## Project Structure
```
mohamed-yasser-portfolio/
├── index.html          # Main semantic HTML page
├── css/
│   └── styles.css      # Design system, themes, glassmorphism & animations
├── js/
│   ├── data.js         # ★ Single file to edit bio, links, projects, skills, certs
│   ├── animations.js   # Canvas network, telemetry stream, radar & interactive demos
│   └── app.js          # Theme/palette/language state, modals, filters & Ctrl+K
├── assets/
│   └── favicon.svg     # Custom MY monogram favicon
└── README.md
```

## Quick Start
- Open `index.html` directly in any browser (or use VS Code **Live Server**).
- To update content, GitHub repository links for each project, or metrics, edit **`js/data.js`** only.
- Note: Interactive charts inside the Case Study modals are clearly marked as **Interactive Conceptual Demos (Illustrative)** — replace the sample arrays in `js/animations.js` (`renderProjectDemo`) once you want to display exact notebook outputs.

## Free Deployment (60 Seconds)
1. **GitHub Pages:** Push the folder contents to a repository, go to **Settings → Pages → Deploy from branch (`main` / root)**.
2. **Netlify Drop:** Drag and drop the unzipped folder onto `app.netlify.com/drop`.
3. **Vercel:** Import the GitHub repo and deploy as a static site (no build command needed).
