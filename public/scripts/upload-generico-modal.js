/**
 * upload-generico-modal.js
 * Modal genérico para subir documentos a cualquier colección simple
 */

function openGenericUploadModal(collection, sectionTitle) {
  if (document.querySelector('[data-generic-upload-modal]')) {
    document.querySelector('[data-generic-upload-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-generic-upload-modal>
      <div class="modal-overlay" onclick="closeGenericUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeGenericUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Subir Documento</h2>
          <p>${sectionTitle}</p>
        </div>

        <form id="generic-upload-form" class="upload-form">
          <div class="form-group">
            <label for="generic-titulo">Título *</label>
            <input 
              type="text" 
              id="generic-titulo" 
              name="titulo" 
              required 
              placeholder="Ej: Documento 2026"
            />
          </div>

          <div class="form-group">
            <label for="generic-archivo">Archivo *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="generic-archivo" 
                name="archivo" 
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                required
              />
              <div class="file-info" id="generic-archivo-info"></div>
            </div>
          </div>

          <div class="upload-status" id="generic-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeGenericUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="generic-btn-submit">
              <span class="btn-text">Subir</span>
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
  initGenericUploadModalLogic(collection);
}

function closeGenericUploadModal() {
  const modal = document.querySelector('[data-generic-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initGenericUploadModalLogic(collection) {
  const form = document.getElementById('generic-upload-form');
  const archivoInput = document.getElementById('generic-archivo');
  const archivoInfo = document.getElementById('generic-archivo-info');
  const status = document.getElementById('generic-status');
  const btnSubmit = document.getElementById('generic-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  archivoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && archivoInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      archivoInfo.textContent = `${file.name} (${size} MB)`;
      
      const tituloInput = document.getElementById('generic-titulo');
      if (tituloInput && !tituloInput.value) {
        tituloInput.value = file.name.replace(/\.[^/.]+$/, '');
      }
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const archivoFile = archivoInput.files?.[0];

    if (!titulo || !archivoFile) {
      showStatus('El título y el archivo son obligatorios', 'error');
      return;
    }

    if (archivoFile.size > 50 * 1024 * 1024) {
      showStatus('El archivo no debe superar los 50MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo archivo...', 'success');

    try {
      const fileFormData = new FormData();
      fileFormData.append('file', archivoFile);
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

      const docResponse = await fetch(`${window.DIRECTUS_URL}/items/${collection}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify({
          titulo,
          archivo: archivoId
        })
      });

      if (!docResponse.ok) {
        throw new Error('Error al crear el documento');
      }

      showStatus('Documento subido correctamente', 'success');
      
      setTimeout(() => {
        closeGenericUploadModal();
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
      closeGenericUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openGenericUploadModal = openGenericUploadModal;
window.closeGenericUploadModal = closeGenericUploadModal;

console.log('upload-generico-modal.js cargado');