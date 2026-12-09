# Bird Shooter – 2D HTML5 Physics Slingshot Game

**Bird Shooter** is a mobile-ready, responsive 2D HTML5 physics slingshot game built with React, TypeScript, Tailwind CSS, Matter.js, and procedural Web Audio synthesis. No external image or audio assets are required—all sprites, animations, backgrounds, particle effects, and sound effects are rendered cleanly in code.

## Key Features

- **60 Handcrafted Levels + Endless Mode**: Progressive difficulty across Wood, Ice, Stone, Steel Armor, Bouncy Mushrooms, Moving Platforms, Explosive TNT, and 6 Boss Battles, followed by endless procedural sectors (Level 61+).
- **4 Playable Bird Abilities**:
  - **Pip** (Balanced Standard)
  - **Dash** (Tap mid-air for supersonic speed boost)
  - **Trio** (Tap mid-air to split into 3 birds)
  - **Kaboom** (Tap mid-air for explosive shockwave)
- **Built-in Web Audio Engine**: Synthesized slingshot stretch, launch, glass shatter, wood/stone/metal impact, explosions, victory fanfare, and toggleable background music.
- **Mobile & Desktop Ready**: Auto-adjusting 16:9 HD canvas, touch drag & pinch/pan controls, optional auto-landscape fullscreen on mobile, and Progressive Web App (PWA) install support.
- **Persistent Progress**: Automatically saves unlocked levels, 1–3 star ratings, high scores, and user audio/gameplay settings in `localStorage`.

---

## Quick Start (Local Development)

**Requirements:** Node.js 18+ and npm

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build production files (`dist/`):
   ```bash
   npm run build
   ```

---

## Customization Guide

### 1. Monetization / Banner Ads (Optional)
A top 320x50 ad banner slot is already built into the layout and disabled by default:
1. Open `public/ad-banner.html` and paste your 320x50 ad network script inside `<body>`.
2. Open `src/components/AdBanner.tsx` and change `ENABLE_TOP_AD_BANNER` from `false` to `true`.

### 2. Title, SEO & Domain
- Update `<title>`, meta descriptions, and OpenGraph tags in `index.html`.
- Replace `https://yourdomain.com/` with your live URL in `public/sitemap.xml` and `public/robots.txt`.
- Customize app name/colors in `vite.config.ts` (PWA manifest) and `metadata.json`.

---

## Deployment

You can deploy this project in seconds on **Vercel**, **Netlify**, or any static web host:

- **Vercel / Netlify:** Connect the repository or run `npm run build` and deploy. Configuration files (`vercel.json` and `netlify.toml`) are already included.
- **Shared Hosting / cPanel:** Run `npm run build` and upload the contents of the generated `dist/` folder to your `public_html` directory.
