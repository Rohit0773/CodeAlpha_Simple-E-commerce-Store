let selectedQty = 1;

async function loadProductDetails() {
  const container = document.getElementById('product-details-container');
  const relatedContainer = document.getElementById('related-products');
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  if (!productId) {
    container.innerHTML = '<div class="alert alert-error">Product ID is missing.</div>';
    return;
  }

  try {
    const data = await apiRequest(`/products/${productId}`);
    const p = data.product;

    container.innerHTML = `
      <div class="details-grid">
        <div>
          <img src="${p.image}" alt="${p.name}" class="details-img" />
        </div>
        <div class="details-info">
          <span style="color: var(--primary); font-weight: 600; font-size: 0.9rem;">${p.category}</span>
          <h1>${p.name}</h1>
          <div style="color: var(--accent); font-weight: 600; margin-bottom: 8px;">&#9733; ${p.rating.toFixed(1)} / 5.0</div>
          <div class="details-price">$${p.price.toFixed(2)}</div>
          <span class="stock-badge ${p.stock > 0 ? 'in-stock' : 'out-of-stock'}">
            ${p.stock > 0 ? `In Stock (${p.stock} available)` : 'Out of Stock'}
          </span>
          <p style="color: var(--text-muted); margin-bottom: 24px;">${p.description}</p>

          ${p.stock > 0 ? `
            <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 12px;">
              <div class="qty-selector">
                <button type="button" id="qty-dec">-</button>
                <span id="qty-val">1</span>
                <button type="button" id="qty-inc">+</button>
              </div>
              <button type="button" class="btn btn-primary" id="add-to-cart-btn">Add to Cart</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    if (p.stock > 0) {
      const qtyVal = document.getElementById('qty-val');
      document.getElementById('qty-dec').addEventListener('click', () => {
        if (selectedQty > 1) {
          selectedQty--;
          qtyVal.textContent = selectedQty;
        }
      });
      document.getElementById('qty-inc').addEventListener('click', () => {
        if (selectedQty < p.stock) {
          selectedQty++;
          qtyVal.textContent = selectedQty;
        }
      });
      document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        addToCart(p, selectedQty);
      });
    }

    relatedContainer.innerHTML = '';
    if (data.relatedProducts && data.relatedProducts.length > 0) {
      data.relatedProducts.forEach((rel) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
          <a href="product-details.html?id=${rel._id}" class="product-img-wrap">
            <img src="${rel.image}" alt="${rel.name}" loading="lazy" />
            <span class="product-category-tag">${rel.category}</span>
          </a>
          <div class="product-body">
            <a href="product-details.html?id=${rel._id}" class="product-title">${rel.name}</a>
            <div class="product-meta">
              <span class="product-price">$${rel.price.toFixed(2)}</span>
              <span class="product-rating">&#9733; ${rel.rating.toFixed(1)}</span>
            </div>
            <a href="product-details.html?id=${rel._id}" class="btn btn-outline btn-sm btn-block">View Details</a>
          </div>
        `;
        relatedContainer.appendChild(card);
      });
    } else {
      relatedContainer.innerHTML = '<p style="color: var(--text-muted);">No related products found.</p>';
    }
  } catch (error) {
    container.innerHTML = `<div class="alert alert-error">${error.message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', loadProductDetails);
