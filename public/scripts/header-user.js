// public/scripts/header-user.js

function initHeaderUser() {
  const userBtn = document.getElementById('user-menu-btn');
  const userDropdown = document.getElementById('user-dropdown');
      
  if (userBtn && userDropdown) {
    userBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isActive = userDropdown.classList.toggle('active');
      userBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });
        
    document.addEventListener('click', function(e) {
      const target = e.target;
      if (target instanceof Node && !userBtn.contains(target) && !userDropdown.contains(target)) {
        userDropdown.classList.remove('active');
        userBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
      
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async function() {
      if (!confirm('¿Cerrar sesión?')) return;
          
      try {
        const res = await fetch('/api/auth/logout', {
          method: 'POST',
          credentials: 'include'
        });
        if (res.ok) {
          window.location.reload();
        } else {
          alert('Error al cerrar sesión');
        }
      } catch (e) {
        console.error('Logout error:', e);
        alert('Error de conexión');
      }
    });
  }
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeaderUser);
} else {
  initHeaderUser();
}