const express = require('express');
const { carts, products } = require('../data/store');
const { randomUUID } = require('crypto');

const router = express.Router();

function getOrCreateCart(cartId) {
  const id = cartId || randomUUID();
  if (!carts[id]) {
    carts[id] = { id, items: [] };
  }
  return carts[id];
}

function enrichCart(cart) {
  const items = cart.items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter(Boolean);

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  return { id: cart.id, items, subtotal, itemCount: items.reduce((n, i) => n + i.quantity, 0) };
}

router.post('/', (_req, res) => {
  const cart = getOrCreateCart();
  res.status(201).json(enrichCart(cart));
});

router.get('/:cartId', (req, res) => {
  const cart = carts[req.params.cartId];
  if (!cart) {
    return res.status(404).json({ error: 'Cart not found' });
  }
  res.json(enrichCart(cart));
});

router.post('/:cartId/items', (req, res) => {
  const cart = carts[req.params.cartId] || getOrCreateCart(req.params.cartId);
  carts[cart.id] = cart;

  const productId = Number(req.body?.productId);
  const quantity = Math.max(1, Number(req.body?.quantity) || 1);
  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const existing = cart.items.find((item) => item.productId === productId);
  const nextQty = (existing?.quantity || 0) + quantity;
  if (nextQty > product.stock) {
    return res.status(400).json({ error: 'Not enough stock available' });
  }

  if (existing) {
    existing.quantity = nextQty;
  } else {
    cart.items.push({ productId, quantity });
  }

  res.status(201).json(enrichCart(cart));
});

router.put('/:cartId/items/:productId', (req, res) => {
  const cart = carts[req.params.cartId];
  if (!cart) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  const productId = Number(req.params.productId);
  const quantity = Number(req.body?.quantity);
  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  if (!Number.isFinite(quantity) || quantity < 0) {
    return res.status(400).json({ error: 'quantity must be a non-negative number' });
  }

  if (quantity === 0) {
    cart.items = cart.items.filter((item) => item.productId !== productId);
    return res.json(enrichCart(cart));
  }

  if (quantity > product.stock) {
    return res.status(400).json({ error: 'Not enough stock available' });
  }

  const existing = cart.items.find((item) => item.productId === productId);
  if (!existing) {
    cart.items.push({ productId, quantity });
  } else {
    existing.quantity = quantity;
  }

  res.json(enrichCart(cart));
});

router.delete('/:cartId/items/:productId', (req, res) => {
  const cart = carts[req.params.cartId];
  if (!cart) {
    return res.status(404).json({ error: 'Cart not found' });
  }
  cart.items = cart.items.filter((item) => item.productId !== Number(req.params.productId));
  res.json(enrichCart(cart));
});

module.exports = router;
