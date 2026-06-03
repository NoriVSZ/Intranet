// public/scripts/login-modal.js

// Exponer funciones al scope global para que el HTML pueda llamarlas
window.closeLoginModal = function() {
  var modal = document.getElementById('login-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.setAttribute('hidden', 'true');
    document.body.style.overflow = '';
  }
};

window.openLoginModal = function() {
  var modal = document.getElementById('login-modal');
  if (modal) {
    modal.classList.add('active');
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    var emailInput = document.getElementById('email');
    if (emailInput) emailInput.focus();
  }
};

// Función principal
function initLoginModal() {
  var modal = document.getElementById('login-modal');
  var form = document.getElementById('login-form');
  var errorDiv = document.getElementById('login-error');
  var submitBtn = document.getElementById('login-submit-btn');
  var btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
  var btnLoading = submitBtn ? submitBtn.querySelector('.btn-loading') : null;

  if (!modal || !form) return;

  // Cerrar al hacer clic fuera
  modal.addEventListener('click', function(e) {
    if (e.target === modal) window.closeLoginModal();
  });

  // Cerrar con Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      window.closeLoginModal();
    }
  });

  // Enviar formulario
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var formData = new FormData(form);
    var email = formData.get('email');
    var password = formData.get('password');

    // Reset UI
    if (errorDiv) {
      errorDiv.textContent = '';
      errorDiv.classList.remove('show');
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      if (btnText) btnText.style.display = 'none';
      if (btnLoading) btnLoading.style.display = 'flex';
    }

    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password }),
      credentials: 'include'
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      if (data.error) {
        if (errorDiv) {
          errorDiv.textContent = data.error;
          errorDiv.classList.add('show');
        }
      } else {
        window.closeLoginModal();
        setTimeout(function() { window.location.reload(); }, 500);
      }
    })
    .catch(function(error) {
      console.error('Login error:', error);
      if (errorDiv) {
        errorDiv.textContent = 'Error de conexión. Intente nuevamente.';
        errorDiv.classList.add('show');
      }
    })
    .finally(function() {
      if (submitBtn) {
        submitBtn.disabled = false;
        if (btnText) btnText.style.display = 'inline';
        if (btnLoading) btnLoading.style.display = 'none';
      }
    });
  });
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLoginModal);
} else {
  initLoginModal();
}