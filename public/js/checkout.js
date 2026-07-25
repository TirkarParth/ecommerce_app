async function renderSummary() {
  const summary = document.getElementById('summary');
  const cart = await window.LumenCart.getCart();
  await window.LumenCart.refreshCartBadge();

  if (!cart.items.length) {
    summary.innerHTML = `
      <p class="empty">Nothing to checkout.</p>
      <a class="btn btn-primary" href="/#shop">Shop products</a>
    `;
    document.getElementById('checkout-form').hidden = true;
    return cart;
  }

  summary.innerHTML = `
    <h3 style="margin-top:0;font-family:var(--font-display)">Order summary</h3>
    <ul style="list-style:none;padding:0;margin:1rem 0;display:grid;gap:0.65rem">
      ${cart.items
        .map(
          (item) => `
        <li style="display:flex;justify-content:space-between;gap:1rem">
          <span>${item.name} × ${item.quantity}</span>
          <strong>${window.LumenAPI.formatMoney(item.lineTotal)}</strong>
        </li>
      `,
        )
        .join('')}
    </ul>
    <p class="price">Total: ${window.LumenAPI.formatMoney(cart.subtotal)}</p>
  `;
  return cart;
}

document.addEventListener('DOMContentLoaded', async () => {
  let cart = await renderSummary();

  document.getElementById('checkout-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const errorEl = document.getElementById('checkout-error');
    errorEl.textContent = '';

    const form = event.currentTarget;
    const customer = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      address: form.address.value.trim(),
    };

    try {
      cart = await window.LumenCart.getCart();
      if (!cart.items.length) {
        throw new Error('Cart is empty');
      }

      const order = await window.LumenAPI.api('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          customer,
          items: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        }),
      });

      // Reset cart after successful order
      localStorage.removeItem('lumen_cart_id');
      await window.LumenCart.ensureCartId();
      await window.LumenCart.refreshCartBadge();

      form.hidden = true;
      document.getElementById('summary').hidden = true;
      const success = document.getElementById('success');
      success.hidden = false;
      success.innerHTML = `
        <h2 style="margin-top:0;font-family:var(--font-display)">Order confirmed</h2>
        <p>Thanks ${customer.name}! Your order <strong>#${order.id}</strong> totals
        ${window.LumenAPI.formatMoney(order.total)}.</p>
        <p class="muted">A confirmation would be emailed to ${customer.email} in a real store.</p>
        <a class="btn btn-primary" href="/">Back to shop</a>
      `;
    } catch (err) {
      errorEl.textContent = err.message;
    }
  });
});
