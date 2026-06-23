function openCursoIaasUploadModal() {
  if (document.querySelector('[data-curso-iaas-upload-modal]')) {
    document.querySelector('[data-curso-iaas-upload-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-curso-iaas-upload-modal>
      <div class="modal-overlay" onclick="closeCursoIaasUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeCursoIaasUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Contenido</h2>
          <p>Sube un video o archivo para el curso</p>
        </div>

        <form id="curso-iaas-upload-form" class="upload-form">
          <div class="form-group">
            <label for="curso-iaas-titulo">Título *</label>
            <input type="text" id="curso-iaas-titulo" name="titulo" required placeholder="Ej: Módulo 1 - Introducción" />
          </div>

          <div class="form-group">
            <label for="curso-iaas-imagen">Imagen de Portada *</label>
            <div class="file-input-wrapper">
              <input type="file" id="curso-iaas-imagen" name="imagen" accept="image/*" required />
              <div class="file-info" id="curso-iaas-imagen-info"></div>
            </div>
          </div>

          <div class="form-group">
            <label for="curso-iaas-video">Video (opcional)</label>
            <div class="file-input-wrapper">
              <input type="file" id="curso-iaas-video" name="video" accept="video/*" />
              <div class="file-info" id="curso-iaas-video-info"></div>
            </div>
            <small class="help-text">Sube un archivo o un video</small>
          </div>

          <div class="form-group">
            <label for="curso-iaas-archivo">Archivo PDF/Documento (opcional)</label>
            <div class="file-input-wrapper">
              <input type="file" id="curso-iaas-archivo" name="archivo" accept=".pdf,.doc,.docx,.ppt,.pptx" />
              <div class="file-info" id="curso-iaas-archivo-info"></div>
            </div>
          </div>

          <div class="upload-status" id="curso-iaas-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeCursoIaasUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="curso-iaas-btn-submit">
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
  
  initCursoIaasUploadModalLogic();
}

function closeCursoIaasUploadModal() {
  const modal = document.querySelector('[data-curso-iaas-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initCursoIaasUploadModalLogic() {
  const form = document.getElementById('curso-iaas-upload-form');
  const imagenInput = document.getElementById('curso-iaas-imagen');
  const imagenInfo = document.getElementById('curso-iaas-imagen-info');
  const videoInput = document.getElementById('curso-iaas-video');
  const videoInfo = document.getElementById('curso-iaas-video-info');
  const archivoInput = document.getElementById('curso-iaas-archivo');
  const archivoInfo = document.getElementById('curso-iaas-archivo-info');
  const status = document.getElementById('curso-iaas-upload-status');
  const btnSubmit = document.getElementById('curso-iaas-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  // Mostrar info de archivos
  imagenInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && imagenInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      imagenInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  videoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && videoInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      videoInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  archivoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && archivoInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      archivoInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const url = formData.get('url');
    const imagenFile = imagenInput.files?.[0];
    const videoFile = videoInput.files?.[0];
    const archivoFile = archivoInput.files?.[0];

    if (!titulo || !imagenFile) {
      showStatus('El título y la imagen son obligatorios', 'error');
      return;
    }

    if (!videoFile && !url && !archivoFile) {
      showStatus('Debes subir al menos un video o archivo', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo contenido...', 'success');

    try {
      // Subir imagen
      const imagenFormData = new FormData();
      imagenFormData.append('file', imagenFile);
      imagenFormData.append('title', `Portada - ${titulo}`);

      const imagenResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: imagenFormData
      });

      if (!imagenResponse.ok) throw new Error('Error al subir la imagen');

      const imagenData = await imagenResponse.json();
      const imagenId = imagenData.data?.id;

      const contentData = {
        titulo,
        imagen: imagenId,
        url: url || null,
        fecha_subida: new Date().toISOString()
      };

      // Subir video si existe
      if (videoFile) {
        showStatus('Subiendo video...', 'success');
        const videoFormData = new FormData();
        videoFormData.append('file', videoFile);
        videoFormData.append('title', `Video - ${titulo}`);

        const videoResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Cookie': document.cookie },
          body: videoFormData
        });

        if (!videoResponse.ok) throw new Error('Error al subir el video');

        const videoData = await videoResponse.json();
        contentData.video = videoData.data?.id;
      }

      // Subir archivo si existe
      if (archivoFile) {
        showStatus('Subiendo archivo...', 'success');
        const archivoFormData = new FormData();
        archivoFormData.append('file', archivoFile);
        archivoFormData.append('title', `Archivo - ${titulo}`);

        const archivoResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Cookie': document.cookie },
          body: archivoFormData
        });

        if (!archivoResponse.ok) throw new Error('Error al subir el archivo');

        const archivoData = await archivoResponse.json();
        contentData.archivo = archivoData.data?.id;
      }

      // Crear registro
      const contentResponse = await fetch(`${window.DIRECTUS_URL}/items/curso_prevencion_iaas`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(contentData)
      });

      if (!contentResponse.ok) throw new Error('Error al crear el contenido');

      showStatus('Contenido publicado correctamente', 'success');
      
      setTimeout(() => {
        closeCursoIaasUploadModal();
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
      closeCursoIaasUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openCursoIaasUploadModal = openCursoIaasUploadModal;
window.closeCursoIaasUploadModal = closeCursoIaasUploadModal;

console.log('curso-iaas-upload-modal.js cargado');