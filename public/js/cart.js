const CART_KEY = 'lumen_cart_id';

async function ensureCartId() {
  let cartId = localStorage.getItem(CART_KEY);
  if (cartId) {
    try {
      await window.LumenAPI.api(`/api/cart/${cartId}`);
      return cartId;
    } catch {
      localStorage.removeItem(CART_KEY);
    }
  }
  const cart = await window.LumenAPI.api('/api/cart', { method: 'POST' });
  localStorage.setItem(CART_KEY, cart.id);
  return cart.id;
}

async function getCart() {
  const cartId = await ensureCartId();
  return window.LumenAPI.api(`/api/cart/${cartId}`);
}

async function addToCart(productId, quantity = 1) {
  const cartId = await ensureCartId();
  return window.LumenAPI.api(`/api/cart/${cartId}/items`, {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  });
}

async function updateCartItem(productId, quantity) {
  const cartId = await ensureCartId();
  return window.LumenAPI.api(`/api/cart/${cartId}/items/${productId}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  });
}

async function removeCartItem(productId) {
  const cartId = await ensureCartId();
  return window.LumenAPI.api(`/api/cart/${cartId}/items/${productId}`, {
    method: 'DELETE',
  });
}

async function refreshCartBadge() {
  const badge = document.querySelector('[data-cart-count]');
  if (!badge) return;
  try {
    const cart = await getCart();
    badge.textContent = String(cart.itemCount || 0);
  } catch {
    badge.textContent = '0';
  }
}

window.LumenCart = {
  ensureCartId,
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  refreshCartBadge,
};

document.addEventListener('DOMContentLoaded', () => {
  void refreshCartBadge();
});
