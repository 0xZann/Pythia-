# Pythia

Perp trading for Elysium. A static website (no build step) with a home page, a perp terminal, swap, portfolio and news.

## What is live

| Page | Data |
|---|---|
| Trade | **Live** from Hyperliquid: prices, candles, order book, trades, funding, open interest (REST + WebSocket) |
| Portfolio | **Live** for a connected wallet: account value, positions, spot balances, fills, value history |
| News | **Live** trending coins from CoinGecko, biggest movers from Hyperliquid, headlines from `news.json` |
| Trade · Elysium mode | **Live** from GeckoTerminal: all Elysium tokens (top and new pools), candles, liquidity, volume, recent trades |
| Swap | **Preview** — quotes use live CoinGecko prices; swapping is disabled until an Elysium DEX router is connected |
| Placing orders | **Live** on HyperCore: market, limit, reduce only, TP/SL, leverage, cancel, close. Signed in the browser with a one-time approved trading key (cannot withdraw) |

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

## Trading

- First order: the wallet signs once to approve a Pythia trading key. The key lives only in that browser, can place and cancel orders, and **cannot withdraw**. Users can revoke it on Hyperliquid (Settings → API).
- **Test first:** set `hlNetwork: 'testnet'` in `config.js`, get test USDC from the Hyperliquid testnet faucet, place a few small orders, then switch back to `'mainnet'`.
- Minimum order value on Hyperliquid is $10. Market orders use a 5% price limit.

## Swap

Swaps on Elysium are routed by the 0x Swap API (chain 99901) through `/api/swap`, so the API key never reaches the browser.

1. Get a free API key at https://dashboard.0x.org
2. Vercel → your project → Settings → Environment Variables → add `ZEROX_API_KEY`
3. Optional fee: add `SWAP_FEE_BPS` (e.g. `20` = 0.2%) and `SWAP_FEE_RECIPIENT` (your wallet)
4. Redeploy

The token list comes from the top Elysium pools on GeckoTerminal. The wallet is switched to Elysium (or the network is added) before each swap.

## News

`/api/news` is a Vercel function that collects headlines from CoinDesk, Cointelegraph, Decrypt, The Block and Blockworks every 5 minutes and tags them by coin. Headlines show on the News page and as pins on the chart. Add your own in `news.json` for anything the feeds miss.

## Clean URLs

Pages live at `/home`, `/trade`, `/swap`, `/portfolio` and `/news`. On Vercel this works through `vercel.json` (included). Old links like `/#trade` still work and are redirected.

## Settings

Edit `config.js`: markets, X and Telegram links, optional Elysium RPC, and the Hyperliquid endpoints.

## Adding headlines to the chart

Add items to `news.json` (format in `news.example.json`). Each headline is pinned to the candle that was open at its `time` (UTC, ISO 8601) for the matching `coin`.
