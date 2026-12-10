// Vercel serverless function: GET /api/swap
// Proxies 0x Swap API (allowance-holder) for Robinhood Chain (chain 4663) so the API key stays on the server.
// Env vars (Vercel → Settings → Environment Variables):
//   ZEROX_API_KEY       required, free at https://dashboard.0x.org
//   SWAP_FEE_BPS        optional, e.g. 20 = 0.2% fee to you
//   SWAP_FEE_RECIPIENT  optional, your wallet address for that fee
//   SWAP_CHAIN_ID       optional, defaults to 4663 (Robinhood Chain mainnet)
const ADDR = /^0x[0-9a-fA-F]{40}$/;
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const key = process.env.ZEROX_API_KEY;
  if (!key) return res.status(503).json({ error: 'Swaps are not set up yet (missing ZEROX_API_KEY).' });
  const q = req.query || {};
  const mode = q.mode === 'quote' ? 'quote' : 'price';
  if (!ADDR.test(q.sellToken || '') || !ADDR.test(q.buyToken || '') || !/^\d+$/.test(q.sellAmount || '') || q.sellAmount === '0')
    return res.status(400).json({ error: 'Invalid swap request.' });
  if (q.taker && !ADDR.test(q.taker)) return res.status(400).json({ error: 'Invalid wallet address.' });
  if (mode === 'quote' && !q.taker) return res.status(400).json({ error: 'Connect a wallet to swap.' });
  const chainId = /^\d+$/.test(process.env.SWAP_CHAIN_ID || '') ? process.env.SWAP_CHAIN_ID : '4663';
  const p = new URLSearchParams({ chainId, sellToken: q.sellToken, buyToken: q.buyToken, sellAmount: q.sellAmount });
  if (q.taker) p.set('taker', q.taker);
  const slip = Math.min(5000, Math.max(1, parseInt(q.slippageBps || '50', 10) || 50));
  p.set('slippageBps', String(slip));
  const bps = parseInt(process.env.SWAP_FEE_BPS || '0', 10), rcp = process.env.SWAP_FEE_RECIPIENT || '';
  if (bps > 0 && bps <= 1000 && ADDR.test(rcp)) { p.set('swapFeeBps', String(bps)); p.set('swapFeeRecipient', rcp); p.set('swapFeeToken', q.buyToken); }
  try {
    const r = await fetch('https://api.0x.org/swap/allowance-holder/' + mode + '?' + p, {
      headers: { '0x-api-key': key, '0x-version': 'v2' }, signal: AbortSignal.timeout(10000)
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      const reason = (j.data && j.data.details && j.data.details[0] && j.data.details[0].reason) || j.message || j.name;
      return res.status(r.status).json({ error: reason ? String(reason) : 'Quote failed (' + r.status + ')' });
    }
    return res.status(200).json(j);
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach the swap router. Try again.' });
  }
};
