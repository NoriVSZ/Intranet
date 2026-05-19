/*
    Controla el modal de anuncios/popup en el home
*/

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('anuncio-modal');
  const closeBtn = document.querySelector('.anuncio-close-btn');
  
  // Si no hay modal en la página, salir
  if (!modal) return;

  // Verificar si el usuario ya cerró este anuncio (localStorage)
  const anuncioCerrado = localStorage.getItem('anuncio_cerrado');
  const anuncioId = modal.dataset.anuncioId;
  
  if (anuncioCerrado === anuncioId) {
    modal.hidden = true;
  }

  // Cerrar con botón X
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.hidden = true;
      localStorage.setItem('anuncio_cerrado', anuncioId || 'true');
    });
  }

  // Cerrar al hacer clic fuera del modal (en el overlay)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.hidden = true;
      localStorage.setItem('anuncio_cerrado', anuncioId || 'true');
    }
  });

  // Cerrar con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      modal.hidden = true;
      localStorage.setItem('anuncio_cerrado', anuncioId || 'true');
    }
  });
});