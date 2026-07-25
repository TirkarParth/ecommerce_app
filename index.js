const express = require('express');
const path = require('path');
const morgan = require('morgan');

const productsRouter = require('./routes/products');
const usersRouter = require('./routes/users');
const ordersRouter = require('./routes/orders');
const cartRouter = require('./routes/cart');

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'Lumen Mart', version: '1.0.0' });
});

app.use('/api/products', productsRouter);
app.use('/api/users', usersRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/cart', cartRouter);

// Backwards-compatible aliases from the original stub docs
app.use('/products', productsRouter);
app.use('/users', usersRouter);
app.use('/orders', ordersRouter);

app.get('/documentation', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'documentation.html'));
});

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Not found' });
  }
  // Let static assets 404 naturally; HTML routes fall through to index for simple pages
  return next();
});

app.listen(port, () => {
  console.log(`Lumen Mart running at http://localhost:${port}`);
});
