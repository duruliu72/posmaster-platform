export type ProductStatus = 'active' | 'draft' | 'archived';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  updatedAt: string; // ISO date
}

export const categories = ['Coffee', 'Tea', 'Bakery', 'Snacks', 'Beverages', 'Merchandise'] as const;

const names: Record<(typeof categories)[number], string[]> = {
  Coffee: ['Arabica Beans 1kg', 'Espresso Blend 500g', 'Cold Brew Pack', 'Decaf Roast 250g', 'Single Origin Ethiopia', 'House Blend 1kg', 'Colombian Supremo', 'French Roast 500g'],
  Tea: ['Green Sencha', 'Earl Grey 100g', 'Chamomile Blossom', 'Masala Chai Mix', 'Jasmine Pearls', 'Peppermint Leaf', 'Rooibos Vanilla'],
  Bakery: ['Butter Croissant', 'Blueberry Muffin', 'Cinnamon Roll', 'Sourdough Loaf', 'Almond Biscotti', 'Banana Bread Slice', 'Chocolate Danish'],
  Snacks: ['Sea Salt Chips', 'Trail Mix 200g', 'Granola Bar', 'Dark Chocolate Bar', 'Roasted Almonds', 'Oat Cookies'],
  Beverages: ['Sparkling Water', 'Fresh Orange Juice', 'Iced Lemon Tea', 'Oat Milk 1L', 'Coconut Water', 'Kombucha Ginger'],
  Merchandise: ['Ceramic Mug', 'Travel Tumbler', 'Pour-Over Kit', 'Tote Bag', 'Hand Grinder', 'Gift Card $25'],
};

// Deterministic pseudo-random so the demo data is stable between reloads.
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function build(): Product[] {
  const rand = rng(42);
  const list: Product[] = [];
  let n = 1;
  for (let round = 0; round < 3; round++) {
    for (const cat of categories) {
      for (const base of names[cat]) {
        const r = rand();
        const status: ProductStatus = r < 0.75 ? 'active' : r < 0.9 ? 'draft' : 'archived';
        const day = new Date(2026, 11, 9 - Math.floor(rand() * 120));
        list.push({
          id: `p${n}`,
          sku: `${cat.slice(0, 3).toUpperCase()}-${String(1000 + n)}`,
          name: round === 0 ? base : `${base} ${['', 'Large', 'Family Pack'][round]}`,
          category: cat,
          price: Math.round((2 + rand() * (cat === 'Merchandise' ? 60 : 25)) * 100) / 100,
          stock: rand() < 0.1 ? 0 : Math.floor(rand() * 240),
          status,
          updatedAt: day.toISOString().slice(0, 10),
        });
        n++;
      }
    }
  }
  return list;
}

export const products: Product[] = build();
