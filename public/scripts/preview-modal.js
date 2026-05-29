/**
 * preview-modal.js
 * Modal para preview de PDFs e imágenes + descarga directa para Office
 */

// funcion principal para abrir el modal
function openPreviewModal(fileUrl, fileName, fileType) {
  console.log('🔵 openPreviewModal', { fileName, fileType });
  
  // evitar multiples modales
  if (document.querySelector('[data-preview-modal]')) {
    closePreviewModal();
  }

  // determinar contenido según tipo
  let contentHTML = '';
  
  if (fileType === 'pdf') {
    contentHTML = `
      <div class="preview-pdf">
        <embed 
          src="${fileUrl}" 
          type="application/pdf" 
          width="100%" 
          height="60vh"
          class="pdf-embed"
        />
      </div>
    `;
  } 
  else if (fileType === 'image') {
    contentHTML = `
      <div class="preview-image">
        <img 
          src="${fileUrl}" 
          alt="${fileName}" 
          class="image-preview"
          loading="lazy"
        />
      </div>
    `;
  }

  // HTML del modal
  const modalHTML = `
    <div class="preview-modal open" data-preview-modal data-file-url="${fileUrl}" data-file-name="${fileName}">
      <div class="modal-overlay" onclick="closePreviewModal()"></div>
      <div class="modal-content">
        
        <div class="modal-header">
          <h3 class="modal-title">${fileName}</h3>
          <div class="header-actions">
            <span class="modal-type-badge">${fileType.toUpperCase()}</span>
          </div>
        </div>
        
        <div class="modal-body">
          ${contentHTML}
        </div>

        <div class="modal-footer">
          <button class="btn-new-tab" onclick="openInNewTab('${fileUrl}')">
            Abrir en nueva pestaña
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  // cerrar con Escape
  document.addEventListener('keydown', handleEscapeKey);
}

// cerrar modal
function closePreviewModal() {
  const modal = document.querySelector('[data-preview-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscapeKey);
    }, 300);
  }
}

// abrir en nueva pestaña
function openInNewTab(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

// cerrar con Escape
function handleEscapeKey(e) {
  if (e.key === 'Escape') {
    closePreviewModal();
  }
}

// funciones globales
window.openPreviewModal = openPreviewModal;
window.closePreviewModal = closePreviewModal;
window.openInNewTab = openInNewTab;

console.log('preview-modal.js cargado');