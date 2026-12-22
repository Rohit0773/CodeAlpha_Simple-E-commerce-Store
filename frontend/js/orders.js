async function loadMyOrders() {
  if (!requireAuth()) return;

  const container = document.getElementById('orders-container');
  try {
    const data = await apiRequest('/orders/myorders');

    if (data.orders.length === 0) {
      container.innerHTML = `
        <div class="card-box empty-state">
          <h2>No orders yet</h2>
          <p style="margin: 10px 0 20px;">You haven't placed any orders yet.</p>
          <a href="products.html" class="btn btn-primary">Start Shopping</a>
        </div>
      `;
      return;
    }

    container.innerHTML = data.orders.map((order) => `
      <div class="order-card">
        <div class="order-header">
          <div>
            <strong>Order ID: ${order.orderId}</strong>
            <div style="font-size: 0.85rem; color: var(--text-muted);">
              Placed on ${new Date(order.createdAt).toLocaleDateString()}
            </div>
          </div>
          <div style="text-align: right;">
            <span class="status-badge">${order.orderStatus}</span>
            <div style="font-weight: 700; color: var(--primary); margin-top: 4px;">
              $${order.totalAmount.toFixed(2)} (${order.paymentMethod})
            </div>
          </div>
        </div>

        <div style="margin-bottom: 12px;">
          ${order.products.map((item) => `
            <div style="display: flex; justify-content: space-between; font-size: 0.92rem; margin-bottom: 6px;">
              <span>${item.name} &times; ${item.quantity}</span>
              <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          `).join('')}
        </div>

        <div style="font-size: 0.85rem; color: var(--text-muted); border-top: 1px solid var(--border); padding-top: 10px;">
          <strong>Deliver to:</strong> ${order.shippingAddress.fullName}, ${order.shippingAddress.address} (${order.shippingAddress.phone})
        </div>
      </div>
    `).join('');
  } catch (error) {
    container.innerHTML = `<div class="alert alert-error">${error.message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', loadMyOrders);
