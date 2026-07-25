async function renderCart() {
  const root = document.getElementById('cart-root');
  try {
    const cart = await window.LumenCart.getCart();
    await window.LumenCart.refreshCartBadge();

    if (!cart.items.length) {
      root.innerHTML = `
        <p class="empty">Your cart is empty.</p>
        <p style="text-align:center"><a class="btn btn-primary" href="/#shop">Browse products</a></p>
      `;
      return;
    }

    root.innerHTML = `
      <table class="cart-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${cart.items
            .map(
              (item) => `
            <tr data-id="${item.productId}">
              <td>
                <div class="cart-item">
                  <img src="${item.image}" alt="" />
                  <div>
                    <strong>${item.name}</strong>
                    <div class="muted">${window.LumenAPI.formatMoney(item.price)} each</div>
                  </div>
                </div>
              </td>
              <td>
                <input type="number" min="1" value="${item.quantity}" data-qty="${item.productId}" style="width:4.5rem" />
              </td>
              <td>${window.LumenAPI.formatMoney(item.lineTotal)}</td>
              <td><button class="btn btn-outline" type="button" data-remove="${item.productId}">Remove</button></td>
            </tr>
          `,
            )
            .join('')}
        </tbody>
      </table>
      <div class="cart-summary">
        <p class="price">Subtotal: ${window.LumenAPI.formatMoney(cart.subtotal)}</p>
        <a class="btn btn-primary" href="/checkout.html">Checkout</a>
      </div>
    `;
  } catch (err) {
    root.innerHTML = `<p class="empty">${err.message}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  void renderCart();

  document.getElementById('cart-root').addEventListener('change', async (event) => {
    const input = event.target.closest('[data-qty]');
    if (!input) return;
    try {
      await window.LumenCart.updateCartItem(Number(input.dataset.qty), Number(input.value));
      await renderCart();
    } catch (err) {
      window.LumenAPI.showToast(err.message);
      await renderCart();
    }
  });

  document.getElementById('cart-root').addEventListener('click', async (event) => {
    const button = event.target.closest('[data-remove]');
    if (!button) return;
    try {
      await window.LumenCart.removeCartItem(Number(button.dataset.remove));
      await renderCart();
      window.LumenAPI.showToast('Item removed');
    } catch (err) {
      window.LumenAPI.showToast(err.message);
    }
  });
});
