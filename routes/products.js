const express = require('express');
const { products, nextId } = require('../data/store');

const router = express.Router();

router.get('/', (req, res) => {
  const { category, q } = req.query;
  let results = [...products];

  if (category) {
    const needle = String(category).toLowerCase();
    results = results.filter((p) => p.category.toLowerCase() === needle);
  }

  if (q) {
    const needle = String(q).toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(needle) ||
        p.description.toLowerCase().includes(needle) ||
        p.category.toLowerCase().includes(needle),
    );
  }

  res.json({ count: results.length, products: results });
});

router.get('/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

router.post('/', (req, res) => {
  const { name, price, category, description, image, stock } = req.body || {};
  if (!name || price == null || !category) {
    return res.status(400).json({ error: 'name, price, and category are required' });
  }

  const product = {
    id: nextId(products),
    name: String(name),
    price: Number(price),
    category: String(category),
    description: description ? String(description) : '',
    image: image ? String(image) : '',
    stock: stock != null ? Number(stock) : 0,
  };
  products.push(product);
  res.status(201).json(product);
});

router.put('/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const current = products[index];
  const updated = {
    ...current,
    ...req.body,
    id: current.id,
    price: req.body.price != null ? Number(req.body.price) : current.price,
    stock: req.body.stock != null ? Number(req.body.stock) : current.stock,
  };
  products[index] = updated;
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const [removed] = products.splice(index, 1);
  res.json({ message: 'Product deleted', product: removed });
});

module.exports = router;
