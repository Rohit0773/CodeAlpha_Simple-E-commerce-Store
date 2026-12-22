document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const alertBox = document.getElementById('auth-alert');
  const btn = document.getElementById('login-btn');
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  alertBox.innerHTML = '';
  btn.disabled = true;
  btn.textContent = 'Logging in...';

  try {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    setAuth(data.token, data.user);
    showToast('Login successful!');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 600);
  } catch (error) {
    alertBox.innerHTML = `<div class="alert alert-error">${error.message}</div>`;
    btn.disabled = false;
    btn.textContent = 'Login';
  }
});
