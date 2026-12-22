document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const alertBox = document.getElementById('auth-alert');
  const btn = document.getElementById('register-btn');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  alertBox.innerHTML = '';
  btn.disabled = true;
  btn.textContent = 'Creating account...';

  try {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
    setAuth(data.token, data.user);
    showToast('Account created successfully!');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 600);
  } catch (error) {
    alertBox.innerHTML = `<div class="alert alert-error">${error.message}</div>`;
    btn.disabled = false;
    btn.textContent = 'Create Account';
  }
});
