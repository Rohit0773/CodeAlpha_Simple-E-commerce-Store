const searchInput = document.getElementById('search-input');
const categorySelect = document.getElementById('category-select');
const sortSelect = document.getElementById('sort-select');
const productsGrid = document.getElementById('products-grid');

function renderProductCard(product) {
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

async function fetchProducts() {
  productsGrid.innerHTML = '<p>Loading products...</p>';
  const params = new URLSearchParams();
  if (searchInput.value.trim()) params.append('search', searchInput.value.trim());
  if (categorySelect.value !== 'All') params.append('category', categorySelect.value);
  if (sortSelect.value) params.append('sort', sortSelect.value);

  try {
    const data = await apiRequest(`/products?${params.toString()}`);
    productsGrid.innerHTML = '';

    if (data.products.length === 0) {
      productsGrid.innerHTML = '<div class="empty-state">No products match your search or filter.</div>';
      return;
    }

    data.products.forEach((product) => {
      productsGrid.appendChild(renderProductCard(product));
    });
  } catch (error) {
    productsGrid.innerHTML = `<div class="alert alert-error">${error.message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category');
  if (initialCategory) {
    categorySelect.value = initialCategory;
  }

  fetchProducts();

  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(fetchProducts, 300);
  });

  categorySelect.addEventListener('change', fetchProducts);
  sortSelect.addEventListener('change', fetchProducts);
});
