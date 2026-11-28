import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSiteContent } from '../content/siteContent';

const STORAGE_KEY = 'hoc-cart-v1';
const WHATSAPP_NUMBER = '5491130515801';

const MERIENDA_CAFES = new Set([
  'Espresso',
  'Americano',
  'Cortado',
  'Café con Leche',
  'Cappuccino',
]);

export function parsePrice(priceStr) {
  if (typeof priceStr === 'number') return priceStr;
  const n = Number(String(priceStr || '').replace(/\D/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function formatARS(amount) {
  return `$${Math.round(amount).toLocaleString('es-AR')}`;
}

/* Clasifica un ítem del menú para el cálculo automático de promos */
function getItemKind(item) {
  const cat = item.categoryId || '';
  const meta = (item.meta || '').toLowerCase();
  if (cat === 'clasicas') {
    return meta.includes('especial') ? 'especial' : 'clasica';
  }
  if (cat === 'rellenas') return 'rellena';
  if (cat === 'deluxe-brookie') {
    return meta.includes('deluxe') ? 'deluxe' : 'brookie';
  }
  if (cat === 'cafes-bebidas') {
    return MERIENDA_CAFES.has(item.name) ? 'cafe-merienda' : 'bebida';
  }
  return 'other';
}

/* Calcula subtotal, promos aplicadas automáticamente y total final */
export function calculateCartPricing(items) {
  const subtotal = items.reduce((sum, it) => sum + it.unitPrice * it.qty, 0);

  // Expandimos unidades elegibles por tipo para armar combos óptimos
  const pool = {
    clasica: [],
    especial: [],
    rellena: [],
    deluxe: [],
    cafeMerienda: [],
  };

  items.forEach((it) => {
    const kind = getItemKind(it);
    for (let i = 0; i < it.qty; i += 1) {
      if (kind === 'clasica') pool.clasica.push(it.unitPrice);
      else if (kind === 'especial') pool.especial.push(it.unitPrice);
      else if (kind === 'rellena') pool.rellena.push(it.unitPrice);
      else if (kind === 'deluxe') pool.deluxe.push(it.unitPrice);
      else if (kind === 'cafe-merienda') pool.cafeMerienda.push(it.unitPrice);
    }
  });

  // Ordenamos cafés de mayor a menor precio para maximizar ahorro en Promo Merienda
  pool.cafeMerienda.sort((a, b) => b - a);

  const promos = [];

  // 1) Combo Deluxe: 4 cookies deluxe por $32.300 (normal $34.000 -> -$1.700)
  while (pool.deluxe.length >= 4) {
    const taken = pool.deluxe.splice(0, 4);
    const regular = taken.reduce((a, b) => a + b, 0);
    const discount = regular - 32300;
    if (discount > 0) {
      promos.push({ id: 'combo-deluxe', label: 'Combo Deluxe (x4)', discount });
    }
  }

  // 2) Combo Relleno: 6 cookies rellenas por $42.700 (normal $45.000 -> -$2.300)
  while (pool.rellena.length >= 6) {
    const taken = pool.rellena.splice(0, 6);
    const regular = taken.reduce((a, b) => a + b, 0);
    const discount = regular - 42700;
    if (discount > 0) {
      promos.push({ id: 'combo-relleno', label: 'Combo Relleno (x6)', discount });
    }
  }

  // 3) Combo Mix: 3 clásicas + 3 rellenas por $37.000 (normal $39.000 -> -$2.000)
  while (pool.clasica.length >= 3 && pool.rellena.length >= 3) {
    const cTaken = pool.clasica.splice(0, 3);
    const rTaken = pool.rellena.splice(0, 3);
    const regular = cTaken.reduce((a, b) => a + b, 0) + rTaken.reduce((a, b) => a + b, 0);
    const discount = regular - 37000;
    if (discount > 0) {
      promos.push({ id: 'combo-mix', label: 'Combo Mix (3 clásicas + 3 rellenas)', discount });
    }
  }

  // 4) Combo Clásico: 6 clásicas (hasta 1 especial incluida) por $32.300
  while (pool.clasica.length + Math.min(1, pool.especial.length) >= 6) {
    let regular = 0;
    let needed = 6;
    if (pool.especial.length > 0) {
      regular += pool.especial.shift();
      needed -= 1;
    }
    const cTaken = pool.clasica.splice(0, needed);
    regular += cTaken.reduce((a, b) => a + b, 0);
    const discount = regular - 32300;
    if (discount > 0) {
      promos.push({ id: 'combo-clasico', label: 'Combo Clásico (x6)', discount });
    }
  }

  // 5) Promo Merienda (Café clásico + Cookie restante)
  const meriendaTargets = [
    { key: 'deluxe', comboPrice: 11500, label: 'Promo Merienda (Café + Deluxe)' },
    { key: 'rellena', comboPrice: 10500, label: 'Promo Merienda (Café + Rellena)' },
    { key: 'especial', comboPrice: 9500, label: 'Promo Merienda (Café + Clásica Especial)' },
    { key: 'clasica', comboPrice: 8500, label: 'Promo Merienda (Café + Clásica)' },
  ];

  while (pool.cafeMerienda.length > 0) {
    const cafePrice = pool.cafeMerienda[0];
    const match = meriendaTargets.find((t) => pool[t.key].length > 0);
    if (!match) break;
    const cookiePrice = pool[match.key][0];
    const discount = cafePrice + cookiePrice - match.comboPrice;
    if (discount > 0) {
      pool.cafeMerienda.shift();
      pool[match.key].shift();
      promos.push({ id: `merienda-${match.key}`, label: match.label, discount });
    } else {
      break;
    }
  }

  // Agrupamos promos repetidas para mostrar limpio (ej: "Combo Clásico (x6) ×2")
  const groupedPromos = [];
  promos.forEach((p) => {
    const existing = groupedPromos.find((g) => g.label === p.label);
    if (existing) {
      existing.count += 1;
      existing.discount += p.discount;
    } else {
      groupedPromos.push({ ...p, count: 1 });
    }
  });

  const totalDiscount = groupedPromos.reduce((sum, p) => sum + p.discount, 0);
  const total = Math.max(0, subtotal - totalDiscount);

  return {
    subtotal,
    promos: groupedPromos,
    totalDiscount,
    total,
  };
}

export function buildWhatsAppOrderUrl({ items, pricing, deliveryType, address, dayLabel, paymentMethod, notes }) {
  const lines = [
    '¡Hola Haus of Cookies! Quiero hacer el siguiente pedido:',
    '',
    '*Productos:*',
    ...items.map((it) => `• ${it.qty}x ${it.name} (${formatARS(it.unitPrice * it.qty)})`),
    '',
    `*Subtotal:* ${formatARS(pricing.subtotal)}`,
  ];

  if (pricing.promos.length > 0) {
    lines.push('*Promos aplicadas:*');
    pricing.promos.forEach((p) => {
      const suffix = p.count > 1 ? ` ×${p.count}` : '';
      lines.push(`• ${p.label}${suffix}: -${formatARS(p.discount)}`);
    });
  }

  lines.push(`*Total:* ${formatARS(pricing.total)}`);
  lines.push('');
  lines.push(`*Entrega:* ${deliveryType === 'delivery' ? 'Delivery' : 'Retiro en local (Sánchez de Bustamante 511, Almagro)'}`);
  if (deliveryType === 'delivery' && address.trim()) {
    lines.push(`*Dirección:* ${address.trim()}`);
  }
  lines.push(`*Día:* ${dayLabel}`);
  lines.push(`*Forma de pago:* ${paymentMethod}`);
  if (notes && notes.trim()) {
    lines.push(`*Notas:* ${notes.trim()}`);
  }

  return `https://wa.me/${getSiteContent().WHATSAPP_DIGITS || WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const addItem = useCallback((item, category, qty = 1) => {
    const id = `${category?.id || 'item'}::${item.name}`;
    const unitPrice = parsePrice(item.price);
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.id === id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [
        ...prev,
        {
          id,
          name: item.name,
          price: item.price,
          unitPrice,
          meta: item.meta || '',
          description: item.description || '',
          image: item.image || category?.image || '',
          categoryId: category?.id || '',
          categoryTitle: category?.title || '',
          qty,
        },
      ];
    });
  }, []);

  const updateQty = useCallback((id, delta) => {
    setItems((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const replaceItems = useCallback((list) => setItems(Array.isArray(list) ? list : []), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const totalCount = useMemo(() => items.reduce((s, it) => s + it.qty, 0), [items]);
  const pricing = useMemo(() => calculateCartPricing(items), [items]);

  const value = useMemo(
    () => ({
      items,
      totalCount,
      pricing,
      isOpen,
      openCart,
      closeCart,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      replaceItems,
    }),
    [items, totalCount, pricing, isOpen, openCart, closeCart, addItem, updateQty, removeItem, clearCart, replaceItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
