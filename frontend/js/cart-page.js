function renderCart() {
  const container = document.getElementById('cart-container');
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="card-box empty-state">
        <h2>Your cart is empty</h2>
        <p style="margin: 10px 0 20px;">Looks like you haven't added any products yet.</p>
        <a href="products.html" class="btn btn-primary">Browse Products</a>
      </div>
    `;
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  container.innerHTML = `
    <div class="cart-layout">
      <div class="card-box" id="cart-items-list">
        ${cart.map((item) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" />
            <div class="cart-item-info">
              <h3 style="font-size: 1rem; margin-bottom: 4px;">${item.name}</h3>
              <p style="color: var(--primary); font-weight: 700;">$${item.price.toFixed(2)}</p>
            </div>
            <div class="qty-selector" style="margin-right: 0;">
              <button type="button" onclick="changeQty('${item.productId}', -1)">-</button>
              <span>${item.quantity}</span>
              <button type="button" onclick="changeQty('${item.productId}', 1)">+</button>
            </div>
            <div style="min-width: 80px; text-align: right; font-weight: 700;">
              $${(item.price * item.quantity).toFixed(2)}
            </div>
            <button type="button" class="btn btn-danger btn-sm" onclick="removeItem('${item.productId}')">Remove</button>
          </div>
        `).join('')}
      </div>

      <div class="card-box">
        <h2 style="font-size: 1.25rem; margin-bottom: 16px;">Order Summary</h2>
        <div class="summary-row">
          <span>Subtotal</span>
          <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span style="color: var(--success); font-weight: 600;">Free</span>
        </div>
        <div class="summary-row summary-total">
          <span>Total</span>
          <span>$${subtotal.toFixed(2)}</span>
        </div>
        <button type="button" class="btn btn-primary btn-block" style="margin-top: 16px;" onclick="proceedToCheckout()">
          Proceed to Checkout
        </button>
      </div>
    </div>
  `;
}

function changeQty(productId, delta) {
  updateCartItemQty(productId, delta);
  renderCart();
}

function removeItem(productId) {
  removeFromCart(productId);
  renderCart();
}

function proceedToCheckout() {
  if (!getToken()) {
    showToast('Please login to proceed to checkout');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 800);
    return;
  }
  window.location.href = 'checkout.html';
}

document.addEventListener('DOMContentLoaded', renderCart);
