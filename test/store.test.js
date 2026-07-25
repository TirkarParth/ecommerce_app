const { test } = require('node:test');
const assert = require('node:assert/strict');
const { products, nextId } = require('../data/store');

test('catalog includes sample products', () => {
  assert.ok(products.length >= 8);
  assert.equal(typeof products[0].name, 'string');
  assert.ok(products[0].price > 0);
});

test('nextId increments beyond current max', () => {
  const id = nextId([{ id: 1 }, { id: 7 }]);
  assert.equal(id, 8);
});
