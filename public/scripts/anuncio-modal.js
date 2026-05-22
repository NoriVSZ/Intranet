/**
 * anuncio-modal.js
 * Controla modales de anuncios: único, carousel o aleatorio
 */

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('anuncio-modal');
  const closeBtn = document.querySelector('.anuncio-close-btn');
  
  if (!modal) return;

  const modo = modal.dataset.modo;
  const count = parseInt(modal.dataset.anuncioCount) || 1;
  const anuncioId = modal.querySelector('[data-anuncio-id]')?.dataset.anuncioId;

  // 🔧 CORRECCIÓN 4: NO verificar localStorage - siempre mostrar al entrar
  // Comentamos esta lógica para que siempre se muestre
  /*
  const anuncioCerrado = localStorage.getItem(`anuncio_cerrado_${anuncioId}`);
  if (anuncioCerrado === 'true') {
    modal.hidden = true;
    return;
  }
  */

  // 🔹 Función para cerrar modal
  function closeModal() {
    modal.hidden = true;
    // 🔧 CORRECCIÓN 4: NO guardar en localStorage - permitir que vuelva a aparecer
    /*
    if (anuncioId) {
      localStorage.setItem(`anuncio_cerrado_${anuncioId}`, 'true');
    }
    */
  }

  // Event listeners para cerrar
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  // 🔹 Lógica de carrusel (solo si hay múltiples anuncios Y modo = carousel)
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
      autoPlayInterval = setInterval(nextSlide, 8000); // 8 segundos
    }

    function resetAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        startAutoPlay();
      }
    }

    // Event listeners para controles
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

    // Iniciar auto-play
    startAutoPlay();

    // Pausar al interactuar con el modal
    modal.addEventListener('mouseenter', () => {
      if (autoPlayInterval) clearInterval(autoPlayInterval);
    });
    
    modal.addEventListener('mouseleave', startAutoPlay);
  }
});