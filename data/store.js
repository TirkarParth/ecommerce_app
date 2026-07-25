const products = [
  {
    id: 1,
    name: 'Aurora Wireless Headphones',
    price: 149,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    description: 'Soft foam cushions, 30-hour battery, and clear everyday sound for commute or focus.',
    stock: 24,
  },
  {
    id: 2,
    name: 'Nord Desk Lamp',
    price: 79,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
    description: 'Warm adjustable light with a matte aluminum arm for late-night reading.',
    stock: 40,
  },
  {
    id: 3,
    name: 'Trail Runner Sneakers',
    price: 118,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    description: 'Lightweight grip soles and breathable knit upper for city miles.',
    stock: 18,
  },
  {
    id: 4,
    name: 'Ceramic Pour-Over Set',
    price: 54,
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    description: 'Hand-glazed dripper and mug for a quieter morning coffee ritual.',
    stock: 32,
  },
  {
    id: 5,
    name: 'Canvas Weekender Bag',
    price: 96,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    description: 'Water-resistant canvas with leather straps — weekend ready.',
    stock: 15,
  },
  {
    id: 6,
    name: 'Portable Bluetooth Speaker',
    price: 89,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80',
    description: 'Pocket-sized sound with waterproof shell for parks and kitchens.',
    stock: 27,
  },
  {
    id: 7,
    name: 'Linen Throw Blanket',
    price: 64,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&q=80',
    description: 'Stone-washed linen that softens with every wash.',
    stock: 22,
  },
  {
    id: 8,
    name: 'Cast Iron Skillet 10"',
    price: 72,
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
    description: 'Pre-seasoned pan that moves from stove to oven without fuss.',
    stock: 20,
  },
];

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

const orders = [
  {
    id: 1,
    userId: 1,
    items: [{ productId: 1, quantity: 1, price: 149 }],
    total: 149,
    status: 'paid',
    createdAt: '2026-07-01T10:00:00.000Z',
  },
  {
    id: 2,
    userId: 2,
    items: [{ productId: 3, quantity: 1, price: 118 }],
    total: 118,
    status: 'shipped',
    createdAt: '2026-07-10T14:30:00.000Z',
  },
];

// Simple in-memory carts keyed by session/cart id
const carts = {};

function nextId(list) {
  return list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

module.exports = {
  products,
  users,
  orders,
  carts,
  nextId,
};
