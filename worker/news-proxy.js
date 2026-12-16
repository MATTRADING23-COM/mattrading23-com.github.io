/*
 * MAT TRADING veri vekili (Cloudflare Worker, ücretsiz plan yeterli)
 *
 *  GET /news?q=<arama>&hl=tr|en   Google Haberler RSS -> JSON  {items:[{title,url,src,t}]}
 *  GET /chart?s=<sembol>&interval=<15m|30m|60m|1d|1wk|1mo>&range=<5d|60d|730d|10y|max>
 *                                  Yahoo Finance grafik verisi (BIST: THYAO.IS, forex: EURUSD=X, altın: GC=F)
 *
 * Tarayıcıdan bu kaynaklara doğrudan istek CORS yüzünden engellenir; vekil isteği sunucu
 * tarafında yapıp CORS başlığı ekler. Yalnızca ALLOWED_ORIGINS içindeki sitelere izin verir.
 * Yahoo ve Google Haberler resmi/ücretli bir API değildir; yoğun kullanımda sınırlama olabilir.
 */
const DEFAULT_ORIGINS = 'https://mattrading.pages.dev,https://mattrading23-com.github.io';

export default {
  async fetch(req, env) {
    const allowed = String(env.ALLOWED_ORIGINS || DEFAULT_ORIGINS).split(',').map(s => s.trim()).filter(Boolean);
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes('*') ? '*' : allowed.includes(origin) ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'GET') return json({ error: 'yalnızca GET' }, 405, cors);

    const u = new URL(req.url);
    try {
      if (u.pathname === '/news') {
        const q = (u.searchParams.get('q') || '').trim();
        const en = u.searchParams.get('hl') === 'en';
        if (!q || q.length > 300) return json({ error: 'q gerekli (en fazla 300 karakter)' }, 400, cors);
        const rss = `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:3d')}` +
          (en ? '&hl=en-US&gl=US&ceid=US:en' : '&hl=tr&gl=TR&ceid=TR:tr');
        const r = await fetch(rss, { headers: { 'User-Agent': 'Mozilla/5.0' }, cf: { cacheTtl: 300, cacheEverything: true } });
        if (!r.ok) return json({ error: 'Google Haberler HTTP ' + r.status }, 502, cors);
        const xml = await r.text();
        const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 40).map(m => {
          const tag = t => { const x = m[1].match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return x ? decode(x[1]) : ''; };
          return { title: tag('title'), url: tag('link'), src: tag('source'), t: Date.parse(tag('pubDate')) || 0 };
        });
        return json({ items }, 200, cors, 300);
      }

      if (u.pathname === '/chart') {
        const s = u.searchParams.get('s') || '';
        const iv = u.searchParams.get('interval') || '1d';
        const rg = u.searchParams.get('range') || '1y';
        if (!/^[A-Za-z0-9.=^-]{1,20}$/.test(s) || !/^\w{1,5}$/.test(iv) || !/^\w{1,5}$/.test(rg))
          return json({ error: 'geçersiz parametre' }, 400, cors);
        const y = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?interval=${iv}&range=${rg}&includePrePost=false`;
        const ttl = /m$/.test(iv) ? 30 : 300;
        const r = await fetch(y, { headers: { 'User-Agent': 'Mozilla/5.0' }, cf: { cacheTtl: ttl, cacheEverything: true } });
        return new Response(await r.text(), {
          status: r.status,
          headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': `public, max-age=${ttl}` },
        });
      }

      return json({ ok: true, endpoints: ['/news?q=&hl=', '/chart?s=&interval=&range='] }, 200, cors);
    } catch (e) {
      return json({ error: String(e && e.message || e) }, 502, cors);
    }
  },
};

function json(o, status, headers, maxAge = 0) {
  return new Response(JSON.stringify(o), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': `public, max-age=${maxAge}` },
  });
}

function decode(s) {
  return s.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
    .trim();
}
