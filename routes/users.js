const express = require('express');
const { users, nextId } = require('../data/store');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ count: users.length, users });
});

router.get('/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

router.post('/', (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }

  const exists = users.some((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (exists) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  const user = {
    id: nextId(users),
    name: String(name),
    email: String(email).toLowerCase(),
  };
  users.push(user);
  res.status(201).json(user);
});

module.exports = router;
