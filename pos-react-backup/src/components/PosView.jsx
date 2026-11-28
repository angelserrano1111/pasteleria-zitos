import { useState } from 'react';
import { CheckCircle2, Minus, Plus, Receipt, ShoppingCart, Trash2 } from 'lucide-react';
import { PAYMENT_METHODS } from '../data/initialData';

export default function PosView({ theme, rate, products, customers, onCompleteSale }) {
  const [category, setCategory] = useState('Todos');
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('Cliente Mostrador');
  const [orderType, setOrderType] = useState('Retiro en tienda');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [lastReceipt, setLastReceipt] = useState(null);

  const categories = ['Todos', 'Donas', 'Combos', 'Tortas y Postres', 'Bebidas'];
  const filtered =
    category === 'Todos' ? products : products.filter((p) => p.category === category);

  const addToCart = (product) => {
    if (product.stock <= 0) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const prod = products.find((p) => p.id === id);
          const next = item.qty + delta;
          if (next <= 0) return null;
          if (prod && next > prod.stock) return item;
          return { ...item, qty: next };
        })
        .filter(Boolean)
    );
  };

  const totalUsd = cart.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);
  const totalBs = totalUsd * rate;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const sale = onCompleteSale({
      customer: customerName,
      orderType,
      paymentMethod,
      totalUsd,
      items: cart.map((c) => ({ id: c.id, name: c.name, qty: c.qty, priceUsd: c.priceUsd })),
    });
    setLastReceipt(sale);
    setCart([]);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Left: Catalog */}
      <div className="space-y-4 lg:col-span-2">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={
                  active
                    ? { backgroundColor: theme.primary, color: '#FFFFFF' }
                    : { backgroundColor: '#FFFFFF', color: '#3B2017' }
                }
                className="rounded-xl border border-[#EADFD2] px-4 py-2 text-xs font-bold shadow-2xs transition hover:opacity-90 cursor-pointer"
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => {
            const outOfStock = product.stock <= 0;
            return (
              <button
                key={product.id}
                disabled={outOfStock}
                onClick={() => addToCart(product)}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-4 text-left shadow-xs transition ${
                  outOfStock
                    ? 'cursor-not-allowed border-stone-200 opacity-50'
                    : 'cursor-pointer border-[#EADFD2] hover:-translate-y-0.5 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF6EB] text-2xl">
                    {product.emoji}
                  </span>
                  <span
                    className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                      product.stock <= product.minStock
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    Disp: {product.stock}
                  </span>
                </div>

                <div className="mt-3">
                  <p className="text-xs font-medium text-[#8A7065]">{product.category}</p>
                  <h4 className="font-bold text-[#3B2017] leading-snug">{product.name}</h4>
                </div>

                <div className="mt-3 flex items-baseline justify-between border-t border-[#F6EFE6] pt-2.5">
                  <span className="font-display text-lg font-bold" style={{ color: theme.primary }}>
                    ${product.priceUsd.toFixed(2)}
                  </span>
                  <span className="text-xs font-semibold text-[#7D6357]">
                    Bs. {(product.priceUsd * rate).toFixed(2)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Ticket */}
      <div className="flex h-fit flex-col rounded-2xl border border-[#EADFD2] bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#F2E9DE] pb-3">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" style={{ color: theme.primary }} />
            <h3 className="font-display text-lg font-bold text-[#3B2017]">Pedido Actual</h3>
          </div>
          {cart.length > 0 && (
            <button
              onClick={() => setCart([])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Vaciar
            </button>
          )}
        </div>

        {/* Cart Items */}
        <div className="my-4 max-h-64 space-y-2.5 overflow-y-auto pr-1">
          {cart.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E6D7C5] bg-[#FFFDF9] p-6 text-center text-xs text-[#8A7065]">
              Toca cualquier producto del catálogo para agregarlo al pedido.
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl bg-[#FFF9F3] p-2.5"
              >
                <div className="min-w-0 pr-2">
                  <p className="truncate text-xs font-bold text-[#3B2017]">{item.name}</p>
                  <p className="text-[11px] text-[#7D6357]">
                    ${item.priceUsd.toFixed(2)} c/u
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="flex h-6 w-6 items-center justify-center rounded-lg border border-[#E6D7C5] bg-white text-[#3B2017] cursor-pointer"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-lg border border-[#E6D7C5] bg-white text-[#3B2017] cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Details */}
        <div className="space-y-3 border-t border-[#F2E9DE] pt-3 text-xs">
          <div>
            <label className="mb-1 block font-bold text-[#6B5349]">Cliente</label>
            <select
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full rounded-xl border border-[#E6D7C5] bg-[#FFFDF9] px-3 py-2 font-medium text-[#3B2017]"
            >
              <option value="Cliente Mostrador">Cliente Mostrador</option>
              {customers.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block font-bold text-[#6B5349]">Modalidad</label>
              <select
                value={orderType}
                onChange={(e) => setOrderType(e.target.value)}
                className="w-full rounded-xl border border-[#E6D7C5] bg-[#FFFDF9] px-2.5 py-2 font-medium text-[#3B2017]"
              >
                <option>Retiro en tienda</option>
                <option>Delivery</option>
                <option>Consumo local</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-bold text-[#6B5349]">Método de Pago</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-xl border border-[#E6D7C5] bg-[#FFFDF9] px-2.5 py-2 font-medium text-[#3B2017]"
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Totals */}
        <div className="mt-4 rounded-xl bg-[#FFF6EB] p-3.5">
          <div className="flex items-center justify-between text-sm font-bold text-[#3B2017]">
            <span>Total USD</span>
            <span className="font-display text-xl" style={{ color: theme.primary }}>
              ${totalUsd.toFixed(2)}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between text-xs font-semibold text-[#7D6357]">
            <span>Total Bolívares (Tasa {rate.toFixed(2)})</span>
            <span>Bs. {totalBs.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        </div>

        <button
          disabled={cart.length === 0}
          onClick={handleCheckout}
          style={{ backgroundColor: cart.length ? theme.primary : '#D6CBC0' }}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95 cursor-pointer disabled:cursor-not-allowed"
        >
          <Receipt className="h-4 w-4" /> Cobrar y Descontar Inventario
        </button>

        {lastReceipt && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
            <div className="flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ¡Venta {lastReceipt.id} registrada!
            </div>
            <p className="mt-1">
              {lastReceipt.customer} · {lastReceipt.paymentMethod} ·{' '}
              <strong>${lastReceipt.totalUsd.toFixed(2)}</strong>
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-700">
              Inventario y finanzas actualizados en tiempo real.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
