function openVideoUploadModal() {
  // Evitar múltiples modales
  if (document.querySelector('[data-video-upload-modal]')) {
    document.querySelector('[data-video-upload-modal]').classList.add('open');
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-video-upload-modal>
      <div class="modal-overlay" onclick="closeVideoUploadModal()"></div>
      <div class="modal-content video-upload-modal-content">
        <button class="modal-close" onclick="closeVideoUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Video Clínico</h2>
          <p>Sube un video o ingresa una URL de YouTube</p>
        </div>

        <form id="video-upload-form" class="upload-form">
          <!-- Título -->
          <div class="form-group">
            <label for="video-titulo">Título *</label>
            <input 
              type="text" 
              id="video-titulo" 
              name="titulo" 
              required 
              placeholder="Ej: Procedimiento de cateterismo"
            />
          </div>

          <!-- Imagen -->
          <div class="form-group">
            <label for="video-imagen">Imagen *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="video-imagen" 
                name="imagen" 
                accept="image/*"
              />
              <div class="file-info" id="imagen-file-info"></div>
            </div>
            <small class="help-text">Imagen que se mostrará como thumbnail del video</small>
          </div>

          <!-- Video (archivo) -->
          <div class="form-group">
            <label for="video-archivo">Subir Video</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="video-archivo" 
                name="video" 
                accept="video/*"
              />
              <div class="file-info" id="video-file-info"></div>
            </div>
            <small class="help-text">Opcional: Sube un archivo de video (MP4, WebM, etc.)</small>
          </div>

          <!-- Separador -->
          <div class="form-divider">
            <span>O</span>
          </div>

          <!-- URL de YouTube -->
          <div class="form-group">
            <label for="video-url">URL de YouTube</label>
            <input 
              type="url" 
              id="video-url" 
              name="url" 
              placeholder="https://www.youtube.com/watch?v=..."
            />
            <small class="help-text">Opcional: Ingresa una URL de YouTube si no vas a subir un archivo</small>
          </div>

          <!-- Duración -->
          <div class="form-group">
            <label for="video-duracion">Duración (segundos)</label>
            <input 
              type="number" 
              id="video-duracion" 
              name="duracion" 
              min="0"
              placeholder="Ej: 180"
            />
            <small class="help-text">Duración del video en segundos (opcional)</small>
          </div>

          <div class="upload-status" id="video-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeVideoUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="video-btn-submit">
              <span class="btn-text">Publicar Video</span>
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
  
  initVideoUploadModalLogic();
}

function closeVideoUploadModal() {
  const modal = document.querySelector('[data-video-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initVideoUploadModalLogic() {
  const form = document.getElementById('video-upload-form');
  const imagenInput = document.getElementById('video-imagen');
  const imagenInfo = document.getElementById('imagen-file-info');
  const videoInput = document.getElementById('video-archivo');
  const videoInfo = document.getElementById('video-file-info');
  const urlInput = document.getElementById('video-url');
  const status = document.getElementById('video-upload-status');
  const btnSubmit = document.getElementById('video-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  // Mostrar info de la imagen
  imagenInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && imagenInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      imagenInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  // Mostrar info del video
  videoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && videoInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      videoInfo.textContent = `${file.name} (${size} MB)`;
      
      // Si hay video, limpiar URL
      if (file.size > 0) {
        urlInput.value = '';
      }
    }
  });

  // Si hay URL, limpiar video
  urlInput.addEventListener('input', (e) => {
    if (e.target.value.trim()) {
      videoInput.value = '';
      if (videoInfo) videoInfo.textContent = '';
    }
  });

  // Manejar submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const imagenFile = imagenInput.files?.[0];
    const videoFile = videoInput.files?.[0];
    const url = urlInput.value?.trim() || null;
    const duracion = parseInt(formData.get('duracion')) || null;

    // Validaciones
    if (!titulo) {
      showStatus('El título es obligatorio', 'error');
      return;
    }

    if (!imagenFile) {
      showStatus('La imagen es obligatoria', 'error');
      return;
    }

    if (!videoFile && !url) {
      showStatus('Debes subir un video o ingresar una URL de YouTube', 'error');
      return;
    }

    if (videoFile && url) {
      showStatus('Solo puedes subir un video O ingresar una URL, no ambos', 'error');
      return;
    }

    // Validar tamaño del video (100MB max)
    if (videoFile && videoFile.size > 100 * 1024 * 1024) {
      showStatus('El video no debe superar los 100MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo video...', 'success');

    try {
      // Paso 1: Subir imagen
      const imagenFormData = new FormData();
      imagenFormData.append('file', imagenFile);
      imagenFormData.append('title', `Imagen - ${titulo}`);

      const imagenResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: imagenFormData
      });

      if (!imagenResponse.ok) {
        throw new Error('Error al subir la imagen');
      }

      const imagenData = await imagenResponse.json();
      const imagenId = imagenData.data?.id;

      // Paso 2: Subir video (si aplica)
      let videoId = null;
      
      if (videoFile) {
        showStatus('Subiendo archivo de video...', 'success');
        
        const videoFormData = new FormData();
        videoFormData.append('file', videoFile);
        videoFormData.append('title', titulo);

        const videoResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Cookie': document.cookie },
          body: videoFormData
        });

        if (!videoResponse.ok) {
          throw new Error('Error al subir el video');
        }

        const videoData = await videoResponse.json();
        videoId = videoData.data?.id;
      }

      // Paso 3: Crear el registro del video
      const videoData = {
        titulo,
        imagen: imagenId,
        video: videoId,
        url: url,
        duracion: duracion,
        fecha_subida: new Date().toISOString()
      };

      const videoResponse = await fetch(`${window.DIRECTUS_URL}/items/vds_contenido_clinico`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(videoData)
      });

      if (!videoResponse.ok) {
        throw new Error('Error al crear el registro del video');
      }

      showStatus('Video publicado correctamente', 'success');
      
      setTimeout(() => {
        closeVideoUploadModal();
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
      closeVideoUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales
window.openVideoUploadModal = openVideoUploadModal;
window.closeVideoUploadModal = closeVideoUploadModal;

console.log('video-upload-modal.js cargado');