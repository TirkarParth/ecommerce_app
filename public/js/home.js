async function loadProducts() {
  const search = document.getElementById('search').value.trim();
  const category = document.getElementById('category').value;
  const params = new URLSearchParams();
  if (search) params.set('q', search);
  if (category) params.set('category', category);
  const query = params.toString();
  const data = await window.LumenAPI.api(`/api/products${query ? `?${query}` : ''}`);
  renderProducts(data.products || []);
}

function renderProducts(products) {
  const grid = document.getElementById('product-grid');
  if (!products.length) {
    grid.innerHTML = '<p class="empty">No products match your filters.</p>';
    return;
  }

  grid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <a href="/product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </a>
        <div class="product-card-body">
          <p class="muted">${product.category}</p>
          <h3><a href="/product.html?id=${product.id}">${product.name}</a></h3>
          <p class="price">${window.LumenAPI.formatMoney(product.price)}</p>
          <div class="product-actions">
            <button class="btn btn-dark" type="button" data-add="${product.id}">Add to cart</button>
            <a class="btn btn-outline" href="/product.html?id=${product.id}">Details</a>
          </div>
        </div>
      </article>
    `,
    )
    .join('');
}

async function populateCategories() {
  const data = await window.LumenAPI.api('/api/products');
  const select = document.getElementById('category');
  const categories = [...new Set((data.products || []).map((p) => p.category))].sort();
  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    select.appendChild(option);
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await populateCategories();
  await loadProducts();

  document.getElementById('search').addEventListener('input', () => {
    clearTimeout(loadProducts._t);
    loadProducts._t = setTimeout(() => void loadProducts(), 220);
  });
  document.getElementById('category').addEventListener('change', () => void loadProducts());

  document.getElementById('product-grid').addEventListener('click', async (event) => {
    const button = event.target.closest('[data-add]');
    if (!button) return;
    try {
      await window.LumenCart.addToCart(Number(button.dataset.add), 1);
      await window.LumenCart.refreshCartBadge();
      window.LumenAPI.showToast('Added to cart');
    } catch (err) {
      window.LumenAPI.showToast(err.message);
    }
  });
});
