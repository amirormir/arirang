# ARIRANG — BTS Tierlist & Rating App

A premium, Awwwards-quality React SPA for ranking and rating the 14 tracks of BTS's **ARIRANG** album (March 20, 2026).

## Features

- **Tierlist** — Drag & drop tracks into S/A/B/C/D/F tiers with smooth animations
- **Notes** — Rate each track out of 10 with star ratings and automatic album average
- **Decorative panels** — Ambient orbs, vertical Korean typography, animated marquee text
- **Dark theme** — Premium noir/vermillon palette with Inter typography

## Tech Stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for animations
- [@dnd-kit](https://dndkit.com/) for drag & drop

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ (LTS recommended)
- npm (included with Node.js)

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/Amirormir/arirang.git
   cd arirang/app/arirangpeach-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the dev server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

4. **Build for production**

   ```bash
   npm run build
   ```

   The output will be in the `dist/` folder.

5. **Preview the production build**

   ```bash
   npm run preview
   ```

## Project Structure

```
app/arirangpeach-app/
├── index.html          # Entry HTML
├── src/
│   ├── main.jsx        # React entry point
│   ├── App.jsx         # Main layout, decorative panels, marquee
│   ├── Header.jsx      # Logo, kicker, tab navigation
│   ├── TierList.jsx    # Drag & drop tierlist (S/A/B/C/D/F)
│   ├── RatingView.jsx  # Star ratings + average calculator
│   ├── data.js         # Tracklist data (14 tracks)
│   ├── index.css       # Tailwind config, theme tokens, animations
│   └── image/          # Logo and assets
├── vite.config.js
└── package.json
```

## License

This project is for personal/educational use. BTS and ARIRANG are trademarks of BIGHIT MUSIC / HYBE.
