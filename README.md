# Nightowl AI — v4 / Cinematic product landing

Independent informational landing in Spanish with English product labels. No external runtime dependencies or wallet integration. The workspace explorer is a conceptual interface, not a live AI service.

Local preview: `python -m http.server 8787 --bind 127.0.0.1 --directory public`. Open http://127.0.0.1:8787.

Render Static Site: unchanged `render.yaml`. Build: `node --check public/main.js`. Publish directory: `public`.

Edit `public/config.json` for the verified token mint, ticker, network, buy URL and HTTPS social links. The CA is displayed in full and copyable when its Solana format is valid. Syntactic validation does not establish authenticity. If the CA or buy URL is missing or invalid, Buy-in opens the official Token Center.

The six original premium WebP images already in the repository are used directly. They retain their source dimensions (1254 × 1254 or 1536 × 1024), not native 4K. No image crops or placeholder loader. CSS motion respects reduced-motion preferences.

Sources: https://nightowl.com/landing/ and https://nightowl.com/token-center. Launch App: https://app.nightowl.com/owl-ai1-. This is not an official Nightowl AI, Inc. website.
