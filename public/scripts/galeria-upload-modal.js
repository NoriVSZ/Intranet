/**
 * galeria-upload-modal.js
 * Modal genérico para subir artículos de galería con múltiples imágenes/videos
 * Reutilizable para diferentes colecciones
 */

/**
 * Abre el modal de subida de galería
 * @param {string} collectionName - Nombre de la colección principal (ej: 'relaciones_publicas_galeria')
 * @param {string} collectionMedios - Nombre de la colección de medios (ej: 'relaciones_publicas_galeria_medios')
 * @param {string} modalTitle - Título del modal (ej: 'Agregar Artículo de Galería')
 */
function openGaleriaUploadModal(collectionName = 'subdireccion_enfermeria_galeria', 
                                 collectionMedios = 'subdireccion_enfermeria_galeria_medios',
                                 modalTitle = 'Agregar Artículo de Galería') {
  // Guardar referencias globales para usar en el submit
  window.currentGaleriaCollection = collectionName;
  window.currentGaleriaMediosCollection = collectionMedios;

  // Evitar múltiples modales
  if (document.querySelector('[data-galeria-upload-modal]')) {
    document.querySelector('[data-galeria-upload-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-galeria-upload-modal>
      <div class="modal-overlay" onclick="closeGaleriaUploadModal()"></div>
      <div class="modal-content galeria-upload-modal-content">
        <button class="modal-close" onclick="closeGaleriaUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>${modalTitle}</h2>
          <p>Sube la portada y las imágenes/videos del artículo</p>
        </div>

        <form id="galeria-upload-form" class="upload-form">
          <!-- Título -->
          <div class="form-group">
            <label for="galeria-titulo">Título del Artículo *</label>
            <input 
              type="text" 
              id="galeria-titulo" 
              name="titulo" 
              required 
              placeholder="Ej: Jornada de Capacitación 2024"
            />
          </div>

          <!-- Imagen Portada -->
          <div class="form-group">
            <label for="galeria-portada">Imagen de Portada *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="galeria-portada" 
                name="portada" 
                accept="image/*"
                required 
              />
              <div class="file-info" id="portada-file-info"></div>
            </div>
            <small class="help-text">Esta imagen se mostrará como thumbnail en la galería</small>
          </div>

          <!-- Galería de Medios (Múltiple) -->
          <div class="form-group">
            <label for="galeria-medios">Imágenes y Videos *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="galeria-medios" 
                name="medios" 
                accept="image/*,video/*"
                multiple
                required 
              />
              <div class="file-info" id="medios-file-info"></div>
            </div>
            <small class="help-text">Puedes seleccionar múltiples archivos (imágenes y videos)</small>
          </div>

          <!-- Preview de archivos seleccionados -->
          <div class="medios-preview" id="medios-preview"></div>

          <!-- Orden -->
          <div class="form-group">
            <label for="galeria-orden">Orden de visualización</label>
            <input 
              type="number" 
              id="galeria-orden" 
              name="orden" 
              value="0"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar los artículos (menor número = aparece primero)</small>
          </div>

          <div class="upload-status" id="galeria-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeGaleriaUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="galeria-btn-submit">
              <span class="btn-text">Publicar Artículo</span>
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
  
  initGaleriaUploadModalLogic();
}

function closeGaleriaUploadModal() {
  const modal = document.querySelector('[data-galeria-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
      // Limpiar referencias
      window.currentGaleriaCollection = null;
      window.currentGaleriaMediosCollection = null;
    }, 300);
  }
}

function initGaleriaUploadModalLogic() {
  const form = document.getElementById('galeria-upload-form');
  const portadaInput = document.getElementById('galeria-portada');
  const portadaInfo = document.getElementById('portada-file-info');
  const mediosInput = document.getElementById('galeria-medios');
  const mediosInfo = document.getElementById('medios-file-info');
  const mediosPreview = document.getElementById('medios-preview');
  const status = document.getElementById('galeria-upload-status');
  const btnSubmit = document.getElementById('galeria-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  // Mostrar info de la portada
  portadaInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && portadaInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      portadaInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  // Mostrar info de los medios múltiples
  let selectedMedios = [];
  
  mediosInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    selectedMedios = files;
    
    if (mediosInfo) {
      const totalSize = (files.reduce((acc, file) => acc + file.size, 0) / 1024 / 1024).toFixed(2);
      mediosInfo.textContent = `${files.length} archivo(s) seleccionado(s) (${totalSize} MB)`;
    }
    
    // Generar preview
    renderMediosPreview(files, mediosPreview);
  });

  // Manejar submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const portadaFile = portadaInput.files?.[0];
    const orden = parseInt(formData.get('orden')) || 0;

    // Validaciones
    if (!titulo) {
      showStatus('El título es obligatorio', 'error');
      return;
    }

    if (!portadaFile) {
      showStatus('La imagen de portada es obligatoria', 'error');
      return;
    }

    if (selectedMedios.length === 0) {
      showStatus('Debes seleccionar al menos una imagen o video', 'error');
      return;
    }

    // Validar tamaño total (50MB max)
    const totalSize = selectedMedios.reduce((acc, file) => acc + file.size, 0);
    if (totalSize > 50 * 1024 * 1024) {
      showStatus('El tamaño total no debe superar los 50MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo artículo de galería...', 'success');

    try {
      // Obtener colecciones desde variables globales
      const collectionName = window.currentGaleriaCollection || 'subdireccion_enfermeria_galeria';
      const collectionMedios = window.currentGaleriaMediosCollection || 'subdireccion_enfermeria_galeria_medios';

      // Paso 1: Subir portada
      const portadaFormData = new FormData();
      portadaFormData.append('file', portadaFile);
      portadaFormData.append('title', `Portada - ${titulo}`);

      const portadaResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: portadaFormData
      });

      if (!portadaResponse.ok) {
        throw new Error('Error al subir la portada');
      }

      const portadaData = await portadaResponse.json();
      const portadaId = portadaData.data?.id;

      // Paso 2: Crear el artículo de galería
      const articuloData = {
        titulo,
        imagen_portada: portadaId,
        orden,
        fecha_subida: new Date().toISOString()
      };

      const articuloResponse = await fetch(`${window.DIRECTUS_URL}/items/${collectionName}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(articuloData)
      });

      if (!articuloResponse.ok) {
        throw new Error('Error al crear el artículo');
      }

      const articuloDataResponse = await articuloResponse.json();
      const articuloId = articuloDataResponse.data?.id;

      // Paso 3: Subir cada medio y crear registros
      showStatus(`Subiendo ${selectedMedios.length} archivos...`, 'success');
      
      for (let i = 0; i < selectedMedios.length; i++) {
        const medio = selectedMedios[i];
        const esVideo = medio.type.startsWith('video/');
        
        showStatus(`Subiendo archivo ${i + 1} de ${selectedMedios.length}...`, 'success');

        // Subir archivo
        const medioFormData = new FormData();
        medioFormData.append('file', medio);
        medioFormData.append('title', `${titulo} - ${medio.name}`);

        const medioResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Cookie': document.cookie },
          body: medioFormData
        });

        if (!medioResponse.ok) {
          throw new Error(`Error al subir el archivo ${medio.name}`);
        }

        const medioData = await medioResponse.json();
        const medioFileId = medioData.data?.id;

        // Crear registro en la colección de medios
        const medioRecordData = {
          galeria_id: articuloId,  // Cambiado de articulo_id a galeria_id para consistencia
          archivo: medioFileId,
          tipo_medio: esVideo ? 'video' : 'imagen',
          orden: i
        };

        const medioRecordResponse = await fetch(`${window.DIRECTUS_URL}/items/${collectionMedios}`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'Cookie': document.cookie
          },
          body: JSON.stringify(medioRecordData)
        });

        if (!medioRecordResponse.ok) {
          throw new Error(`Error al crear el registro del archivo ${medio.name}`);
        }
      }

      showStatus('Artículo publicado correctamente', 'success');
      
      setTimeout(() => {
        closeGaleriaUploadModal();
        location.reload();
      }, 1000);

    } catch (error) {
      console.error('Error detallado:', error);
      showStatus(`Error: ${error.message}`, 'error');
      setLoading(false);
    }
  });

  function renderMediosPreview(files, container) {
    if (!container) return;
    
    container.innerHTML = '';
    container.className = 'medios-preview';
    
    files.forEach((file, index) => {
      const esVideo = file.type.startsWith('video/');
      const item = document.createElement('div');
      item.className = 'medio-preview-item';
      
      const icon = esVideo ? '🎥' : '🖼️';
      const tipo = esVideo ? 'Video' : 'Imagen';
      const size = (file.size / 1024 / 1024).toFixed(2);
      
      item.innerHTML = `
        <span class="medio-icon">${icon}</span>
        <div class="medio-info">
          <span class="medio-name">${file.name}</span>
          <span class="medio-meta">${tipo} • ${size} MB</span>
        </div>
      `;
      
      container.appendChild(item);
    });
  }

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
      closeGaleriaUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales
window.openGaleriaUploadModal = openGaleriaUploadModal;
window.closeGaleriaUploadModal = closeGaleriaUploadModal;

console.log('galeria-upload-modal.js cargado (versión genérica)');