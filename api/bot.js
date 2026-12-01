// Vercel Serverless API Bridge -> Contabo VPS WhatsApp Bot (PM2 :3010)
// Evita Mixed Content (HTTPS -> HTTP) y mantiene el BOT_API_TOKEN seguro en el servidor.

const BOT_API_URL = (process.env.BOT_API_URL || 'http://77.216.162.154:3010').replace(/^\uFEFF/, '').trim().replace(/\/+$/, '');
const BOT_API_TOKEN = (process.env.BOT_API_TOKEN || '').replace(/^\uFEFF/, '').trim();

const ALLOWED_ACTIONS = {
  status: { method: 'GET', path: '/status' },
  connect: { method: 'POST', path: '/connect' },
  disconnect: { method: 'POST', path: '/disconnect' },
  lists: { method: 'POST', path: '/lists' },
  automations: { method: 'POST', path: '/automations' },
  enqueue: { method: 'POST', path: '/campaigns/enqueue' },
  stop: { method: 'POST', path: '/campaigns/stop' },
  send_one: { method: 'POST', path: '/send-one' }
};

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (!BOT_API_URL || !BOT_API_TOKEN) {
    return res.status(500).json({ ok: false, error: 'Missing BOT_API_URL or BOT_API_TOKEN in Vercel env' });
  }

  try {
    const body =
      req.method === 'POST'
        ? typeof req.body === 'string'
          ? JSON.parse(req.body || '{}')
          : req.body || {}
        : {};

    const action = (req.query && req.query.action) || body.action || 'status';
    const route = ALLOWED_ACTIONS[action];
    if (!route) {
      return res.status(400).json({ ok: false, error: `Unknown bot action: ${action}` });
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);

    try {
      const fetchOpts = {
        method: route.method,
        headers: {
          'x-bot-token': BOT_API_TOKEN,
          'Content-Type': 'application/json'
        },
        signal: controller.signal
      };
      if (route.method === 'POST') {
        fetchOpts.body = JSON.stringify(body);
      }

      const upstream = await fetch(`${BOT_API_URL}${route.path}`, fetchOpts);
      const text = await upstream.text();
      let data;
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = { ok: false, raw: text };
      }
      return res.status(upstream.status).json(data);
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    console.error('[api/bot] error:', err);
    return res.status(502).json({
      ok: false,
      error: err.name === 'AbortError' ? 'Tiempo de espera agotado conectando al Bot VPS.' : (err.message || 'Bot VPS unreachable')
    });
  }
};
