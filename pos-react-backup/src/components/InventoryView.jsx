import { useState } from 'react';
import { Minus, Plus, Search } from 'lucide-react';

export default function InventoryView({
  theme,
  products,
  supplies,
  onAdjustProduct,
  onAdjustSupply,
  onAddProduct,
}) {
  const [tab, setTab] = useState('vitrina');
  const [query, setQuery] = useState('');
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState('Donas');
  const [newPrice, setNewPrice] = useState('2.00');
  const [newStock, setNewStock] = useState('12');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddProduct({
      name: newName.trim(),
      category: newCat,
      priceUsd: parseFloat(newPrice) || 1.5,
      stock: parseInt(newStock, 10) || 10,
    });
    setNewName('');
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
  const filteredSupplies = supplies.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex rounded-xl border border-[#EADFD2] bg-white p-1 shadow-2xs">
          <button
            onClick={() => setTab('vitrina')}
            style={tab === 'vitrina' ? { backgroundColor: theme.primary, color: '#fff' } : {}}
            className="rounded-lg px-4 py-1.5 text-xs font-bold text-[#3B2017] transition cursor-pointer"
          >
            Vitrina / Productos ({products.length})
          </button>
          <button
            onClick={() => setTab('insumos')}
            style={tab === 'insumos' ? { backgroundColor: theme.primary, color: '#fff' } : {}}
            className="rounded-lg px-4 py-1.5 text-xs font-bold text-[#3B2017] transition cursor-pointer"
          >
            Insumos / Materia Prima ({supplies.length})
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-[#8A7065]" />
          <input
            type="text"
            placeholder="Buscar producto o insumo..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-[#EADFD2] bg-white py-2 pr-3 pl-9 text-xs font-medium text-[#3B2017]"
          />
        </div>
      </div>

      {tab === 'vitrina' && (
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-1 gap-3 rounded-2xl border border-[#EADFD2] bg-white p-4 shadow-xs sm:grid-cols-5"
        >
          <input
            type="text"
            placeholder="Nuevo producto (ej: Dona Oreo)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="rounded-xl border border-[#E6D7C5] bg-[#FFFDF9] px-3 py-2 text-xs sm:col-span-2"
          />
          <select
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            className="rounded-xl border border-[#E6D7C5] bg-[#FFFDF9] px-3 py-2 text-xs"
          >
            <option>Donas</option>
            <option>Combos</option>
            <option>Tortas y Postres</option>
            <option>Bebidas</option>
          </select>
          <div className="flex gap-2">
            <input
              type="number"
              step="0.25"
              min="0.5"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="$"
              className="w-1/2 rounded-xl border border-[#E6D7C5] bg-[#FFFDF9] px-2.5 py-2 text-xs"
            />
            <input
              type="number"
              min="1"
              value={newStock}
              onChange={(e) => setNewStock(e.target.value)}
              placeholder="Stock"
              className="w-1/2 rounded-xl border border-[#E6D7C5] bg-[#FFFDF9] px-2.5 py-2 text-xs"
            />
          </div>
          <button
            type="submit"
            style={{ backgroundColor: theme.primary }}
            className="rounded-xl px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:opacity-90 cursor-pointer"
          >
            + Agregar a Vitrina
          </button>
        </form>
      )}

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#EADFD2] bg-white p-5 shadow-xs">
        {tab === 'vitrina' ? (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F2E9DE] text-xs uppercase text-[#8A7065]">
                <th className="pb-3">Producto</th>
                <th className="pb-3">Categoría</th>
                <th className="pb-3">Precio ($)</th>
                <th className="pb-3">Estado</th>
                <th className="pb-3 text-right">Stock Rápido</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7F0E8]">
              {filteredProducts.map((p) => {
                const low = p.stock <= p.minStock;
                return (
                  <tr key={p.id} className="hover:bg-[#FFF9F2]">
                    <td className="py-3 font-bold text-[#3B2017]">
                      <span className="mr-2">{p.emoji}</span>
                      {p.name}
                    </td>
                    <td className="py-3 text-xs text-[#7D6357]">{p.category}</td>
                    <td className="py-3 font-semibold">${p.priceUsd.toFixed(2)}</td>
                    <td className="py-3">
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                          p.stock === 0
                            ? 'bg-rose-100 text-rose-800'
                            : low
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {p.stock === 0 ? 'Agotado' : low ? 'Stock Bajo' : 'Óptimo'}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onAdjustProduct(p.id, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E6D7C5] bg-white cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-12 text-center font-bold">
                          {p.stock} {p.unit}
                        </span>
                        <button
                          onClick={() => onAdjustProduct(p.id, 5)}
                          className="flex h-7 items-center justify-center rounded-lg border border-[#E6D7C5] bg-white px-2 text-xs font-bold cursor-pointer"
                        >
                          <Plus className="mr-0.5 h-3 w-3" /> 5
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F2E9DE] text-xs uppercase text-[#8A7065]">
                <th className="pb-3">Insumo</th>
                <th className="pb-3">Proveedor</th>
                <th className="pb-3">Costo Ref.</th>
                <th className="pb-3">Estado</th>
                <th className="pb-3 text-right">Existencia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7F0E8]">
              {filteredSupplies.map((s) => {
                const low = s.stock <= s.minStock;
                return (
                  <tr key={s.id} className="hover:bg-[#FFF9F2]">
                    <td className="py-3 font-bold text-[#3B2017]">{s.name}</td>
                    <td className="py-3 text-xs text-[#7D6357]">{s.supplier}</td>
                    <td className="py-3 font-semibold">${s.costUsd.toFixed(2)} / {s.unit}</td>
                    <td className="py-3">
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                          low ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {low ? 'Reponer' : 'Óptimo'}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onAdjustSupply(s.id, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E6D7C5] bg-white cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-16 text-center font-bold">
                          {s.stock} {s.unit}
                        </span>
                        <button
                          onClick={() => onAdjustSupply(s.id, 5)}
                          className="flex h-7 items-center justify-center rounded-lg border border-[#E6D7C5] bg-white px-2 text-xs font-bold cursor-pointer"
                        >
                          <Plus className="mr-0.5 h-3 w-3" /> 5
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
