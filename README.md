# Pythia

Perp trading for Elysium. A static website (no build step) with a home page, a perp terminal, swap, portfolio and news.

## What is live

| Page | Data |
|---|---|
| Trade | **Live** from Hyperliquid: prices, candles, order book, trades, funding, open interest (REST + WebSocket) |
| Portfolio | **Live** for a connected wallet: account value, positions, spot balances, fills, value history |
| News | **Live** trending coins from CoinGecko, biggest movers from Hyperliquid, headlines from `news.json` |
| Swap | **Preview** — quotes and balances are simulated until an Elysium DEX router is connected |
| Placing orders | **Not enabled yet** — order signing for HyperCore is the next step |

If the live APIs cannot be reached, the site falls back to demo data automatically.

## Run it

**GitHub Codespaces:** Code → Codespaces → Create codespace. The site starts on port 3000 and opens in a preview.

**Locally:**
```bash
python3 -m http.server 3000
# open http://localhost:3000
```

## Put it online (GitHub Pages)

1. Create a new repository and upload all files in this folder (keep the `.github` and `.devcontainer` folders).
2. Repository → Settings → Pages → Source: **GitHub Actions**.
3. Push to `main`. The site is published at `https://<username>.github.io/<repo>/`.

## Settings

Edit `config.js`: markets, X and Telegram links, optional Elysium RPC, and the Hyperliquid endpoints.

## Adding headlines to the chart

Add items to `news.json` (format in `news.example.json`). Each headline is pinned to the candle that was open at its `time` (UTC, ISO 8601) for the matching `coin`.
