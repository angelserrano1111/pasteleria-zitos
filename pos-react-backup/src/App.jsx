import { useState, useEffect } from 'react';
import {
  Store,
  LayoutDashboard,
  Boxes,
  CircleDollarSign,
  Palette,
  ExternalLink,
  Sparkles,
  Database
} from 'lucide-react';
import {
  THEME_OPTIONS,
  INITIAL_PRODUCTS,
  INITIAL_SUPPLIES,
  INITIAL_SALES,
  INITIAL_EXPENSES,
  INITIAL_CUSTOMERS,
  INITIAL_SPECIAL_ORDERS,
  INITIAL_STAFF,
} from './data/initialData';
import DashboardView from './components/DashboardView';
import PosView from './components/PosView';
import InventoryView from './components/InventoryView';

export default function App() {
  const [activeTab, setActiveTab] = useState('pos'); // 'pos' | 'dashboard' | 'inventory'
  const [currentThemeKey, setCurrentThemeKey] = useState('rosa'); // default to Krispy Rosa
  const [exchangeRate, setExchangeRate] = useState(62.5); // Tasa BCV / Paralelo Bs/$
  
  // App state
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('zitos_pos_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [supplies, setSupplies] = useState(() => {
    const saved = localStorage.getItem('zitos_pos_supplies');
    return saved ? JSON.parse(saved) : INITIAL_SUPPLIES;
  });
  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('zitos_pos_sales');
    return saved ? JSON.parse(saved) : INITIAL_SALES;
  });
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('zitos_pos_expenses');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('zitos_pos_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });
  const [specialOrders, setSpecialOrders] = useState(() => {
    const saved = localStorage.getItem('zitos_pos_special_orders');
    return saved ? JSON.parse(saved) : INITIAL_SPECIAL_ORDERS;
  });
  const [staff] = useState(INITIAL_STAFF);

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('zitos_pos_products', JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem('zitos_pos_supplies', JSON.stringify(supplies));
  }, [supplies]);
  useEffect(() => {
    localStorage.setItem('zitos_pos_sales', JSON.stringify(sales));
  }, [sales]);
  useEffect(() => {
    localStorage.setItem('zitos_pos_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const theme = THEME_OPTIONS[currentThemeKey] || THEME_OPTIONS.rosa;

  // Handlers
  const handleCompleteSale = (saleData) => {
    const newSale = {
      ...saleData,
      id: `V-${1040 + sales.length + 1}`,
      time: new Date().toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' }),
    };

    // Deduct stock
    setProducts((prev) =>
      prev.map((prod) => {
        const itemSold = saleData.items.find((it) => it.id === prod.id || it.name === prod.name);
        if (itemSold) {
          return { ...prod, stock: Math.max(0, prod.stock - itemSold.qty) };
        }
        return prod;
      })
    );

    setSales((prev) => [newSale, ...prev]);
  };

  const handleAdjustProduct = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p))
    );
  };

  const handleAdjustSupply = (id, delta) => {
    setSupplies((prev) =>
      prev.map((s) => (s.id === id ? { ...s, stock: Math.max(0, s.stock + delta) } : s))
    );
  };

  const handleAddProduct = (newProduct) => {
    const created = {
      ...newProduct,
      id: `p-${Date.now()}`,
      minStock: 8,
      unit: 'und',
      emoji: '🧁',
    };
    setProducts((prev) => [created, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm font-bold text-lg"
              style={{ backgroundColor: theme.primary }}
            >
              Z
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-slate-900">ZITOS</span>
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                >
                  Sistema POS & Admin
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Pastelería & Dulcería Artesanal</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('pos')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'pos'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Caja / POS</span>
            </button>

            <button
              onClick={() => setActiveTab('inventory')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'inventory'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Boxes className="w-4 h-4" />
              <span>Inventario</span>
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Finanzas</span>
            </button>
          </nav>

          {/* Controls: Tasa de cambio & Selector de Paleta */}
          <div className="flex items-center gap-3">
            {/* Tasa del día */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-xs">
              <CircleDollarSign className="w-4 h-4 text-emerald-600" />
              <span className="text-slate-500">Tasa:</span>
              <span className="font-bold font-mono text-slate-900">Bs. {exchangeRate.toFixed(2)}</span>
            </div>

            {/* Selector de Tema */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
              <Palette className="w-3.5 h-3.5 text-slate-400 ml-1" />
              {Object.keys(THEME_OPTIONS).map((key) => (
                <button
                  key={key}
                  onClick={() => setCurrentThemeKey(key)}
                  title={THEME_OPTIONS[key].label}
                  className={`w-6 h-6 rounded-md transition-transform flex items-center justify-center ${
                    currentThemeKey === key ? 'ring-2 ring-slate-800 scale-105' : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: THEME_OPTIONS[key].primary }}
                />
              ))}
            </div>
          </div>

        </div>
      </header>

      {/* Main Content View */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        {activeTab === 'pos' && (
          <PosView
            theme={theme}
            rate={exchangeRate}
            products={products}
            customers={customers}
            onCompleteSale={handleCompleteSale}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryView
            theme={theme}
            products={products}
            supplies={supplies}
            onAdjustProduct={handleAdjustProduct}
            onAdjustSupply={handleAdjustSupply}
            onAddProduct={handleAddProduct}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            theme={theme}
            rate={exchangeRate}
            sales={sales}
            expenses={expenses}
            products={products}
            supplies={supplies}
            specialOrders={specialOrders}
            staff={staff}
            onNavigate={(target) => setActiveTab(target)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-3 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Zitos Pastelería & Dulcería © 2026 — Preparado para Supabase & Vercel</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Base de Datos: Modo Híbrido (LocalStorage / Supabase Ready)
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
