function openDocumentoUploadModal(tabId) {
  if (document.querySelector('[data-documento-upload-modal]')) {
    document.querySelector('[data-documento-upload-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-documento-upload-modal>
      <div class="modal-overlay" onclick="closeDocumentoUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeDocumentoUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Documento</h2>
          <p>Sube un documento o video para este tab</p>
        </div>

        <form id="documento-upload-form" class="upload-form">
          <div class="form-group">
            <label for="doc-titulo">Título *</label>
            <input type="text" id="doc-titulo" name="titulo" required />
          </div>

          <div class="form-group">
            <label for="doc-archivo">Archivo *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="doc-archivo" 
                name="archivo" 
                accept=".pdf,.doc,.docx,.mp4,.avi,.mov"
                required 
              />
              <div class="file-info" id="doc-file-info"></div>
            </div>
          </div>

          <div class="form-group">
            <label for="doc-orden">Orden</label>
            <input type="number" id="doc-orden" name="orden" value="0" />
          </div>

          <div class="upload-status" id="doc-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeDocumentoUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="doc-btn-submit">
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
  
  initDocumentoUploadModalLogic(tabId);
}

function closeDocumentoUploadModal() {
  const modal = document.querySelector('[data-documento-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initDocumentoUploadModalLogic(tabId) {
  const form = document.getElementById('documento-upload-form');
  const fileInput = document.getElementById('doc-archivo');
  const fileInfo = document.getElementById('doc-file-info');
  const status = document.getElementById('doc-upload-status');
  const btnSubmit = document.getElementById('doc-btn-submit');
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
    const archivo = fileInput.files?.[0];
    const orden = parseInt(formData.get('orden')) || 0;

    if (!titulo || !archivo) {
      showStatus('Todos los campos son obligatorios', 'error');
      return;
    }

    if (archivo.size > 50 * 1024 * 1024) {
      showStatus('El archivo no debe superar los 50MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo documento...', 'success');

    try {
      // Subir archivo
      const fileFormData = new FormData();
      fileFormData.append('file', archivo);
      fileFormData.append('title', titulo);

      const fileResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: fileFormData
      });

      if (!fileResponse.ok) {
        throw new Error('Error al subir el archivo');
      }

      const fileData = await fileResponse.json();
      const archivoId = fileData.data?.id;

      // Determinar tipo de contenido
      const tipoContenido = archivo.type.startsWith('video/') ? 'video' : 'documento';

      // Crear registro
      const docData = {
        titulo,
        archivo: archivoId,
        tab_id: tabId,
        orden,
        tipo_contenido: tipoContenido,
        fecha_subida: new Date().toISOString()
      };

      const docResponse = await fetch(`${window.DIRECTUS_URL}/items/subdireccion_enfermeria_documentos`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(docData)
      });

      if (!docResponse.ok) {
        throw new Error('Error al crear el documento');
      }

      showStatus('Documento publicado correctamente', 'success');
      
      setTimeout(() => {
        closeDocumentoUploadModal();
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
      closeDocumentoUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openDocumentoUploadModal = openDocumentoUploadModal;
window.closeDocumentoUploadModal = closeDocumentoUploadModal;

console.log('documento-upload-modal.js cargado');