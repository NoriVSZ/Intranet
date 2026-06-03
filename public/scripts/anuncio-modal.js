/**
 * anuncio-modal.js
 * Controla modales de anuncios: único, carousel o aleatorio
 */

// Esperar a que el DOM esté completamente cargado
function initAnuncioModal() {
  const modal = document.getElementById('anuncio-modal');
  const closeBtn = document.querySelector('.anuncio-close-btn');
  
  if (!modal) {
    console.log('No se encontró el modal de anuncios');
    return;
  }

  console.log('Modal encontrado, inicializando...');
  
  const modo = modal.dataset.modo;
  const count = parseInt(modal.dataset.anuncioCount) || 1;
  const anuncioId = modal.querySelector('[data-anuncio-id]')?.dataset.anuncioId;

  // Función para cerrar modal
  function closeModal() {
    console.log('Cerrando modal...');
    modal.hidden = true;
  }

  // Event listeners para cerrar
  if (closeBtn) {
    console.log('Botón cerrar encontrado');
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
    });
  } else {
    console.error('No se encontró el botón de cerrar');
  }
  
  // Click fuera del modal
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      console.log('Click fuera detectado');
      closeModal();
    }
  });
  
  // Tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      console.log('Escape presionado');
      closeModal();
    }
  });

  // Lógica de carrusel (solo si hay múltiples anuncios Y modo = carousel)
  if (count > 1 && modo === 'carousel') {
    initCarousel();
  }

  function initCarousel() {
    const slides = modal.querySelectorAll('.anuncio-slide');
    const dots = modal.querySelectorAll('.carousel-dot');
    const counter = modal.querySelector('.carousel-counter .current');
    const prevBtn = modal.querySelector('.carousel-prev');
    const nextBtn = modal.querySelector('.carousel-next');
    
    let currentIndex = 0;
    let autoPlayInterval = null;

    function showSlide(index) {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      
      if (slides[index]) slides[index].classList.add('active');
      if (dots[index]) dots[index].classList.add('active');
      
      if (counter) {
        counter.textContent = String(index + 1);
      }
      
      currentIndex = index;
    }

    function nextSlide() {
      const nextIndex = (currentIndex + 1) % slides.length;
      showSlide(nextIndex);
    }

    function prevSlide() {
      const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(prevIndex);
    }

    function startAutoPlay() {
      if (autoPlayInterval) clearInterval(autoPlayInterval);
      autoPlayInterval = setInterval(nextSlide, 8000);
    }

    function resetAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        startAutoPlay();
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
      });
    }
    
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
      });
    }
    
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        resetAutoPlay();
      });
    });

    startAutoPlay();

    modal.addEventListener('mouseenter', () => {
      if (autoPlayInterval) clearInterval(autoPlayInterval);
    });
    
    modal.addEventListener('mouseleave', startAutoPlay);
  }
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnuncioModal);
} else {
  initAnuncioModal();
}