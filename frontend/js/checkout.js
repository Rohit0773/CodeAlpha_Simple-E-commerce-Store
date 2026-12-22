document.addEventListener('DOMContentLoaded', () => {
  if (!requireAuth()) return;

  const container = document.getElementById('checkout-container');
  const cart = getCart();
  const user = getUser();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="card-box empty-state">
        <h2>Your cart is empty</h2>
        <p style="margin: 10px 0 20px;">Add some products before checking out.</p>
        <a href="products.html" class="btn btn-primary">Shop Products</a>
      </div>
    `;
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  container.innerHTML = `
    <div class="cart-layout">
      <div class="card-box">
        <h2 style="font-size: 1.25rem; margin-bottom: 18px;">Shipping Details</h2>
        <div id="checkout-alert"></div>
        <form id="checkout-form">
          <div class="form-group">
            <label for="fullName">Full Name</label>
            <input type="text" id="fullName" required value="${user ? user.name : ''}" />
          </div>
          <div class="form-group">
            <label for="email">Email Address</label>
            <input type="email" id="email" required value="${user ? user.email : ''}" />
          </div>
          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" required placeholder="e.g. +1 555 123 4567" />
          </div>
          <div class="form-group">
            <label for="address">Delivery Address</label>
            <textarea id="address" rows="3" required placeholder="Street, City, State, ZIP"></textarea>
          </div>
          <div class="form-group">
            <label>Payment Method</label>
            <input type="text" value="Cash on Delivery (COD)" disabled style="background: #f1f5f9; font-weight: 600;" />
          </div>
          <button type="submit" class="btn btn-primary btn-block" id="place-order-btn">Confirm Order</button>
        </form>
      </div>

      <div class="card-box">
        <h2 style="font-size: 1.25rem; margin-bottom: 16px;">Order Summary</h2>
        ${cart.map((item) => `
          <div class="summary-row">
            <span>${item.name} &times; ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        `).join('')}
        <div class="summary-row">
          <span>Shipping</span>
          <span style="color: var(--success); font-weight: 600;">Free</span>
        </div>
        <div class="summary-row summary-total">
          <span>Total Amount</span>
          <span>$${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  `;

  document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const alertBox = document.getElementById('checkout-alert');
    const btn = document.getElementById('place-order-btn');
    alertBox.innerHTML = '';
    btn.disabled = true;
    btn.textContent = 'Placing Order...';

    const payload = {
      items: cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity
      })),
      shippingAddress: {
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim()
      }
    };

    try {
      const data = await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      clearCart();
      container.innerHTML = `
        <div class="card-box" style="max-width: 600px; margin: 0 auto; text-align: center;">
          <div style="font-size: 3rem; color: var(--success); margin-bottom: 10px;">&#10004;</div>
          <h2 style="margin-bottom: 8px;">Order Confirmed!</h2>
          <p style="color: var(--text-muted); margin-bottom: 20px;">
            Thank you for shopping with ShopEase. Your order has been placed with Cash on Delivery.
          </p>
          <div class="alert alert-success" style="text-align: left;">
            <strong>Order ID:</strong> ${data.order.orderId}<br />
            <strong>Total Amount:</strong> $${data.order.totalAmount.toFixed(2)}<br />
            <strong>Status:</strong> ${data.order.orderStatus}
          </div>
          <div style="display: flex; gap: 12px; justify-content: center; margin-top: 20px;">
            <a href="orders.html" class="btn btn-primary">View My Orders</a>
            <a href="products.html" class="btn btn-outline">Continue Shopping</a>
          </div>
        </div>
      `;
    } catch (error) {
      alertBox.innerHTML = `<div class="alert alert-error">${error.message}</div>`;
      btn.disabled = false;
      btn.textContent = 'Confirm Order';
    }
  });
});
