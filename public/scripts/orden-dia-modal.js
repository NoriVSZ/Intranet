/**
 * orden-dia-modal.js
 * Modal para subir Orden del Día a Directus
 */
const DIRECTUS_URL = window.DIRECTUS_URL || 'http://intranet-directus:8055';

function openOrdenDiaModal() {
  // Verificar si ya existe
  if (document.querySelector('[data-orden-dia-modal]')) {
    document.querySelector('[data-orden-dia-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  // Fecha de hoy por defecto
  const today = new Date().toISOString().split('T')[0];

  const modalHTML = `
    <div class="upload-modal open" data-orden-dia-modal>
      <div class="modal-overlay" onclick="closeOrdenDiaModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeOrdenDiaModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Subir Orden del Día</h2>
          <p>Publica una nueva orden del día para el hospital</p>
        </div>

        <form id="orden-dia-form" class="upload-form">
          <div class="form-group">
            <label for="nombre_documento">Nombre del Documento *</label>
            <input 
              type="text" 
              id="nombre_documento" 
              name="nombre_del_documento" 
              required 
              placeholder="Ej: Orden del Día N° 123 - Mayo 2026" 
            />
            <small class="help-text">Nombre descriptivo del documento</small>
          </div>

          <div class="form-group">
            <label for="fecha_subida">Fecha de Publicación *</label>
            <input 
              type="date" 
              id="fecha_subida" 
              name="fecha_subida" 
              required 
              value="${today}"
            />
          </div>

          <div class="form-group">
            <label for="archivo">Archivo PDF *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="archivo" 
                name="archivo" 
                accept=".pdf"
                required 
              />
              <div class="file-info" id="file-info"></div>
            </div>
            <small class="help-text">Formato recomendado: PDF (máx. 10MB)</small>
          </div>

          <div class="upload-status" id="upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeOrdenDiaModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="btn-submit">
              <span class="btn-text">Publicar Orden del Día</span>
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
  
  initOrdenDiaModalLogic();
}

function closeOrdenDiaModal() {
  const modal = document.querySelector('[data-orden-dia-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initOrdenDiaModalLogic() {
  const form = document.getElementById('orden-dia-form');
  const fileInput = document.getElementById('archivo');
  const fileInfo = document.getElementById('file-info');
  const uploadStatus = document.getElementById('upload-status');
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form || !fileInput) return;

  // Mostrar nombre y tamaño del archivo seleccionado
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && fileInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      
      // Validar que sea PDF
      if (file.type !== 'application/pdf') {
        fileInfo.textContent = `⚠️ ${file.name} (${size} MB) - Se recomienda PDF`;
        fileInfo.classList.add('warning');
      } else {
        fileInfo.textContent = `${file.name} (${size} MB)`;
        fileInfo.classList.remove('warning');
      }
    }
  });

  // Manejar submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const file = fileInput.files?.[0];
    const nombreDocumento = formData.get('nombre_del_documento');
    const fechaSubida = formData.get('fecha_subida');
    
    // Validaciones
    if (!file || !nombreDocumento || !fechaSubida) {
      showStatus('Por favor completa todos los campos obligatorios', 'error');
      return;
    }

    // Validar tamaño del archivo (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      showStatus('El archivo no debe superar los 10MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo orden del día...', 'success');

    try {
      // Paso 1: Subir archivo a Directus Files
      const fileFormData = new FormData();
      fileFormData.append('file', file);
      fileFormData.append('title', nombreDocumento);
      fileFormData.append('description', `Orden del Día - ${fechaSubida}`);
      fileFormData.append('folder', 'a7d0f78b-d97d-42e5-bdec-3a93334b2467');

      const fileResponse = await fetch(`${DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: fileFormData
      });

      if (!fileResponse.ok) {
        const errorData = await fileResponse.json().catch(() => ({}));
        console.error('Error al subir archivo:', errorData);
        throw new Error('Error al subir el archivo a Directus');
      }

      const fileData = await fileResponse.json();
      const fileId = fileData.data?.id;

      if (!fileId) {
        throw new Error('No se obtuvo el ID del archivo subido');
      }

      // Paso 2: Crear registro en la colección orden_del_dia
      const itemData = {
        nombre_del_documento: nombreDocumento,
        archivo: fileId,
        fecha_subida: new Date(fechaSubida).toISOString()
      };

      const itemResponse = await fetch(`${DIRECTUS_URL}/items/orden_del_dia`, {
        method: 'POST',
        credentials: 'include',
        headers: { 
          'Content-Type': 'application/json',
          'Cookie': document.cookie 
        },
        body: JSON.stringify(itemData)
      });

      if (!itemResponse.ok) {
        const errorData = await itemResponse.json().catch(() => ({}));
        console.error('Error al crear registro:', errorData);
        throw new Error('Error al crear el registro en Directus');
      }

      showStatus('Orden del día publicada correctamente', 'success');
      
      setTimeout(() => {
        closeOrdenDiaModal();
        location.reload(); // Recargar para mostrar el nuevo documento
      }, 1000);

    } catch (error) {
      console.error('Error detallado:', error);
      showStatus(`Error: ${error.message}`, 'error');
      setLoading(false);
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
      closeOrdenDiaModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales
window.openOrdenDiaModal = openOrdenDiaModal;
window.closeOrdenDiaModal = closeOrdenDiaModal;