/**
 * formatos-upload-modal.js
 * Modal para subir archivos a las categorías de formatos FACH
 */

function openFormatoModal(categoria) {
  const categoriaNombres = {
    'senaleticas': 'Señaleticas / Letreros',
    'lomos': 'Lomos Estándar Hospital FACH'
  };

  // Evitar múltiples modales
  if (document.querySelector('[data-formato-modal]')) {
    document.querySelector('[data-formato-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-formato-modal>
      <div class="modal-overlay" onclick="closeFormatoModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeFormatoModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Archivo</h2>
          <p>Categoría: ${categoriaNombres[categoria] || categoria}</p>
        </div>

        <form id="formato-form" class="upload-form">
          <div class="form-group">
            <label for="formato-titulo">Título del Archivo *</label>
            <input 
              type="text" 
              id="formato-titulo" 
              name="titulo" 
              required 
              placeholder="Ej: Formato de Letrero Tipo A"
            />
          </div>

          <div class="form-group">
            <label for="formato-archivo">Archivo *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="formato-archivo" 
                name="archivo" 
                accept=".pdf,.ppt,.pptx,.xls,.xlsx,.doc,.docx"
                required 
              />
              <div class="file-info" id="formato-file-info"></div>
            </div>
            <small class="help-text">Formatos permitidos: PDF, PowerPoint, Excel, Word (máx. 10MB)</small>
          </div>

          <div class="form-group">
            <label for="formato-orden">Orden de visualización</label>
            <input 
              type="number" 
              id="formato-orden" 
              name="orden" 
              value="0"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar los archivos (menor número = aparece primero)</small>
          </div>

          <input type="hidden" name="categoria" value="${categoria}" />

          <div class="upload-status" id="formato-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeFormatoModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="formato-btn-submit">
              <span class="btn-text">Subir Archivo</span>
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
  
  initFormatoModalLogic();
}

function closeFormatoModal() {
  const modal = document.querySelector('[data-formato-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initFormatoModalLogic() {
  const form = document.getElementById('formato-form');
  const fileInput = document.getElementById('formato-archivo');
  const fileInfo = document.getElementById('formato-file-info');
  const status = document.getElementById('formato-status');
  const btnSubmit = document.getElementById('formato-btn-submit');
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
    const titulo = formData.get('titulo');
    const categoria = formData.get('categoria');
    const orden = parseInt(formData.get('orden')) || 0;

    if (!file) {
      showStatus('Debes seleccionar un archivo', 'error');
      return;
    }

    if (!titulo) {
      showStatus('El título es obligatorio', 'error');
      return;
    }

    // Validar tamaño (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      showStatus('El archivo no debe superar los 10MB', 'error');
      return;
    }

    // Validar tipo de archivo
    const allowedTypes = [
      'application/pdf',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedTypes.includes(file.type)) {
      showStatus('Formato de archivo no permitido', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo archivo...', 'success');

    try {
      // Paso 1: Subir archivo a Directus Files
      const fileFormData = new FormData();
      fileFormData.append('file', file);
      fileFormData.append('title', titulo);

      const fileResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: fileFormData
      });

      if (!fileResponse.ok) {
        const errorData = await fileResponse.json().catch(() => ({}));
        console.error('Error al subir archivo:', errorData);
        throw new Error('Error al subir el archivo');
      }

      const fileData = await fileResponse.json();
      const fileId = fileData.data?.id;

      if (!fileId) {
        throw new Error('No se obtuvo el ID del archivo subido');
      }

      // Paso 2: Crear registro en la colección
      const itemData = {
        titulo: titulo,
        archivo: fileId,
        categoria: categoria,
        orden: orden,
        fecha_subida: new Date().toISOString()
      };

      const itemResponse = await fetch(`${window.DIRECTUS_URL}/items/formatos_fach`, {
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

      showStatus('Archivo subido correctamente', 'success');
      
      setTimeout(() => {
        closeFormatoModal();
        location.reload();
      }, 1000);

    } catch (error) {
      console.error('Error detallado:', error);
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

  // Cerrar con Escape
  document.addEventListener('keydown', function handleEscape(e) {
    if (e.key === 'Escape') {
      closeFormatoModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales
window.openFormatoModal = openFormatoModal;
window.closeFormatoModal = closeFormatoModal;