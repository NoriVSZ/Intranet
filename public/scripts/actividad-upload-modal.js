// actividad-upload-modal.js
// Modal para subir actividades con múltiples medios

window.openActividadUploadModal = function(actividadCollection, mediosCollection, title) {
  const existingModal = document.querySelector('[data-actividad-modal]');
  if (existingModal) {
    existingModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="dynamic-upload-modal open" data-actividad-modal>
      <div class="modal-overlay" onclick="closeActividadUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeActividadUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>${title}</h2>
        </div>

        <form id="actividad-upload-form" class="upload-form">
          <div class="form-group">
            <label for="titulo">Título *</label>
            <input type="text" id="titulo" name="titulo" required placeholder="Ej: Taller de Capacitación 2024" />
          </div>

          <div class="form-group">
            <label for="descripcion">Descripción</label>
            <textarea id="descripcion" name="descripcion" rows="3" placeholder="Descripción de la actividad..."></textarea>
          </div>

          <div class="form-group">
            <label for="fecha_subida">Fecha de la Actividad *</label>
            <input type="date" id="fecha_subida" name="fecha_subida" required />
          </div>

          <div class="form-group">
            <label for="imagen_portada">Imagen de Portada</label>
            <input type="file" id="imagen_portada" name="imagen_portada" accept="image/*" />
            <div class="file-info" id="imagen_portada-info"></div>
          </div>

          <div class="form-group">
            <label for="archivo_pdf">Archivo PDF (opcional)</label>
            <input type="file" id="archivo_pdf" name="archivo_pdf" accept=".pdf" />
            <div class="file-info" id="archivo_pdf-info"></div>
          </div>

          <div class="form-group">
            <label for="medios">Galería de Medios (imágenes/videos)</label>
            <input type="file" id="medios" name="medios" accept="image/*,video/*" multiple />
            <div class="file-info" id="medios-info"></div>
          </div>

          <div class="form-group">
            <label for="orden">Orden</label>
            <input type="number" id="orden" name="orden" placeholder="Ej: 1" />
          </div>

          <div class="upload-status" id="upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeActividadUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="btn-submit">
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

  // Inicializar lógica
  initActividadUploadLogic(actividadCollection, mediosCollection);
};

function initActividadUploadLogic(actividadCollection, mediosCollection) {
  const form = document.getElementById('actividad-upload-form');
  const btnSubmit = document.getElementById('btn-submit');

  // Preview de archivos
  form.querySelectorAll('input[type="file"]').forEach(input => {
    input.addEventListener('change', (e) => {
      const files = e.target.files;
      const fileInfo = document.getElementById(`${input.name}-info`);
      
      if (files && files.length > 0 && fileInfo) {
        if (files.length === 1) {
          const size = (files[0].size / 1024 / 1024).toFixed(2);
          fileInfo.textContent = `${files[0].name} (${size} MB)`;
        } else {
          fileInfo.textContent = `${files.length} archivos seleccionados`;
        }
        fileInfo.style.color = '#2f7acf';
        fileInfo.style.fontWeight = '500';
      }
    });
  });

  // Manejar submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleActividadSubmit(form, btnSubmit, actividadCollection, mediosCollection);
  });
}

async function handleActividadSubmit(form, btnSubmit, actividadCollection, mediosCollection) {
  setLoading(true);
  showStatus('Subiendo actividad...', 'success');

  try {
    const formData = new FormData(form);
    
    // Subir imagen de portada
    let imagenPortadaId = null;
    const portadaInput = form.querySelector('input[name="imagen_portada"]');
    if (portadaInput?.files?.length > 0) {
      imagenPortadaId = await uploadFile(portadaInput.files[0]);
    }

    // Subir archivo PDF
    let archivoPdfId = null;
    const pdfInput = form.querySelector('input[name="archivo_pdf"]');
    if (pdfInput?.files?.length > 0) {
      archivoPdfId = await uploadFile(pdfInput.files[0]);
    }

    // Preparar datos de la actividad
    const actividadData = {
      titulo: formData.get('titulo'),
      descripcion: formData.get('descripcion') || '',
      fecha_subida: formData.get('fecha_subida'),
      imagen_portada: imagenPortadaId,
      archivo_pdf: archivoPdfId,
      orden: parseInt(formData.get('orden')) || 0
    };

    // Crear actividad en Directus
    const actividadResponse = await fetch(`${window.DIRECTUS_URL}/items/${actividadCollection}`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': document.cookie
      },
      body: JSON.stringify(actividadData)
    });

    if (!actividadResponse.ok) {
      const error = await actividadResponse.json();
      throw new Error(error.errors?.[0]?.message || 'Error al crear la actividad');
    }

    const actividadResult = await actividadResponse.json();
    const actividadId = actividadResult.data.id;

    // Subir medios
    const mediosInput = form.querySelector('input[name="medios"]');
    if (mediosInput?.files?.length > 0) {
      const mediosPromises = Array.from(mediosInput.files).map(async (file, index) => {
        const fileId = await uploadFile(file);
        const medioData = {
          archivo: fileId,
          actividad_id: actividadId,
          tipo_medio: file.type.startsWith('video') ? 'video' : 'imagen',
          orden: index
        };

        const medioResponse = await fetch(`${window.DIRECTUS_URL}/items/${mediosCollection}`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'Cookie': document.cookie
          },
          body: JSON.stringify(medioData)
        });

        if (!medioResponse.ok) {
          throw new Error(`Error al subir medio: ${file.name}`);
        }
      });

      await Promise.all(mediosPromises);
    }

    showStatus('Actividad publicada correctamente', 'success');

    setTimeout(() => {
      closeActividadUploadModal();
      location.reload();
    }, 1500);

  } catch (error) {
    console.error('Error:', error);
    showStatus(`Error: ${error.message}`, 'error');
    setLoading(false);
  }
}

async function uploadFile(file) {
  const fileFormData = new FormData();
  fileFormData.append('file', file);
  fileFormData.append('title', file.name);

  const response = await fetch(`${window.DIRECTUS_URL}/files`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Cookie': document.cookie },
    body: fileFormData
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error('Error en upload:', errorData);
    throw new Error(`Error al subir ${file.name}`);
  }

  const data = await response.json();
  return data.data.id;
}

function setLoading(isLoading) {
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');
  
  if (btnSubmit) btnSubmit.disabled = isLoading;
  if (btnText && btnLoading) {
    btnText.style.display = isLoading ? 'none' : 'inline';
    btnLoading.style.display = isLoading ? 'flex' : 'none';
  }
}

function showStatus(message, type) {
  const status = document.getElementById('upload-status');
  if (status) {
    status.textContent = message;
    status.className = `upload-status show ${type}`;
  }
}

function closeActividadUploadModal() {
  const modal = document.querySelector('[data-actividad-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

window.closeActividadUploadModal = closeActividadUploadModal;