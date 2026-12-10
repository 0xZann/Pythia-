// Vercel serverless function: GET /api/news
// Pulls crypto headlines from public RSS feeds, tags them with coins and marks the ones
// relevant to Robinhood Chain (rh: true), caches 5 minutes.
const FEEDS = [
  ['CoinDesk', 'https://www.coindesk.com/arc/outboundfeeds/rss/'],
  ['Cointelegraph', 'https://cointelegraph.com/rss'],
  ['Decrypt', 'https://decrypt.co/feed'],
  ['The Block', 'https://www.theblock.co/rss.xml'],
  ['Blockworks', 'https://blockworks.co/feed'],
  ['Google News', 'https://news.google.com/rss/search?q=%22Robinhood%20Chain%22%20OR%20%22Robinhood%22%20tokenized%20OR%20%22stock%20tokens%22&hl=en-US&gl=US&ceid=US:en']
];
const COINS = {
  BTC: /\b(bitcoin|btc)\b/i,
  ETH: /\b(ethereum|ether|eth)\b/i,
  SOL: /\b(solana|sol)\b/i
};
// Headlines about Robinhood Chain and what trades on it
const RH = /robinhood|tokeni[sz]|stock tokens?|tokenized (stocks?|equit)|real[- ]world assets?|\bRWAs?\b|arbitrum/i;
const clean = s => String(s || '')
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&#039;|&apos;/g, "'")
  .trim();
const tag = (xml, name) => { const m = xml.match(new RegExp('<' + name + '[^>]*>([\\s\\S]*?)</' + name + '>', 'i')); return m ? clean(m[1]) : ''; };

async function readFeed([source, url]) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: { 'user-agent': 'PythiaNews/1.0' } });
    if (!r.ok) return [];
    const xml = await r.text();
    return xml.split(/<item[\s>]/i).slice(1).map(chunk => {
      let title = tag(chunk, 'title');
      const pub = tag(chunk, 'source');
      if (pub && title.endsWith(' - ' + pub)) title = title.slice(0, -(pub.length + 3));
      const link = tag(chunk, 'link') || (chunk.match(/<link[^>]*href="([^"]+)"/i) || [])[1] || '';
      const date = tag(chunk, 'pubDate') || tag(chunk, 'dc:date') || tag(chunk, 'published');
      const time = new Date(date || Date.now()).toISOString();
      const text = title + ' ' + tag(chunk, 'description').slice(0, 300);
      const coins = Object.keys(COINS).filter(c => COINS[c].test(text));
      return { time, title, url: link, source: pub || source, coins, rh: RH.test(text) };
    }).filter(n => n.title);
  } catch { return []; } finally { clearTimeout(timer); }
}

module.exports = async (req, res) => {
  const lists = await Promise.all(FEEDS.map(readFeed));
  const seen = new Set();
  const items = lists.flat()
    .filter(n => { const k = n.title.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => Date.parse(b.time) - Date.parse(a.time))
    .slice(0, 120);
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=900');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).json(items);
};
