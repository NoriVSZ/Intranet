function openSistemaUploadModal(seccion) {
  if (document.querySelector('[data-sistema-upload-modal]')) {
    document.querySelector('[data-sistema-upload-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-sistema-upload-modal>
      <div class="modal-overlay" onclick="closeSistemaUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeSistemaUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Botón de Sistema</h2>
          <p>Sube un nuevo botón para esta sección</p>
        </div>

        <form id="sistema-upload-form" class="upload-form">
          <div class="form-group">
            <label for="sistema-titulo">Título *</label>
            <input type="text" id="sistema-titulo" name="titulo" required placeholder="Ej: BTN 1" />
          </div>

          <div class="form-group">
            <label for="sistema-url">URL *</label>
            <input type="url" id="sistema-url" name="url" required placeholder="https://ejemplo.com" />
          </div>

          <div class="form-group">
            <label for="sistema-imagen">Imagen *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="sistema-imagen" 
                name="imagen" 
                accept="image/*"
                required 
              />
              <div class="file-info" id="sistema-file-info"></div>
            </div>
          </div>

          <div class="form-group">
            <label for="sistema-orden">Orden</label>
            <input type="number" id="sistema-orden" name="orden" value="0" />
          </div>

          <div class="upload-status" id="sistema-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeSistemaUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="sistema-btn-submit">
              <span class="btn-text">Publicar</span>
              <span class="btn-loading" style="display: none;">
                <span class="spinner"></span> Subiendo...
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  initSistemaUploadModalLogic(seccion);
}

function closeSistemaUploadModal() {
  const modal = document.querySelector('[data-sistema-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initSistemaUploadModalLogic(seccion) {
  const form = document.getElementById('sistema-upload-form');
  const fileInput = document.getElementById('sistema-imagen');
  const fileInfo = document.getElementById('sistema-file-info');
  const status = document.getElementById('sistema-upload-status');
  const btnSubmit = document.getElementById('sistema-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && fileInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      fileInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const url = formData.get('url');
    const imagen = fileInput.files?.[0];
    const orden = parseInt(formData.get('orden')) || 0;

    if (!titulo || !url || !imagen) {
      showStatus('Todos los campos son obligatorios', 'error');
      return;
    }

    if (imagen.size > 10 * 1024 * 1024) {
      showStatus('La imagen no debe superar los 10MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo botón...', 'success');

    try {
      // Subir imagen
      const fileFormData = new FormData();
      fileFormData.append('file', imagen);
      fileFormData.append('title', titulo);

      const fileResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: fileFormData
      });

      if (!fileResponse.ok) {
        throw new Error('Error al subir la imagen');
      }

      const fileData = await fileResponse.json();
      const imagenId = fileData.data?.id;

      // Crear registro
      const btnData = {
        titulo,
        url,
        imagen: imagenId,
        seccion,
        orden,
      };

      const btnResponse = await fetch(`${window.DIRECTUS_URL}/items/sistemas_informaticos_botones`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(btnData)
      });

      if (!btnResponse.ok) {
        throw new Error('Error al crear el botón');
      }

      showStatus('Botón publicado correctamente', 'success');
      
      setTimeout(() => {
        closeSistemaUploadModal();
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
      closeSistemaUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openSistemaUploadModal = openSistemaUploadModal;
window.closeSistemaUploadModal = closeSistemaUploadModal;

console.log('sistema-upload-modal.js cargado');