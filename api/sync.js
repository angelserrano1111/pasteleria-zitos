// Vercel Serverless API Bridge -> Contabo VPS Supabase Self-Hosted (schema: pasteleria)
// Evita Mixed Content (HTTPS -> HTTP) y mantiene la Service Role Key segura en el servidor.

const SUPABASE_URL = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const SCHEMA = process.env.SUPABASE_SCHEMA || process.env.VITE_SUPABASE_SCHEMA || 'pasteleria';

async function pgRest(path, options = {}) {
  const { method = 'GET', body, prefer } = options;
  const headers = {
    apikey: SERVICE_KEY,
    Authorization: `Bearer ${SERVICE_KEY}`,
    'Accept-Profile': SCHEMA,
    'Content-Profile': SCHEMA,
  };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (prefer) headers['Prefer'] = prefer;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }
  if (!res.ok) {
    throw new Error(`Supabase ${method} ${path} -> ${res.status}: ${typeof json === 'string' ? json : JSON.stringify(json)}`);
  }
  return json;
}

async function mirrorRelationalTables(payload) {
  const tasks = [];

  if (Array.isArray(payload.products) && payload.products.length > 0) {
    const uniqueCats = [...new Set(payload.products.map(p => String(p.category || 'Pasteles').trim()).filter(Boolean))];
    tasks.push((async () => {
      if (uniqueCats.length > 0) {
        await pgRest('categories?on_conflict=id', {
          method: 'POST',
          prefer: 'resolution=merge-duplicates,return=minimal',
          body: uniqueCats.map(c => ({ id: c, name: c })),
        });
      }
      const rows = payload.products.map(p => ({
        id: String(p.id),
        name: String(p.name || 'Producto'),
        category: String(p.category || 'Pasteles'),
        price_usd: Number(p.price ?? p.price_usd ?? 0),
        cost_usd: Number(p.cost ?? p.cost_usd ?? 0),
        stock: Number.isFinite(Number(p.stock)) ? Math.round(Number(p.stock)) : 0,
        badge: p.badge || null,
        description: p.desc || p.description || null,
        image_url: typeof p.image === 'string' && p.image.length < 500000 ? p.image : null,
        is_active: true,
      }));
      await pgRest('products?on_conflict=id', {
        method: 'POST',
        prefer: 'resolution=merge-duplicates,return=minimal',
        body: rows,
      });
    })());
  }

  if (Array.isArray(payload.customers) && payload.customers.length > 0) {
    const rows = payload.customers.map(c => ({
      id: String(c.id),
      name: String(c.name || 'Cliente'),
      ci: c.ci || null,
      phone: c.phone || null,
      orders_count: Number(c.ordersCount ?? c.orders_count ?? 0),
      total_spent_usd: Number(c.totalSpent ?? c.total_spent_usd ?? 0),
      last_order: c.lastOrder || c.last_order || null,
      notes: c.notes || null,
    }));
    tasks.push(
      pgRest('customers?on_conflict=id', {
        method: 'POST',
        prefer: 'resolution=merge-duplicates,return=minimal',
        body: rows,
      })
    );
  }

  if (Array.isArray(payload.expenses) && payload.expenses.length > 0) {
    const rows = payload.expenses.map(e => ({
      id: String(e.id),
      date: e.date || null,
      concept: String(e.desc || e.concept || 'Gasto'),
      category: String(e.category || 'Operativo'),
      amount_usd: Number(e.amount ?? e.amount_usd ?? 0),
      method: String(e.method || 'Efectivo'),
    }));
    tasks.push(
      pgRest('expenses?on_conflict=id', {
        method: 'POST',
        prefer: 'resolution=merge-duplicates,return=minimal',
        body: rows,
      })
    );
  }

  if (Array.isArray(payload.orders) && payload.orders.length > 0) {
    const rows = payload.orders.map(o => ({
      id: String(o.id),
      time: o.date || o.time || null,
      customer_name: String(o.customer || o.customer_name || 'Cliente'),
      order_type: String(o.status || o.order_type || 'new'),
      payment_method: String(o.paymentMethod || o.payment_method || 'Web / Caja'),
      total_usd: Number(o.total ?? o.total_usd ?? 0),
      items: Array.isArray(o.items) ? o.items : [],
    }));
    tasks.push(
      pgRest('sales?on_conflict=id', {
        method: 'POST',
        prefer: 'resolution=merge-duplicates,return=minimal',
        body: rows,
      })
    );
  }

  const results = await Promise.allSettled(tasks);
  return results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason?.message || String(r.reason));
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (!SUPABASE_URL || !SERVICE_KEY) {
    return res.status(500).json({ ok: false, error: 'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY' });
  }

  try {
    if (req.method === 'GET') {
      const scope = (req.query && req.query.scope) || 'public';

      if (scope === 'public') {
        const rows = await pgRest('app_state?key=eq.products&select=key,data,updated_at');
        if (Array.isArray(rows) && rows.length > 0 && Array.isArray(rows[0].data)) {
          return res.status(200).json({
            ok: true,
            schema: SCHEMA,
            products: rows[0].data,
            updatedAt: rows[0].updated_at,
            hasData: true,
          });
        }
        return res.status(200).json({ ok: true, schema: SCHEMA, products: null, hasData: false });
      }

      if (scope === 'admin') {
        const rows = await pgRest('app_state?select=key,data,updated_at');
        const state = {};
        let latest = null;
        for (const r of rows || []) {
          state[r.key] = r.data;
          if (!latest || r.updated_at > latest) latest = r.updated_at;
        }
        return res.status(200).json({
          ok: true,
          schema: SCHEMA,
          hasData: (rows || []).length > 0,
          updatedAt: latest,
          state,
        });
      }

      return res.status(400).json({ ok: false, error: 'Invalid scope' });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const { action } = body;

      if (action === 'save_admin_state') {
        const payload = body.payload || {};
        const allowedKeys = [
          'products', 'orders', 'expenses', 'employees', 'customers',
          'wallets', 'receivables', 'payroll', 'payrollHistory', 'rates', 'inventoryPin',
        ];
        const now = new Date().toISOString();
        const rows = [];
        for (const key of allowedKeys) {
          if (payload[key] !== undefined) {
            rows.push({ key, data: payload[key], updated_at: now });
          }
        }
        if (rows.length > 0) {
          await pgRest('app_state?on_conflict=key', {
            method: 'POST',
            prefer: 'resolution=merge-duplicates,return=minimal',
            body: rows,
          });
        }
        const mirrorWarnings = await mirrorRelationalTables(payload);
        return res.status(200).json({ ok: true, savedKeys: rows.map(r => r.key), updatedAt: now, mirrorWarnings });
      }

      if (action === 'place_order') {
        const order = body.order;
        const itemsOrdered = Array.isArray(body.itemsOrdered) ? body.itemsOrdered : [];
        if (!order || !order.id) {
          return res.status(400).json({ ok: false, error: 'Missing order' });
        }

        const existing = await pgRest('app_state?key=in.(orders,products)&select=key,data');
        const map = {};
        for (const r of existing || []) map[r.key] = r.data;

        const orders = Array.isArray(map.orders) ? map.orders : [];
        const products = Array.isArray(map.products) ? map.products : (Array.isArray(body.fallbackProducts) ? body.fallbackProducts : []);

        // Descontar stock en el catálogo compartido
        for (const ci of itemsOrdered) {
          const p = products.find(prod => String(prod.id) === String(ci.id));
          if (p) p.stock = Math.max(0, Number(p.stock || 0) - Number(ci.qty || 1));
        }

        orders.unshift(order);
        const now = new Date().toISOString();
        const upserts = [{ key: 'orders', data: orders, updated_at: now }];
        if (products.length > 0) {
          upserts.push({ key: 'products', data: products, updated_at: now });
        }

        await pgRest('app_state?on_conflict=key', {
          method: 'POST',
          prefer: 'resolution=merge-duplicates,return=minimal',
          body: upserts,
        });

        const mirrorWarnings = await mirrorRelationalTables({ orders: [order], products });
        return res.status(200).json({ ok: true, orderId: order.id, updatedAt: now, mirrorWarnings });
      }

      return res.status(400).json({ ok: false, error: 'Unknown action' });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('[api/sync] error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Internal error' });
  }
};
