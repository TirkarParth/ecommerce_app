const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const morgan = require('morgan');

const app = express();
const port = 8080;

app.use(bodyParser.json());
app.use(morgan('common'));
app.use(express.static('public'));

// Sample data for products, users, and orders (for demonstration purposes)
const products = [
    { id: 1, name: "Smartphone", price: 699, category: "Electronics" },
    { id: 2, name: "Laptop", price: 1299, category: "Electronics" }
];
const users = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" }
];
const orders = [
    { id: 1, userId: 1, productId: 1, quantity: 2 },
    { id: 2, userId: 2, productId: 2, quantity: 1 }
];

// Routes

// Home route
app.get('/', (req, res) => {
    res.send("Welcome to the E-Commerce App! Browse our products and shop with ease.");
});

// GET all products
app.get('/products', (req, res) => {
    res.send('Successful GET request returning data on all products');
});

// GET a product by ID
app.get('/products/:id', (req, res) => {
    res.send(`Successful GET request returning data on product with ID: ${req.params.id}`);
});

// POST a new product
app.post('/products', (req, res) => {
    res.send('Successful POST request to create a new product');
});

// PUT (update) a product by ID
app.put('/products/:id', (req, res) => {
    res.send(`Successful PUT request to update product with ID: ${req.params.id}`);
});

// DELETE a product by ID
app.delete('/products/:id', (req, res) => {
    res.send(`Successful DELETE request to remove product with ID: ${req.params.id}`);
});

// GET all users
app.get('/users', (req, res) => {
    res.send('Successful GET request returning data on all users');
});

// POST a new user
app.post('/users', (req, res) => {
    res.send('Successful POST request to create a new user');
});

// GET a user by ID
app.get('/users/:id', (req, res) => {
    res.send(`Successful GET request returning data on user with ID: ${req.params.id}`);
});

// GET all orders
app.get('/orders', (req, res) => {
    res.send('Successful GET request returning data on all orders');
});

// POST a new order
app.post('/orders', (req, res) => {
    res.send('Successful POST request to create a new order');
});

// GET an order by ID
app.get('/orders/:id', (req, res) => {
    res.send(`Successful GET request returning data on order with ID: ${req.params.id}`);
});

// Start Server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
