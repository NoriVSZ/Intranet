function openNoticiaUploadModal() {
  if (document.querySelector('[data-noticia-educacion-modal]')) {
    document.querySelector('[data-noticia-educacion-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-noticia-educacion-modal>
      <div class="modal-overlay" onclick="closeNoticiaUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeNoticiaUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Noticia</h2>
          <p>Publica una nueva noticia</p>
        </div>

        <form id="noticia-educacion-form" class="upload-form">
          <div class="form-group">
            <label for="noticia-titulo">Título *</label>
            <input type="text" id="noticia-titulo" name="titulo" required placeholder="Ej: Nueva capacitación 2026" />
          </div>

          <div class="form-group">
            <label for="noticia-slug">Slug (URL amigable) *</label>
            <input type="text" id="noticia-slug" name="slug" required placeholder="ej: nueva-capacitacion-2026" />
            <small class="help-text">Solo letras minúsculas, números y guiones (sin espacios)</small>
          </div>

          <div class="form-group">
            <label for="noticia-contenido">Contenido *</label>
            <textarea 
              id="noticia-contenido" 
              name="contenido" 
              rows="10"
              required
              placeholder="Escribe el contenido completo de la noticia..."
            ></textarea>
          </div>

          <div class="upload-status" id="noticia-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeNoticiaUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="noticia-btn-submit">
              <span class="btn-text">Publicar Noticia</span>
              <span class="btn-loading" style="display: none;">
                <span class="spinner"></span> Publicando...
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  initNoticiaUploadModalLogic();
}

function closeNoticiaUploadModal() {
  const modal = document.querySelector('[data-noticia-educacion-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initNoticiaUploadModalLogic() {
  const form = document.getElementById('noticia-educacion-form');
  const status = document.getElementById('noticia-upload-status');
  const btnSubmit = document.getElementById('noticia-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const noticiaData = {
      titulo: formData.get('titulo'),
      slug: formData.get('slug'),
      contenido: formData.get('contenido'),
      fecha_publicacion: new Date().toISOString()
    };

    if (!noticiaData.titulo || !noticiaData.slug || !noticiaData.contenido) {
      showStatus('Todos los campos son obligatorios', 'error');
      return;
    }

    setLoading(true);
    showStatus('Publicando noticia...', 'success');

    try {
      const response = await fetch(`${window.DIRECTUS_URL}/items/subdireccion_educacion_noticias`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(noticiaData)
      });

      if (!response.ok) throw new Error('Error al publicar la noticia');

      showStatus('Noticia publicada correctamente', 'success');
      
      setTimeout(() => {
        closeNoticiaUploadModal();
        location.reload();
      }, 1000);

    } catch (error) {
      console.error('Error:', error);
      showStatus(`Error: ${error.message}`, 'error');
      setLoading(false);
    }
  });

  function showStatus(message, type) {
    if (status) {
      status.textContent = message;
      status.className = `upload-status show ${type}`;
    }
  }

  function setLoading(isLoading) {
    if (btnSubmit) btnSubmit.disabled = isLoading;
    if (btnText && btnLoading) {
      btnText.style.display = isLoading ? 'none' : 'inline';
      btnLoading.style.display = isLoading ? 'flex' : 'none';
    }
  }

  document.addEventListener('keydown', function handleEscape(e) {
    if (e.key === 'Escape') {
      closeNoticiaUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openNoticiaUploadModal = openNoticiaUploadModal;
window.closeNoticiaUploadModal = closeNoticiaUploadModal;

console.log('noticia-educacion-upload-modal.js cargado');