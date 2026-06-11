/**
 * galeria-preview-modal.js
 * Modal para preview de galería con navegación entre imágenes y videos
 */

let currentMedios = [];
let currentIndex = 0;

function openGaleriaPreviewModal(medios, startIndex = 0) {
  // medios = [{tipo: 'imagen'|'video', url: '...', descripcion: '...'}]
  currentMedios = medios;
  currentIndex = startIndex;
  
  // Validar que haya medios
  if (!currentMedios || currentMedios.length === 0) {
    console.error('No hay medios para mostrar');
    return;
  }
  
  // Evitar múltiples modales
  if (document.querySelector('[data-galeria-modal]')) {
    document.querySelector('[data-galeria-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-galeria-modal>
      <div class="modal-overlay" onclick="closeGaleriaModal()"></div>
      <div class="modal-content galeria-modal-content">
        <button class="modal-close" onclick="closeGaleriaModal()" aria-label="Cerrar">✕</button>
        
        <div class="galeria-header">
          <span class="galeria-counter" id="galeria-counter">1 / ${medios.length}</span>
        </div>

        <div class="galeria-body">
          <button class="galeria-nav galeria-nav-prev" onclick="navigateGaleria(-1)">‹</button>
          <div class="galeria-media-container" id="galeria-media-container">
          </div>
          <button class="galeria-nav galeria-nav-next" onclick="navigateGaleria(1)">›</button>
        </div>

        <div class="galeria-footer">
          <p class="galeria-descripcion" id="galeria-descripcion"></p>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  renderCurrentMedia();
  
  // Cerrar con Escape
  document.addEventListener('keydown', handleGaleriaEscape);
}

function closeGaleriaModal() {
  const modal = document.querySelector('[data-galeria-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleGaleriaEscape);
      // Detener videos al cerrar
      const video = document.querySelector('#galeria-media-container video');
      if (video) video.pause();
    }, 300);
  }
}

function navigateGaleria(direction) {
  // Detener video actual si hay
  const video = document.querySelector('#galeria-media-container video');
  if (video) video.pause();
  
  currentIndex = (currentIndex + direction + currentMedios.length) % currentMedios.length;
  renderCurrentMedia();
}

function renderCurrentMedia() {
  const medio = currentMedios[currentIndex];
  const container = document.getElementById('galeria-media-container');
  const counter = document.getElementById('galeria-counter');
  const descripcion = document.getElementById('galeria-descripcion');
  
  if (!container) return;
  
  // Actualizar contador
  if (counter) counter.textContent = `${currentIndex + 1} / ${currentMedios.length}`;
  
  // Actualizar descripción (solo si existe)
  if (descripcion && medio && medio.descripcion) {
    descripcion.textContent = medio.descripcion;
  }
  
  // Renderizar medio
  if (medio && medio.tipo === 'video') {
    container.innerHTML = `
      <video 
        src="${medio.url}" 
        controls 
        class="galeria-video"
        preload="metadata"
      ></video>
    `;
  } else if (medio) {
    container.innerHTML = `
      <img 
        src="${medio.url}" 
        alt="${medio.descripcion || 'Imagen de galería'}" 
        class="galeria-image"
        loading="eager"
      />
    `;
  }
}

function handleGaleriaEscape(e) {
  if (e.key === 'Escape') {
    closeGaleriaModal();
  } else if (e.key === 'ArrowLeft') {
    navigateGaleria(-1);
  } else if (e.key === 'ArrowRight') {
    navigateGaleria(1);
  }
}

// Hacer funciones globales
window.openGaleriaPreviewModal = openGaleriaPreviewModal;
window.closeGaleriaModal = closeGaleriaModal;
window.navigateGaleria = navigateGaleria;

console.log('galeria-preview-modal.js cargado');