function openSomaUploadModal(coleccion, categoriaId) {
  if (document.querySelector('[data-soma-upload-modal]')) {
    document.querySelector('[data-soma-upload-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-soma-upload-modal>
      <div class="modal-overlay" onclick="closeSomaUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeSomaUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Contenido</h2>
          <p>${categoriaId ? 'Contenido se agregará a la categoría seleccionada' : ''}</p>
        </div>

        <form id="soma-upload-form" class="upload-form">
          <div class="form-group">
            <label for="soma-titulo">Título *</label>
            <input type="text" id="soma-titulo" name="titulo" required />
          </div>

          <div class="form-group">
            <label for="soma-tipo">Tipo de Contenido *</label>
            <select id="soma-tipo" name="tipo_contenido" required>
              <option value="pdf">PDF</option>
              <option value="imagen">Imagen</option>
              <option value="video">Video</option>
              <option value="link">Link Externo</option>
              <option value="pptx">PowerPoint</option>
            </select>
          </div>

          <div class="form-group" id="soma-file-group">
            <label for="soma-archivo">Archivo *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="soma-archivo" 
                name="archivo" 
                accept=".pdf,.png,.jpg,.jpeg,.mp4,.pptx"
              />
              <div class="file-info" id="soma-file-info"></div>
            </div>
          </div>

          <div class="form-group" id="soma-url-group" style="display: none;">
            <label for="soma-url">URL *</label>
            <input 
              type="url" 
              id="soma-url" 
              name="url" 
              placeholder="https://ejemplo.com"
            />
            <small class="help-text">Solo necesario si el tipo es 'link'</small>
          </div>

          <div class="form-group">
            <label for="soma-orden">Orden</label>
            <input type="number" id="soma-orden" name="orden" value="0" />
          </div>

          <div class="upload-status" id="soma-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeSomaUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="soma-btn-submit">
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
  
  initSomaUploadModalLogic(coleccion, categoriaId);
}

function closeSomaUploadModal() {
  const modal = document.querySelector('[data-soma-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initSomaUploadModalLogic(coleccion, categoriaId) {
  const form = document.getElementById('soma-upload-form');
  const tipoSelect = document.getElementById('soma-tipo');
  const fileGroup = document.getElementById('soma-file-group');
  const urlGroup = document.getElementById('soma-url-group');
  const fileInput = document.getElementById('soma-archivo');
  const fileInfo = document.getElementById('soma-file-info');
  const status = document.getElementById('soma-upload-status');
  const btnSubmit = document.getElementById('soma-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  // Mostrar/ocultar campos según tipo
  tipoSelect.addEventListener('change', (e) => {
    if (e.target.value === 'link') {
      fileGroup.style.display = 'none';
      urlGroup.style.display = 'block';
      fileInput.removeAttribute('required');
      document.getElementById('soma-url').setAttribute('required', '');
    } else {
      fileGroup.style.display = 'block';
      urlGroup.style.display = 'none';
      fileInput.setAttribute('required', '');
      document.getElementById('soma-url').removeAttribute('required');
    }
  });

  // Mostrar info del archivo
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && fileInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      fileInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  // Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const tipoContenido = formData.get('tipo_contenido');
    const url = formData.get('url');
    const orden = parseInt(formData.get('orden')) || 0;
    const archivo = fileInput.files?.[0];

    if (!titulo || !tipoContenido) {
      showStatus('Completa los campos obligatorios', 'error');
      return;
    }

    if (tipoContenido === 'link' && !url) {
      showStatus('La URL es obligatoria para links', 'error');
      return;
    }

    if (tipoContenido !== 'link' && !archivo) {
      showStatus('El archivo es obligatorio', 'error');
      return;
    }

    if (archivo && archivo.size > 50 * 1024 * 1024) {
      showStatus('El archivo no debe superar los 50MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Publicando contenido...', 'success');

    try {
      let archivoId = null;

      // Subir archivo si es necesario
      if (archivo) {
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
        archivoId = fileData.data?.id;
      }

      // Crear item
      const itemData = {
        titulo,
        tipo_contenido: tipoContenido,
        orden,
        fecha_subida: new Date().toISOString()
      };

      // Agregar categoría si existe (M2O - solo el ID)
      if (categoriaId) {
        itemData.categoria = categoriaId;
      }

      if (archivoId) itemData.archivo = archivoId;
      if (url) itemData.url = url;

      const itemResponse = await fetch(`${window.DIRECTUS_URL}/items/${coleccion}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(itemData)
      });

      if (!itemResponse.ok) {
        throw new Error('Error al crear el item');
      }

      showStatus('Contenido publicado correctamente', 'success');
      
      setTimeout(() => {
        closeSomaUploadModal();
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
      closeSomaUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openSomaUploadModal = openSomaUploadModal;
window.closeSomaUploadModal = closeSomaUploadModal;

console.log('soma-upload-modal.js cargado');