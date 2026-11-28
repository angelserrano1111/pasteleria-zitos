export const THEME_OPTIONS = {
  naranja: {
    id: 'naranja',
    label: 'Clásico Naranja',
    logo: '/logo-naranja.png',
    primary: '#F26522',
    primaryHover: '#D95416',
    softBg: '#FFF3EC',
    borderAccent: '#F8B28E',
    badgeBg: '#FFE7D9',
    badgeText: '#B8410B',
  },
  rosa: {
    id: 'rosa',
    label: 'Krispy Rosa',
    logo: '/logo-rosa.png',
    primary: '#E94E89',
    primaryHover: '#D13B74',
    softBg: '#FFF0F6',
    borderAccent: '#F5A5C3',
    badgeBg: '#FCE2ED',
    badgeText: '#A82659',
  },
  turquesa: {
    id: 'turquesa',
    label: 'Turquesa Gourmet',
    logo: '/logo-turquesa.png',
    primary: '#1FA396',
    primaryHover: '#17887D',
    softBg: '#EDFBF9',
    borderAccent: '#8EDBD3',
    badgeBg: '#D8F5F1',
    badgeText: '#116B62',
  },
};

export const PAYMENT_METHODS = [
  'Pago Móvil',
  'Efectivo $',
  'Zelle',
  'Punto de Venta',
  'Efectivo Bs',
];

export const INITIAL_PRODUCTS = [
  { id: 'p1', name: 'Dona Glaseada Clásica', category: 'Donas', priceUsd: 1.5, stock: 38, minStock: 12, unit: 'und', emoji: '🍩' },
  { id: 'p2', name: 'Dona Chocolate & Chispas', category: 'Donas', priceUsd: 2.0, stock: 24, minStock: 10, unit: 'und', emoji: '🍫' },
  { id: 'p3', name: 'Dona Rellena de Arequipe', category: 'Donas', priceUsd: 2.25, stock: 8, minStock: 10, unit: 'und', emoji: '🍯' },
  { id: 'p4', name: 'Dona Fresa Krispy', category: 'Donas', priceUsd: 2.0, stock: 19, minStock: 10, unit: 'und', emoji: '🍓' },
  { id: 'p5', name: 'Caja ZITOS x6 Surtidas', category: 'Combos', priceUsd: 10.0, stock: 14, minStock: 5, unit: 'caja', emoji: '🎁' },
  { id: 'p6', name: 'Caja ZITOS x12 Fiesta', category: 'Combos', priceUsd: 18.5, stock: 6, minStock: 4, unit: 'caja', emoji: '🎉' },
  { id: 'p7', name: 'Porción Torta Tres Leches', category: 'Tortas y Postres', priceUsd: 3.5, stock: 11, minStock: 5, unit: 'porción', emoji: '🍰' },
  { id: 'p8', name: 'Porción Torta Chocolate', category: 'Tortas y Postres', priceUsd: 3.75, stock: 4, minStock: 5, unit: 'porción', emoji: '🎂' },
  { id: 'p9', name: 'Rol de Canela Glaseado', category: 'Tortas y Postres', priceUsd: 2.5, stock: 16, minStock: 6, unit: 'und', emoji: '🥐' },
  { id: 'p10', name: 'Café Latte / Marrón Grande', category: 'Bebidas', priceUsd: 2.0, stock: 45, minStock: 15, unit: 'vaso', emoji: '☕' },
  { id: 'p11', name: 'Frappe de Oreo o Fresa', category: 'Bebidas', priceUsd: 3.5, stock: 22, minStock: 8, unit: 'vaso', emoji: '🥤' },
  { id: 'p12', name: 'Combo Merienda (2 Donas + Café)', category: 'Combos', priceUsd: 4.75, stock: 20, minStock: 6, unit: 'combo', emoji: '✨' },
];

export const INITIAL_SUPPLIES = [
  { id: 's1', name: 'Harina de Trigo Pastelera', stock: 32, minStock: 15, unit: 'kg', costUsd: 1.4, supplier: 'Distribuidora Central' },
  { id: 's2', name: 'Azúcar Pulverizada (Nevazúcar)', stock: 9, minStock: 10, unit: 'kg', costUsd: 1.8, supplier: 'Insumos Dulces VE' },
  { id: 's3', name: 'Chocolate Cobertura Oscuro', stock: 14, minStock: 8, unit: 'kg', costUsd: 7.5, supplier: 'Cacao Miranda' },
  { id: 's4', name: 'Arequipe / Dulce de Leche', stock: 6, minStock: 8, unit: 'kg', costUsd: 4.2, supplier: 'Lácteos del Sur' },
  { id: 's5', name: 'Aceite Vegetal (Freído)', stock: 28, minStock: 12, unit: 'L', costUsd: 2.3, supplier: 'Distribuidora Central' },
  { id: 's6', name: 'Cajas Personalizadas ZITOS x6', stock: 85, minStock: 40, unit: 'und', costUsd: 0.45, supplier: 'Empaques Express' },
  { id: 's7', name: 'Cajas Personalizadas ZITOS x12', stock: 25, minStock: 30, unit: 'und', costUsd: 0.75, supplier: 'Empaques Express' },
  { id: 's8', name: 'Café Molido Gourmet', stock: 7, minStock: 4, unit: 'kg', costUsd: 9.0, supplier: 'Tostadora Andina' },
];

export const INITIAL_SALES = [
  {
    id: 'V-1042',
    time: '09:15 AM',
    customer: 'María González',
    orderType: 'Retiro en tienda',
    paymentMethod: 'Pago Móvil',
    totalUsd: 12.0,
    items: [
      { name: 'Caja ZITOS x6 Surtidas', qty: 1, priceUsd: 10.0 },
      { name: 'Café Latte / Marrón Grande', qty: 1, priceUsd: 2.0 },
    ],
  },
  {
    id: 'V-1043',
    time: '10:08 AM',
    customer: 'Cliente Mostrador',
    orderType: 'Retiro en tienda',
    paymentMethod: 'Efectivo $',
    totalUsd: 4.75,
    items: [
      { name: 'Combo Merienda (2 Donas + Café)', qty: 1, priceUsd: 4.75 },
    ],
  },
  {
    id: 'V-1044',
    time: '10:52 AM',
    customer: 'Carlos Mendoza',
    orderType: 'Delivery',
    paymentMethod: 'Zelle',
    totalUsd: 22.25,
    items: [
      { name: 'Caja ZITOS x12 Fiesta', qty: 1, priceUsd: 18.5 },
      { name: 'Porción Torta Chocolate', qty: 1, priceUsd: 3.75 },
    ],
  },
  {
    id: 'V-1045',
    time: '11:30 AM',
    customer: 'Valentina Pérez',
    orderType: 'Retiro en tienda',
    paymentMethod: 'Punto de Venta',
    totalUsd: 7.0,
    items: [
      { name: 'Porción Torta Tres Leches', qty: 2, priceUsd: 3.5 },
    ],
  },
];

export const INITIAL_EXPENSES = [
  { id: 'E-01', date: 'Hoy, 07:30 AM', concept: 'Compra de fresas y crema de leche fresca', category: 'Insumos', amountUsd: 18.5, method: 'Efectivo $' },
  { id: 'E-02', date: 'Hoy, 08:15 AM', concept: 'Recarga de gas y bolsa de hielo', category: 'Operación', amountUsd: 9.0, method: 'Pago Móvil' },
  { id: 'E-03', date: 'Ayer', concept: 'Reposición cajas x6 y servilletas', category: 'Empaques', amountUsd: 24.0, method: 'Zelle' },
];

export const INITIAL_CUSTOMERS = [
  { id: 'c1', name: 'María González', phone: '0414-555-0182', ordersCount: 12, totalSpentUsd: 148.5, favorite: 'Caja x6 Surtidas', lastOrder: 'Hoy' },
  { id: 'c2', name: 'Carlos Mendoza', phone: '0412-555-0934', ordersCount: 7, totalSpentUsd: 112.0, favorite: 'Caja x12 Fiesta', lastOrder: 'Hoy' },
  { id: 'c3', name: 'Valentina Pérez', phone: '0424-555-2211', ordersCount: 9, totalSpentUsd: 84.25, favorite: 'Torta Tres Leches', lastOrder: 'Hoy' },
  { id: 'c4', name: 'Andrés Ramírez', phone: '0414-555-7740', ordersCount: 5, totalSpentUsd: 65.0, favorite: 'Dona Arequipe', lastOrder: 'Hace 2 días' },
];

export const INITIAL_SPECIAL_ORDERS = [
  { id: 'ENC-21', customer: 'Sofía Herrera', phone: '0412-555-4410', detail: 'Torta personalizada ZITOS 2kg + 12 Donas glaseadas', deliveryDate: 'Hoy, 4:30 PM', totalUsd: 42.0, paidUsd: 21.0, status: 'En Horno' },
  { id: 'ENC-22', customer: 'Oficina Corporativa Alfa', phone: '0414-555-8812', detail: '3 Cajas x12 surtidas + 15 Cafés', deliveryDate: 'Mañana, 9:00 AM', totalUsd: 78.0, paidUsd: 78.0, status: 'Pendiente' },
  { id: 'ENC-23', customer: 'María González', phone: '0414-555-0182', detail: 'Caja x6 Donas temáticas cumpleaños', deliveryDate: 'Hoy, 2:00 PM', totalUsd: 14.0, paidUsd: 14.0, status: 'Listo para Retirar' },
];

export const INITIAL_STAFF = [
  { id: 'st1', name: 'Camila Rojas', role: 'Maestra Pastelera', avatar: '👩‍🍳', schedule: { Lun: 'Mañana', Mar: 'Mañana', Mie: 'Mañana', Jue: 'Mañana', Vie: 'Mañana', Sab: 'Completo', Dom: 'Libre' } },
  { id: 'st2', name: 'Luis Castillo', role: 'Hornero & Glaseado', avatar: '🧑‍🍳', schedule: { Lun: 'Mañana', Mar: 'Mañana', Mie: 'Libre', Jue: 'Tarde', Vie: 'Tarde', Sab: 'Completo', Dom: 'Mañana' } },
  { id: 'st3', name: 'Daniela Morales', role: 'Caja & Atención', avatar: '💁‍♀️', schedule: { Lun: 'Tarde', Mar: 'Tarde', Mie: 'Tarde', Jue: 'Mañana', Vie: 'Tarde', Sab: 'Tarde', Dom: 'Mañana' } },
  { id: 'st4', name: 'José Gregorio', role: 'Barista & Delivery', avatar: '🛵', schedule: { Lun: 'Libre', Mar: 'Tarde', Mie: 'Tarde', Jue: 'Tarde', Vie: 'Completo', Sab: 'Tarde', Dom: 'Tarde' } },
];
