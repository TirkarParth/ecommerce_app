const express = require('express');
const { orders, products, users, nextId } = require('../data/store');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ count: orders.length, orders });
});

router.get('/:id', (req, res) => {
  const order = orders.find((o) => o.id === Number(req.params.id));
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

router.post('/', (req, res) => {
  const { userId, items, customer } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'items array is required' });
  }

  let resolvedUserId = userId ? Number(userId) : null;
  if (resolvedUserId && !users.some((u) => u.id === resolvedUserId)) {
    return res.status(404).json({ error: 'User not found' });
  }

  if (!resolvedUserId && customer?.email) {
    let user = users.find((u) => u.email.toLowerCase() === String(customer.email).toLowerCase());
    if (!user) {
      user = {
        id: nextId(users),
        name: customer.name || 'Guest',
        email: String(customer.email).toLowerCase(),
      };
      users.push(user);
    }
    resolvedUserId = user.id;
  }

  const lineItems = [];
  for (const item of items) {
    const product = products.find((p) => p.id === Number(item.productId));
    if (!product) {
      return res.status(400).json({ error: `Product ${item.productId} not found` });
    }
    const quantity = Math.max(1, Number(item.quantity) || 1);
    if (product.stock < quantity) {
      return res.status(400).json({ error: `Insufficient stock for ${product.name}` });
    }
    lineItems.push({
      productId: product.id,
      name: product.name,
      quantity,
      price: product.price,
    });
  }

  for (const line of lineItems) {
    const product = products.find((p) => p.id === line.productId);
    product.stock -= line.quantity;
  }

  const total = lineItems.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const order = {
    id: nextId(orders),
    userId: resolvedUserId,
    customer: customer || null,
    items: lineItems,
    total,
    status: 'paid',
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  res.status(201).json(order);
});

module.exports = router;
