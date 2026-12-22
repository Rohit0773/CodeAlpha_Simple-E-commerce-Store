function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <a href="product-details.html?id=${product._id}" class="product-img-wrap">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <span class="product-category-tag">${product.category}</span>
    </a>
    <div class="product-body">
      <a href="product-details.html?id=${product._id}" class="product-title">${product.name}</a>
      <div class="product-meta">
        <span class="product-price">$${product.price.toFixed(2)}</span>
        <span class="product-rating">&#9733; ${product.rating.toFixed(1)}</span>
      </div>
      <div class="product-actions">
        <button class="btn btn-primary btn-sm btn-block add-cart-btn" ${product.stock <= 0 ? 'disabled' : ''}>
          ${product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  `;

  const btn = card.querySelector('.add-cart-btn');
  if (btn && product.stock > 0) {
    btn.addEventListener('click', () => addToCart(product, 1));
  }
  return card;
}

async function loadFeaturedProducts() {
  const container = document.getElementById('featured-products');
  try {
    const data = await apiRequest('/products?limit=4&sort=rating_desc');
    container.innerHTML = '';
    if (data.products.length === 0) {
      container.innerHTML = '<div class="empty-state">No featured products available.</div>';
      return;
    }
    data.products.forEach((product) => {
      container.appendChild(createProductCard(product));
    });
  } catch (error) {
    container.innerHTML = `<div class="alert alert-error">Failed to load products: ${error.message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', loadFeaturedProducts);
