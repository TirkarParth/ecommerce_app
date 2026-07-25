function getProductId() {
  return Number(new URLSearchParams(window.location.search).get('id'));
}

async function loadProduct() {
  const id = getProductId();
  const root = document.getElementById('detail');
  if (!id) {
    root.innerHTML = '<p class="empty">Missing product id.</p>';
    return;
  }

  try {
    const product = await window.LumenAPI.api(`/api/products/${id}`);
    document.title = `${product.name} · Lumen Mart`;
    root.innerHTML = `
      <div class="detail-media">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="panel">
        <p class="muted">${product.category}</p>
        <h1>${product.name}</h1>
        <p class="price" style="margin-top:0.75rem">${window.LumenAPI.formatMoney(product.price)}</p>
        <p style="line-height:1.6;margin-top:0.9rem">${product.description}</p>
        <p class="muted">${product.stock} in stock</p>
        <div class="qty-row">
          <label for="qty">Qty</label>
          <input id="qty" type="number" min="1" max="${product.stock}" value="1" />
        </div>
        <button class="btn btn-primary" id="add-btn" type="button">Add to cart</button>
      </div>
    `;

    document.getElementById('add-btn').addEventListener('click', async () => {
      const quantity = Number(document.getElementById('qty').value) || 1;
      try {
        await window.LumenCart.addToCart(product.id, quantity);
        await window.LumenCart.refreshCartBadge();
        window.LumenAPI.showToast('Added to cart');
      } catch (err) {
        window.LumenAPI.showToast(err.message);
      }
    });
  } catch (err) {
    root.innerHTML = `<p class="empty">${err.message}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  void loadProduct();
});
