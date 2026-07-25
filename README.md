# Lumen Mart (ecommerce_app)

A simple but complete ecommerce demo built with **Node.js + Express**.

It includes:

- A browsable storefront (shop, product detail, cart, checkout)
- JSON APIs for products, users, carts, and orders
- In-memory sample catalog (resets when the server restarts)

## Quick start

```bash
npm install
npm start
```

Open:

- Storefront: http://localhost:8080  
- API docs: http://localhost:8080/documentation  
- Health: http://localhost:8080/api/health  

For auto-reload during development:

```bash
npm run dev
```

## Features

- Browse and search products by category or keyword
- Product detail pages with quantity selection
- Cart persisted in the browser (`localStorage` cart id) + server cart API
- Checkout that creates an order and decrements stock
- Guest customer capture (name, email, address)

## Project structure

```text
data/store.js          In-memory products, users, orders, carts
routes/                Express routers (products, users, orders, cart)
public/                Storefront HTML/CSS/JS
index.js               App entrypoint
```

## API overview

Preferred prefix: `/api`

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/products` | List/filter products |
| GET | `/api/products/:id` | Product detail |
| POST | `/api/cart` | Create cart |
| POST | `/api/cart/:id/items` | Add line item |
| POST | `/api/orders` | Place order |

Legacy aliases without `/api` (`/products`, `/users`, `/orders`) still work for compatibility with the original stub.

### Example: list products

```bash
curl http://localhost:8080/api/products
```

### Example: create cart and add item

```bash
CART=$(curl -s -X POST http://localhost:8080/api/cart | node -pe "JSON.parse(require('fs').readFileSync(0)).id")
curl -s -X POST http://localhost:8080/api/cart/$CART/items \
  -H 'Content-Type: application/json' \
  -d '{"productId":1,"quantity":1}'
```

## Notes

- Data is **in-memory** — great for demos/portfolio, not production persistence.
- Images use Unsplash URLs (network required for images).
- Default port is `8080` (override with `PORT`).

## License

ISC
