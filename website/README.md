# GlassWave Download Website

Premium React, TypeScript, Tailwind CSS, and Framer Motion landing page for downloading GlassWave on Windows and macOS.

## Folder Structure

```txt
website/
  public/
    favicon.svg
    icons.svg
  src/
    assets/
      hero.png
    components/
      AmbientBackground.tsx
      DownloadSection.tsx
      FAQSection.tsx
      FeaturesSection.tsx
      Footer.tsx
      HeroSection.tsx
      HowItWorks.tsx
      MagneticButton.tsx
      Navigation.tsx
      PageLoader.tsx
      PreviewSection.tsx
      ProductInterface.tsx
      ProductStory.tsx
      Reveal.tsx
      ScrollProgress.tsx
      SoundfieldSection.tsx
    data/
      content.ts
    App.tsx
    index.css
    main.tsx
```

## Installation

```bash
cd website
npm install
```

## Local Development

```bash
npm run dev
```

The local site runs at the URL printed by Vite, usually `http://127.0.0.1:5173/`.

## Production Build

```bash
npm run build
```

The production output is written to `website/dist`.

## Preview Production Build

```bash
npm run preview
```

## Download Files

The buttons use these exact GitHub Release URLs:

```txt
https://github.com/UsmanovMahmudkhan/glasswave/releases/download/v0.1.0/product-windows-setup.exe
https://github.com/UsmanovMahmudkhan/glasswave/releases/download/v0.1.0/product-macos-arm64.dmg
```

The large installer binaries are hosted as GitHub Release assets instead of being committed to this website package. To update the downloads, upload replacement release assets and update `src/data/content.ts`.

## Deployment

Deploy the `website/dist` folder to any static host, including Netlify, Vercel, Cloudflare Pages, S3, or a traditional web server.

For most static hosts:

```bash
npm run build
```

Then set:

```txt
Publish directory: dist
Build command: npm run build
```

This repository also includes `netlify.toml` with those settings.
