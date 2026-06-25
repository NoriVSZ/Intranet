/**
 * acreditacion-documento-modal.js
 * Modal para subir documentos a una categoría específica de acreditación
 */

function openDocumentoModal(categoriaId, categoriaNombre) {
  if (document.querySelector('[data-documento-modal]')) {
    document.querySelector('[data-documento-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-documento-modal data-categoria-id="${categoriaId}">
      <div class="modal-overlay" onclick="closeDocumentoModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeDocumentoModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Documento</h2>
          <p>Categoría: <strong>${categoriaNombre}</strong></p>
        </div>

        <form id="documento-form" class="upload-form">
          <div class="form-group">
            <label for="doc-titulo">Título del Documento *</label>
            <input 
              type="text" 
              id="doc-titulo" 
              name="titulo" 
              required 
              placeholder="Ej: Protocolo de atención 2026"
            />
          </div>

          <div class="form-group">
            <label for="doc-archivo">Archivo *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="doc-archivo" 
                name="archivo" 
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                required
              />
              <div class="file-info" id="doc-archivo-info"></div>
            </div>
          </div>

          <div class="form-group">
            <label for="doc-orden">Orden</label>
            <input 
              type="number" 
              id="doc-orden" 
              name="orden" 
              value="0"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar dentro de la categoría</small>
          </div>

          <div class="upload-status" id="documento-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeDocumentoModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="documento-btn-submit">
              <span class="btn-text">Subir Documento</span>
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
  initDocumentoModalLogic(categoriaId);
}

function closeDocumentoModal() {
  const modal = document.querySelector('[data-documento-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initDocumentoModalLogic(categoriaId) {
  const form = document.getElementById('documento-form');
  const archivoInput = document.getElementById('doc-archivo');
  const archivoInfo = document.getElementById('doc-archivo-info');
  const status = document.getElementById('documento-status');
  const btnSubmit = document.getElementById('documento-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  archivoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && archivoInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      archivoInfo.textContent = `${file.name} (${size} MB)`;
      
      // Auto-rellenar título con el nombre del archivo
      const tituloInput = document.getElementById('doc-titulo');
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
    const orden = parseInt(formData.get('orden')) || 0;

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
      // 1. Subir archivo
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

      showStatus('Creando registro del documento...', 'success');

      // 2. Crear documento vinculado a la categoría
      const docResponse = await fetch(`${window.DIRECTUS_URL}/items/acreditacion_documentos`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify({
          titulo,
          archivo: archivoId,
          categoria: categoriaId,
          orden
        })
      });

      if (!docResponse.ok) {
        throw new Error('Error al crear el documento');
      }

      showStatus('Documento agregado correctamente', 'success');
      
      setTimeout(() => {
        closeDocumentoModal();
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
      closeDocumentoModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openDocumentoModal = openDocumentoModal;
window.closeDocumentoModal = closeDocumentoModal;

console.log('acreditacion-documento-modal.js cargado');