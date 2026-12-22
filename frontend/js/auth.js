function updateNavbar() {
  const navAuth = document.getElementById('nav-auth');
  const ordersNav = document.getElementById('nav-orders');
  const user = getUser();

  if (navAuth) {
    if (user) {
      navAuth.innerHTML = `
        <span class="user-greeting">Hi, ${user.name.split(' ')[0]}</span>
        <button class="btn btn-outline btn-sm" onclick="logout()">Logout</button>
      `;
      if (ordersNav) ordersNav.style.display = 'inline-block';
    } else {
      navAuth.innerHTML = `
        <a href="login.html" class="btn btn-outline btn-sm">Login</a>
        <a href="register.html" class="btn btn-primary btn-sm">Register</a>
      `;
      if (ordersNav) ordersNav.style.display = 'none';
    }
  }

  updateCartBadge();
}

function logout() {
  clearAuth();
  showToast('Logged out successfully');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 500);
}

function requireAuth() {
  if (!getToken()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

document.addEventListener('DOMContentLoaded', () => {
  updateNavbar();

  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
});
