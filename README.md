# The Second Wife

A React clone of [secondwifebites.com](https://www.secondwifebites.com/) — built with Vite + React (JavaScript only, no TypeScript).

## Features

- Same layout and branding as the original site
- Images loaded from secondwifebites.com when available
- Fallback images when originals are not found
- Responsive design with mobile menu
- Elegant serif/sans-serif typography

## Setup

```bash
# Install dependencies (if npm install had issues, try closing other apps first)
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Image Configuration

Edit `src/config.js` to update image URLs. The app tries to load images from the original site first; if they fail (404), it falls back to placeholder images.
