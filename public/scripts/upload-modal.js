/**
 * upload-modal.js
 * Maneja la creación y lógica del modal de subida de archivos
 */

// Función principal para abrir el modal
function openUploadModal(collectionName = 'documentos-items', itemRelacionado = null, tipoDocumento= null) {
  // Verificar si ya existe
  if (document.querySelector('[data-upload-modal]')) {
    document.querySelector('[data-upload-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  // Crea modal dinámicamente
  const modalHTML = `
    <div class="upload-modal open" data-upload-modal data-collection="${collectionName}" data-item-relacionado="${itemRelacionado || ''}" data-tipo-documento="${tipoDocumento || ''}">
      <div class="modal-overlay" onclick="closeUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Subir Documento</h2>
          <p>Sube archivos PDF, DOCX, XLS u otros formatos permitidos</p>
        </div>

        <form id="upload-form" class="upload-form" enctype="multipart/form-data">
          <div class="form-group">
            <label for="titulo_documento">Nombre del documento *</label>
            <input type="text" id="titulo_documento" name="titulo_documento" required placeholder="Ej: Informe Mensual Mayo 2026" />
          </div>

          <div class="form-group">
            <label for="descripcion">Descripción</label>
            <textarea id="descripcion" name="descripcion" rows="3" placeholder="Descripción opcional..."></textarea>
          </div>

          <div class="form-group">
            <label for="archivo">Archivo *</label>
            <div class="file-input-wrapper">
              <input type="file" id="archivo" name="archivo" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip" required />
              <div class="file-info" id="file-info"></div>
            </div>
            <small class="help-text">Formatos: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, ZIP</small>
          </div>

          <div class="upload-status" id="upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="btn-submit">
              <span class="btn-text">Subir Archivo</span>
              <span class="btn-loading" style="display: none;"><span class="spinner"></span> Subiendo...</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  // Inicializar lógica
  initUploadModalLogic();
}

function closeUploadModal() {
  const modal = document.querySelector('[data-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initUploadModalLogic() {
  const form = document.getElementById('upload-form');
  const fileInput = document.getElementById('archivo');
  const fileInfo = document.getElementById('file-info');
  const uploadStatus = document.getElementById('upload-status');
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form || !fileInput) return;

  // Mostrar nombre del archivo seleccionado
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && fileInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      fileInfo.textContent = `${file.name}`;
    }
  });

  // Manejar submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const file = fileInput.files?.[0];
    const titulo = formData.get('titulo_documento');
    const descripcion = formData.get('descripcion');
    
    if (!file || !titulo) {
      showStatus('Por favor completa los campos obligatorios', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo archivo...', 'success');

    try {
      // Subir archivo a Directus Files
      const fileFormData = new FormData();
      fileFormData.append('file', file);
      fileFormData.append('title', titulo);
      fileFormData.append('description', descripcion || '');
      fileFormData.append('folder', '8c7b482b-59d7-4598-bfbe-faad335a45d5')

      console.log('subiendo al folder:', '8c7b482b-59d7-4598-bfbe-faad335a45d5')

      const fileResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: fileFormData
        });

      if (!fileResponse.ok) throw new Error('Error al subir el archivo');
      const fileData = await fileResponse.json();
      const fileId = fileData.data?.id;

      // Crear registro en la coleccion
      const modalEl = document.querySelector('[data-upload-modal]');
      const collection = modalEl?.getAttribute('data-collection') || 'documentos_cti';
      
      const itemData = {
        titulo_documento: titulo,
        descripcion: descripcion,
        archivo: fileId,
        fecha_subida: new Date().toISOString()
      };

      const relatedItem = modalEl?.getAttribute('data-item-relacionado');
      if (relatedItem) {
        itemData.item_relacionado = relatedItem;
      }

      const tipoDoc = modalEl?.getAttribute('data-tipo-documento');
      if (tipoDoc) {
        itemData.tipo_documento = tipoDoc;
      }

      const itemResponse = await fetch(`${window.DIRECTUS_URL}/items/${collection}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'Cookie': document.cookie },
        body: JSON.stringify(itemData)
      });

      if (!itemResponse.ok) throw new Error('Error al crear el registro');

      showStatus('Archivo subido correctamente', 'success');
      
      setTimeout(() => {
        closeUploadModal();
        form.reset();
        if (fileInfo) fileInfo.textContent = '';
        location.reload();
      }, 1000)

    } catch (error) {
        console.error('Error detallado:', error);
    
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', await error.response.json());
        }
        
        showStatus(`Error: ${error.message}`, 'error');
    }
  });

  // Funciones auxiliares
  function showStatus(message, type) {
    if (uploadStatus) {
      uploadStatus.textContent = message;
      uploadStatus.className = `upload-status show ${type}`;
    }
  }

  function setLoading(isLoading) {
    if (btnSubmit) btnSubmit.disabled = isLoading;
    if (btnText && btnLoading) {
      btnText.style.display = isLoading ? 'none' : 'inline';
      btnLoading.style.display = isLoading ? 'flex' : 'none';
    }
  }

  // Cerrar con Escape
  document.addEventListener('keydown', function handleEscape(e) {
    if (e.key === 'Escape') {
      closeUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales para que onclick las encuentre
window.openUploadModal = openUploadModal;
window.closeUploadModal = closeUploadModal;