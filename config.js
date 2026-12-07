// Pythia settings. Edit this file, commit, and the site updates.
window.PYTHIA_CONFIG = {
  walletConnectProjectId: 'b2c7f1fef248da9fd487d1bef7ef419b',
  // Perp markets shown in the market picker (must exist on Hyperliquid)
  markets: ['HYPE', 'BTC', 'ETH', 'SOL'],

  // Social links in the footer
  x: 'https://x.com/usePythia',          // e.g. 'https://x.com/PythiaHQ'
  telegram: 'https://t.me/usePythia',    // e.g. 'https://t.me/pythia_community'

  // Optional: Elysium JSON-RPC URL, used to read a wallet's native HYPE balance
  elysiumRpc: '',

  // Headlines pinned on the chart and listed on the News page
  newsUrl: 'news.json',

  // Hyperliquid endpoints (mainnet). Use api.hyperliquid-testnet.xyz for testnet.
  hlApi: 'https://api.hyperliquid.xyz',
  hlWs: 'wss://api.hyperliquid.xyz/ws'
};
