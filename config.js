// Pythia settings. Edit this file, commit, and the site updates.
window.PYTHIA_CONFIG = {
  walletConnectProjectId: 'b2c7f1fef248da9fd487d1bef7ef419b',

  // Social links in the footer
  x: 'https://x.com/usePythia',          // e.g. 'https://x.com/PythiaHQ'
  telegram: 'https://t.me/usePythia',    // e.g. 'https://t.me/pythia_community'

  // Official $PYTHIA contract on Robinhood Chain. Leave empty to show "Coming soon".
  pythiaToken: '0x60F16835f539140d24b0e081CdBd634eF4144AcA',

  // Optional: Robinhood Chain JSON-RPC URL (e.g. an Alchemy endpoint).
  // Empty uses the public RPC https://rpc.mainnet.chain.robinhood.com
  robinhoodRpc: '',

  // GeckoTerminal / DexScreener network ids for Robinhood Chain
  geckoNetwork: 'robinhood',
  dexscreenerChain: 'robinhood',

  // Logo for tokenized stocks, by ticker. {SYMBOL} is replaced with e.g. NVDA.
  // Empty uses https://financialmodelingprep.com/image-stock/{SYMBOL}.png
  stockLogoUrl: '',

  // Headlines pinned on the chart and listed on the News page
  newsUrl: 'news.json'
};
