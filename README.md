# Pythia

Trading on Robinhood Chain. A static website (no build step) with a home page, a spot trading terminal, swap, portfolio and news.

## What is live

| Page | Data |
|---|---|
| Trade | **Live** from GeckoTerminal: Robinhood Chain tokens (top and new pools), candles, liquidity, volume, recent trades, with news pinned to the chart. Buying and selling goes through Swap |
| Swap | **Live** on Robinhood Chain (chain 4663), routed through `/api/swap`. Gas is paid in ETH |
| Portfolio | **Live** for a connected wallet: token balances on Robinhood Chain and recent swaps |
| News | **Live** trending pools on Robinhood Chain from GeckoTerminal, biggest movers, headlines from `news.json` and `/api/news` |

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

## Wallet connection (WalletConnect)

1. Go to https://cloud.reown.com and create a project (free).
2. Copy the **Project ID** into `walletConnectProjectId` in `config.js`.
3. In the Reown dashboard, add your domain (e.g. `pythia-trade.vercel.app`) to the allowed domains.
4. Commit and push. The Connect wallet button now opens the WalletConnect modal (QR code, mobile wallets and browser extensions).

## Swap

Swaps on Robinhood Chain are routed by the 0x Swap API (chain 4663) through `/api/swap`, so the API key never reaches the browser. Check that your swap provider supports Robinhood Chain; set `SWAP_CHAIN_ID` only if you need a different chain id.

1. Get a free API key at https://dashboard.0x.org
2. Vercel → your project → Settings → Environment Variables → add `ZEROX_API_KEY`
3. Optional fee: add `SWAP_FEE_BPS` (e.g. `20` = 0.2%) and `SWAP_FEE_RECIPIENT` (your wallet)
4. Redeploy

The token list comes from the top Robinhood Chain pools on GeckoTerminal. The wallet is switched to Robinhood Chain (or the network is added) before each swap.

## News

`/api/news` is a Vercel function that collects headlines from CoinDesk, Cointelegraph, Decrypt, The Block and Blockworks every 5 minutes and tags them by coin. Headlines show on the News page and as pins on the chart. Add your own in `news.json` for anything the feeds miss.

## Clean URLs

Pages live at `/home`, `/trade`, `/swap`, `/portfolio` and `/news`. On Vercel this works through `vercel.json` (included). Old links like `/#trade` still work and are redirected.

## Settings

Edit `config.js`: X and Telegram links, the official `$PYTHIA` contract (empty shows "Coming soon"), and an optional Robinhood Chain RPC.

## Adding headlines to the chart

Add items to `news.json` (format in `news.example.json`). Each headline is pinned to the candle that was open at its `time` (UTC, ISO 8601) for the matching `coin`.
