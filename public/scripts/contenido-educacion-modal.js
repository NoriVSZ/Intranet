function openContentEditModal(tabId) {
  if (document.querySelector('[data-contenido-educacion-modal]')) {
    document.querySelector('[data-contenido-educacion-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const tabNames = {
    'h1': 'Quiénes Somos',
    'h2': 'Educación Continua',
    'h4': 'Centro de Simulación',
    'v2': 'Postulación Becas'
  };

  const modalHTML = `
    <div class="upload-modal open" data-contenido-educacion-modal>
      <div class="modal-overlay" onclick="closeContentEditModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeContentEditModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Editar ${tabNames[tabId] || 'Contenido'}</h2>
          <p>Actualiza el contenido de esta sección</p>
        </div>

        <form id="contenido-educacion-form" class="upload-form">
          <div class="form-group">
            <label for="contenido-titulo">Título</label>
            <input type="text" id="contenido-titulo" name="titulo" placeholder="Ej: Quiénes Somos" />
          </div>

          <div class="form-group">
            <label for="contenido-subtitulo">Subtítulo</label>
            <input type="text" id="contenido-subtitulo" name="subtitulo" placeholder="Subtítulo opcional" />
          </div>

          <div class="form-group">
            <label for="contenido-texto">Contenido *</label>
            <textarea 
              id="contenido-texto" 
              name="contenido" 
              rows="10"
              required
              placeholder="Escribe el contenido aquí..."
            ></textarea>
          </div>

          <div class="form-group">
            <label>Imagen Actual</label>
            <div class="file-info" id="contenido-imagen-actual" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px; margin-bottom: 0.5rem;">
              Sin imagen
            </div>
          </div>

          <div class="form-group">
            <label for="contenido-imagen">Nueva Imagen (opcional)</label>
            <div class="file-input-wrapper">
              <input type="file" id="contenido-imagen" name="imagen" accept="image/*" />
              <div class="file-info" id="contenido-imagen-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener la imagen actual</small>
          </div>

          <div class="upload-status" id="contenido-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeContentEditModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="contenido-btn-submit">
              <span class="btn-text">Guardar Cambios</span>
              <span class="btn-loading" style="display: none;">
                <span class="spinner"></span> Guardando...
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  initContentEditModalLogic(tabId);
}

function closeContentEditModal() {
  const modal = document.querySelector('[data-contenido-educacion-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

async function initContentEditModalLogic(tabId) {
  const form = document.getElementById('contenido-educacion-form');
  const imagenInput = document.getElementById('contenido-imagen');
  const imagenInfo = document.getElementById('contenido-imagen-info');
  const imagenActualDiv = document.getElementById('contenido-imagen-actual');
  const status = document.getElementById('contenido-upload-status');
  const btnSubmit = document.getElementById('contenido-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  // VERIFICAR SI YA EXISTE UN ITEM PARA ESTE TAB
  let existingItemId = null;
  let existingData = null;

  try {
    const response = await fetch(`${window.DIRECTUS_URL}/items/subdireccion_educacion_contenido?filter[tab_id][_eq]=${tabId}`, {
      credentials: 'include',
      headers: { 'Cookie': document.cookie }
    });

    if (response.ok) {
      const data = await response.json();
      if (data.data && data.data.length > 0) {
        existingItemId = data.data[0].id;
        existingData = data.data[0];

        // CARGAR DATOS EXISTENTES EN EL FORMULARIO
        document.getElementById('contenido-titulo').value = existingData.titulo || '';
        document.getElementById('contenido-subtitulo').value = existingData.subtitulo || '';
        document.getElementById('contenido-texto').value = existingData.contenido || '';

        // MOSTRAR IMAGEN ACTUAL
        if (existingData.imagen) {
          try {
            const fileResponse = await fetch(`${window.DIRECTUS_URL}/files/${existingData.imagen}`, {
              credentials: 'include',
              headers: { 'Cookie': document.cookie }
            });
            if (fileResponse.ok) {
              const fileData = await fileResponse.json();
              imagenActualDiv.textContent = fileData.data?.title || 'Imagen actual';
            }
          } catch (error) {
            console.error('Error cargando imagen:', error);
          }
        }
      }
    }
  } catch (error) {
    console.error('Error verificando item existente:', error);
  }

  imagenInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && imagenInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      imagenInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const subtitulo = formData.get('subtitulo');
    const contenido = formData.get('contenido');
    const imagenFile = imagenInput?.files?.[0];

    if (!contenido) {
      showStatus('El contenido es obligatorio', 'error');
      return;
    }

    setLoading(true);
    showStatus(existingItemId ? 'Actualizando contenido...' : 'Guardando contenido...', 'success');

    try {
      const contentData = {
        tab_id: tabId,
        titulo: titulo || null,
        subtitulo: subtitulo || null,
        contenido
      };

      // SUBIR NUEVA IMAGEN SI SE SELECCIONÓ
      if (imagenFile) {
        showStatus('Subiendo imagen...', 'success');
        const imagenFormData = new FormData();
        imagenFormData.append('file', imagenFile);
        imagenFormData.append('title', `${titulo || tabId} - Imagen`);

        const imagenResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Cookie': document.cookie },
          body: imagenFormData
        });

        if (!imagenResponse.ok) throw new Error('Error al subir la imagen');

        const imagenData = await imagenResponse.json();
        contentData.imagen = imagenData.data?.id;
      }

      let response;
      
      if (existingItemId) {
        // ACTUALIZAR ITEM EXISTENTE (PATCH)
        response = await fetch(`${window.DIRECTUS_URL}/items/subdireccion_educacion_contenido/${existingItemId}`, {
          method: 'PATCH',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'Cookie': document.cookie
          },
          body: JSON.stringify(contentData)
        });
      } else {
        // CREAR NUEVO ITEM (POST)
        response = await fetch(`${window.DIRECTUS_URL}/items/subdireccion_educacion_contenido`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'Cookie': document.cookie
          },
          body: JSON.stringify(contentData)
        });
      }

      if (!response.ok) throw new Error('Error al guardar el contenido');

      showStatus('Contenido guardado correctamente', 'success');
      
      setTimeout(() => {
        closeContentEditModal();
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
      closeContentEditModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openContentEditModal = openContentEditModal;
window.closeContentEditModal = closeContentEditModal;

console.log('contenido-educacion-modal.js cargado');