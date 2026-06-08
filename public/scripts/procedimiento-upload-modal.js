/**
 * procedimiento-upload-modal.js
 * Modal genérico para subir documentos a las colecciones de procedimientos
 */

function openProcedimientoModal(collectionName, collectionTitle) {
  // Verificar si ya existe
  if (document.querySelector('[data-procedimiento-modal]')) {
    document.querySelector('[data-procedimiento-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const today = new Date().toISOString().split('T')[0];

  const modalHTML = `
    <div class="upload-modal open" data-procedimiento-modal data-collection="${collectionName}">
      <div class="modal-overlay" onclick="closeProcedimientoModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeProcedimientoModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Subir Documento</h2>
          <p>${collectionTitle}</p>
        </div>

        <form id="procedimiento-form" class="upload-form">
          <div class="form-group">
            <label for="titulo_documento">Título del Documento *</label>
            <input 
              type="text" 
              id="titulo_documento" 
              name="titulo_documento" 
              required 
              placeholder="Ej: Procedimiento de Gestión de Compras" 
            />
            <small class="help-text">Nombre descriptivo del documento</small>
          </div>

          <div class="form-group">
            <label for="descripcion">Descripción / Tema *</label>
            <textarea 
              id="descripcion" 
              name="descripcion" 
              rows="3"
              required 
              placeholder="Descripción breve del contenido del documento..."
            ></textarea>
          </div>

          <div class="form-group">
            <label for="fecha_subida">Fecha *</label>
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
                accept=".pdf,.doc,.docx"
                required 
              />
              <div class="file-info" id="file-info"></div>
            </div>
            <small class="help-text">Formatos: PDF, DOC, DOCX (máx. 10MB)</small>
          </div>

          <div class="upload-status" id="upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeProcedimientoModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="btn-submit">
              <span class="btn-text">Publicar Documento</span>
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
  
  initProcedimientoModalLogic();
}

function closeProcedimientoModal() {
  const modal = document.querySelector('[data-procedimiento-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initProcedimientoModalLogic() {
  const form = document.getElementById('procedimiento-form');
  const fileInput = document.getElementById('archivo');
  const fileInfo = document.getElementById('file-info');
  const uploadStatus = document.getElementById('upload-status');
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form || !fileInput) return;

  // Mostrar nombre y tamaño del archivo
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && fileInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      fileInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  // Manejar submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const file = fileInput.files?.[0];
    const tituloDocumento = formData.get('titulo_documento');
    const descripcion = formData.get('descripcion');
    const fechaSubida = formData.get('fecha_subida');
    
    // Validaciones
    if (!file || !tituloDocumento || !descripcion || !fechaSubida) {
      showStatus('Por favor completa todos los campos obligatorios', 'error');
      return;
    }

    // Validar tamaño del archivo (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      showStatus('El archivo no debe superar los 10MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo documento...', 'success');

    try {
      // Obtener la colección del modal
      const modalEl = document.querySelector('[data-procedimiento-modal]');
      const collection = modalEl?.getAttribute('data-collection');
      
      // Paso 1: Subir archivo a Directus Files
      const fileFormData = new FormData();
      fileFormData.append('file', file);
      fileFormData.append('title', tituloDocumento);
      fileFormData.append('description', descripcion);

      const fileResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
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

      // Paso 2: Crear registro en la colección
      const itemData = {
        titulo_documento: tituloDocumento,
        descripcion: descripcion,
        archivo: fileId,
        fecha_subida: new Date(fechaSubida).toISOString()
      };

      const itemResponse = await fetch(`${window.DIRECTUS_URL}/items/${collection}`, {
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

      showStatus('Documento publicado correctamente', 'success');
      
      setTimeout(() => {
        closeProcedimientoModal();
        location.reload();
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
      closeProcedimientoModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales
window.openProcedimientoModal = openProcedimientoModal;
window.closeProcedimientoModal = closeProcedimientoModal;