import {
  AlertTriangle,
  ArrowUpRight,
  Clock,
  DollarSign,
  PackageCheck,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';

export default function DashboardView({
  theme,
  rate,
  sales,
  expenses,
  products,
  supplies,
  specialOrders,
  staff,
  onNavigate,
}) {
  const totalSalesUsd = sales.reduce((acc, s) => acc + s.totalUsd, 0);
  const totalExpensesUsd = expenses.reduce((acc, e) => acc + e.amountUsd, 0);
  const avgTicketUsd = sales.length ? totalSalesUsd / sales.length : 0;

  const lowProducts = products.filter((p) => p.stock <= p.minStock);
  const lowSupplies = supplies.filter((s) => s.stock <= s.minStock);
  const lowAlerts = [
    ...lowProducts.map((p) => ({ id: p.id, name: p.name, qty: `${p.stock} ${p.unit}`, type: 'Vitrina' })),
    ...lowSupplies.map((s) => ({ id: s.id, name: s.name, qty: `${s.stock} ${s.unit}`, type: 'Insumo' })),
  ];

  const byMethod = sales.reduce((acc, s) => {
    acc[s.paymentMethod] = (acc[s.paymentMethod] || 0) + s.totalUsd;
    return acc;
  }, {});

  const fmtBs = (usd) =>
    (usd * rate).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Ventas de Hoy"
          value={`$${totalSalesUsd.toFixed(2)}`}
          sub={`Bs. ${fmtBs(totalSalesUsd)}`}
          icon={DollarSign}
          theme={theme}
          accent
        />
        <KpiCard
          title="Pedidos Registrados"
          value={sales.length}
          sub={`Ticket prom. $${avgTicketUsd.toFixed(2)}`}
          icon={ShoppingBag}
          theme={theme}
        />
        <KpiCard
          title="Balance Neto Estimado"
          value={`$${(totalSalesUsd - totalExpensesUsd).toFixed(2)}`}
          sub={`Gastos: $${totalExpensesUsd.toFixed(2)}`}
          icon={TrendingUp}
          theme={theme}
        />
        <KpiCard
          title="Alertas de Inventario"
          value={lowAlerts.length}
          sub={`${lowProducts.length} vitrina · ${lowSupplies.length} insumos`}
          icon={AlertTriangle}
          theme={theme}
          warning={lowAlerts.length > 0}
        />
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Sales */}
        <div className="rounded-2xl border border-[#EADFD2] bg-white p-5 shadow-xs lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-[#3B2017]">Últimas Ventas del Día</h3>
              <p className="text-xs text-[#7D6357]">Actualizado automáticamente desde Caja / POS</p>
            </div>
            <button
              onClick={() => onNavigate('pos')}
              style={{ backgroundColor: theme.primary }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-90 cursor-pointer"
            >
              Nueva Venta <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#F2E9DE] text-xs uppercase text-[#8A7065]">
                  <th className="pb-2.5 font-semibold">Ticket</th>
                  <th className="pb-2.5 font-semibold">Cliente</th>
                  <th className="pb-2.5 font-semibold">Método</th>
                  <th className="pb-2.5 font-semibold text-right">Total ($)</th>
                  <th className="pb-2.5 font-semibold text-right">Total (Bs.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F0E8]">
                {sales.slice(0, 6).map((sale) => (
                  <tr key={sale.id} className="hover:bg-[#FFF9F2]">
                    <td className="py-3 font-semibold text-[#3B2017]">
                      {sale.id}
                      <span className="block text-[11px] font-normal text-[#8A7065]">{sale.time}</span>
                    </td>
                    <td className="py-3">
                      <span className="font-medium text-[#3B2017]">{sale.customer}</span>
                      <span className="block text-[11px] text-[#8A7065]">
                        {sale.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
                      </span>
                    </td>
                    <td className="py-3">
                      <span
                        style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                        className="inline-block rounded-lg px-2.5 py-1 text-xs font-semibold"
                      >
                        {sale.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3 text-right font-bold text-[#3B2017]">
                      ${sale.totalUsd.toFixed(2)}
                    </td>
                    <td className="py-3 text-right text-xs font-medium text-[#7D6357]">
                      Bs. {fmtBs(sale.totalUsd)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Alerts + Payment Breakdown */}
        <div className="space-y-6">
          {/* Payment Methods */}
          <div className="rounded-2xl border border-[#EADFD2] bg-white p-5 shadow-xs">
            <h3 className="font-display text-lg font-bold text-[#3B2017]">Ingresos por Método</h3>
            <p className="mb-4 text-xs text-[#7D6357]">Distribución de pagos recibidos hoy</p>
            <div className="space-y-3">
              {Object.entries(byMethod).map(([method, amt]) => {
                const pct = totalSalesUsd ? Math.round((amt / totalSalesUsd) * 100) : 0;
                return (
                  <div key={method}>
                    <div className="mb-1 flex justify-between text-xs font-semibold">
                      <span className="text-[#3B2017]">{method}</span>
                      <span className="text-[#7D6357]">
                        ${amt.toFixed(2)} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3E9DD]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: theme.primary }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="rounded-2xl border border-[#EADFD2] bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#3B2017]">Reposición Urgente</h3>
              <button
                onClick={() => onNavigate('inventory')}
                className="text-xs font-semibold underline cursor-pointer"
                style={{ color: theme.primary }}
              >
                Ir a Inventario
              </button>
            </div>
            {lowAlerts.length === 0 ? (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
                <PackageCheck className="h-4 w-4" /> Todo el stock está en niveles óptimos.
              </div>
            ) : (
              <div className="space-y-2">
                {lowAlerts.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#3B2017]">{item.name}</span>
                      <span className="ml-2 rounded bg-amber-200/70 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                        {item.type}
                      </span>
                    </div>
                    <span className="font-bold text-amber-800">{item.qty}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Pending Custom Orders & Today's Shift */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#EADFD2] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#3B2017]">Encargos Próximos</h3>
            <button
              onClick={() => onNavigate('customers')}
              className="text-xs font-semibold underline cursor-pointer"
              style={{ color: theme.primary }}
            >
              Ver todos
            </button>
          </div>
          <div className="space-y-2.5">
            {specialOrders.map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between rounded-xl border border-[#F2E9DE] bg-[#FFFDF9] p-3"
              >
                <div>
                  <p className="text-sm font-bold text-[#3B2017]">
                    {o.customer} <span className="text-xs font-normal text-[#8A7065]">· {o.deliveryDate}</span>
                  </p>
                  <p className="text-xs text-[#6B5349]">{o.detail}</p>
                </div>
                <span
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                    o.status === 'Listo para Retirar'
                      ? 'bg-emerald-100 text-emerald-800'
                      : o.status === 'En Horno'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-stone-100 text-stone-700'
                  }`}
                >
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#EADFD2] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#3B2017]">Equipo en Turno</h3>
            <span className="inline-flex items-center gap-1 text-xs text-[#7D6357]">
              <Clock className="h-3.5 w-3.5" /> Horario de hoy
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {staff.map((person) => (
              <div
                key={person.id}
                className="flex items-center gap-3 rounded-xl border border-[#F2E9DE] bg-[#FFFDF9] p-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF2E6] text-xl">
                  {person.avatar}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#3B2017]">{person.name}</p>
                  <p className="truncate text-xs text-[#7D6357]">{person.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, sub, icon: Icon, theme, accent, warning }) {
  return (
    <div
      className="rounded-2xl border p-5 shadow-xs transition"
      style={{
        backgroundColor: accent ? theme.softBg : '#FFFFFF',
        borderColor: warning ? '#F59E0B' : accent ? theme.borderAccent : '#EADFD2',
      }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#7D6357]">{title}</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-[#3B2017]">{value}</p>
          <p className="mt-1 text-xs font-medium text-[#7D6357]">{sub}</p>
        </div>
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
          style={{ backgroundColor: warning ? '#D97706' : theme.primary }}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
