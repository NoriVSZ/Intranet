function openCursoUploadModal() {
  if (document.querySelector('[data-curso-asincronico-modal]')) {
    document.querySelector('[data-curso-asincronico-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-curso-asincronico-modal>
      <div class="modal-overlay" onclick="closeCursoUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeCursoUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Curso Asincrónico</h2>
          <p>Añade un nuevo curso con su enlace</p>
        </div>

        <form id="curso-asincronico-form" class="upload-form">
          <div class="form-group">
            <label for="curso-titulo">Título del Curso *</label>
            <input type="text" id="curso-titulo" name="titulo" required placeholder="Ej: Curso de Prevención de IAAS" />
          </div>

          <div class="form-group">
            <label for="curso-url">URL del Curso *</label>
            <input type="text" id="curso-url" name="url" required placeholder="https://ejemplo.com/curso" />
          </div>

          <div class="form-group">
            <label for="curso-orden">Orden</label>
            <input type="number" id="curso-orden" name="orden" value="0" placeholder="0" />
            <small class="help-text">Número para ordenar los cursos (menor número = aparece primero)</small>
          </div>

          <div class="upload-status" id="curso-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeCursoUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="curso-btn-submit">
              <span class="btn-text">Publicar Curso</span>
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
  
  initCursoUploadModalLogic();
}

function closeCursoUploadModal() {
  const modal = document.querySelector('[data-curso-asincronico-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initCursoUploadModalLogic() {
  const form = document.getElementById('curso-asincronico-form');
  const status = document.getElementById('curso-upload-status');
  const btnSubmit = document.getElementById('curso-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const cursoData = {
      titulo: formData.get('titulo'),
      url: formData.get('url'),
      orden: parseInt(formData.get('orden')) || 0
    };

    if (!cursoData.titulo || !cursoData.url) {
      showStatus('El título y la URL son obligatorios', 'error');
      return;
    }

    setLoading(true);
    showStatus('Publicando curso...', 'success');

    try {
      const response = await fetch(`${window.DIRECTUS_URL}/items/subdireccion_educacion_cursos`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(cursoData)
      });

      if (!response.ok) throw new Error('Error al publicar el curso');

      showStatus('Curso publicado correctamente', 'success');
      
      setTimeout(() => {
        closeCursoUploadModal();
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
      closeCursoUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openCursoUploadModal = openCursoUploadModal;
window.closeCursoUploadModal = closeCursoUploadModal;

console.log('curso-asincronico-upload-modal.js cargado');