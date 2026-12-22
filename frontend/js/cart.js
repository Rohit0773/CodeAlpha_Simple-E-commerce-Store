function getCart() {
  const cartStr = localStorage.getItem('cart');
  return cartStr ? JSON.parse(cartStr) : [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalQty;
}

function addToCart(product, quantity = 1) {
  if (product.stock <= 0) {
    showToast('Sorry, this product is out of stock');
    return;
  }

  const cart = getCart();
  const existing = cart.find((item) => item.productId === product._id);

  if (existing) {
    if (existing.quantity + quantity > product.stock) {
      showToast(`Only ${product.stock} items available in stock`);
      return;
    }
    existing.quantity += quantity;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock,
      quantity
    });
  }

  saveCart(cart);
  showToast(`Added "${product.name}" to cart`);
}

function updateCartItemQty(productId, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.productId === productId);
  if (!item) return;

  const newQty = item.quantity + delta;
  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }
  if (newQty > item.stock) {
    showToast(`Only ${item.stock} items available in stock`);
    return;
  }

  item.quantity = newQty;
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.productId !== productId);
  saveCart(cart);
  showToast('Item removed from cart');
}

function clearCart() {
  localStorage.removeItem('cart');
  updateCartBadge();
}
