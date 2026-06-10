/**
 * qr-modify-modal.js
 * Modal simple para modificar el código QR de convenio cafetería
 * Solo permite cambiar la imagen, no eliminar
 */

function openQrModifyModal() {
  // Evitar múltiples modales
  if (document.querySelector('[data-qr-modal]')) {
    document.querySelector('[data-qr-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-qr-modal>
      <div class="modal-overlay" onclick="closeQrModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeQrModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Modificar Código QR</h2>
          <p>Sube la nueva imagen del código QR</p>
        </div>

        <form id="qr-form" class="upload-form">
          <div class="form-group">
            <label for="qr-imagen">Nueva Imagen QR *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="qr-imagen" 
                name="imagen_qr" 
                accept="image/*"
                required 
              />
              <div class="file-info" id="qr-file-info"></div>
            </div>
            <small class="help-text">Formatos: PNG, JPG, JPEG (máx. 5MB)</small>
          </div>

          <div class="upload-status" id="qr-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeQrModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="qr-btn-submit">
              <span class="btn-text">Actualizar QR</span>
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
  
  initQrModalLogic();
}

function closeQrModal() {
  const modal = document.querySelector('[data-qr-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initQrModalLogic() {
  const form = document.getElementById('qr-form');
  const fileInput = document.getElementById('qr-imagen');
  const fileInfo = document.getElementById('qr-file-info');
  const status = document.getElementById('qr-status');
  const btnSubmit = document.getElementById('qr-btn-submit');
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
    
    const file = fileInput.files?.[0];
    
    if (!file) {
      showStatus('Debes seleccionar una imagen', 'error');
      return;
    }

    // Validar tamaño (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      showStatus('La imagen no debe superar los 5MB', 'error');
      return;
    }

    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
      showStatus('Solo se permiten imágenes', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo nueva imagen QR...', 'success');

    try {
      // Paso 1: Subir archivo a Directus Files
      const fileFormData = new FormData();
      fileFormData.append('file', file);
      fileFormData.append('title', 'QR Convenio Cafetería');
      fileFormData.append('description', 'Código QR del convenio de cafetería');

      const fileResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: fileFormData
      });

      if (!fileResponse.ok) {
        const errorData = await fileResponse.json().catch(() => ({}));
        console.error('Error al subir archivo:', errorData);
        throw new Error('Error al subir la imagen');
      }

      const fileData = await fileResponse.json();
      const fileId = fileData.data?.id;

      if (!fileId) {
        throw new Error('No se obtuvo el ID del archivo subido');
      }

      // Paso 2: Crear/Actualizar registro en la colección
      // Primero buscamos si ya existe un registro
      const existingResponse = await fetch(`${window.DIRECTUS_URL}/items/convenio_cafeteria_qr?limit=1&sort=-fecha_actualizacion`, {
        credentials: 'include',
        headers: { 'Cookie': document.cookie }
      });

      let response;
      
      if (existingResponse.ok) {
        const existingData = await existingResponse.json();
        
        if (existingData.data && existingData.data.length > 0) {
          // Actualizar el registro existente
          const existingId = existingData.data[0].id;
          response = await fetch(`${window.DIRECTUS_URL}/items/convenio_cafeteria_qr/${existingId}`, {
            method: 'PATCH',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
              'Cookie': document.cookie
            },
            body: JSON.stringify({
              imagen_qr: fileId,
              fecha_actualizacion: new Date().toISOString()
            })
          });
        } else {
          // Crear nuevo registro
          response = await fetch(`${window.DIRECTUS_URL}/items/convenio_cafeteria_qr`, {
            method: 'POST',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
              'Cookie': document.cookie
            },
            body: JSON.stringify({
              imagen_qr: fileId,
              fecha_actualizacion: new Date().toISOString()
            })
          });
        }
      } else {
        // Si falla la consulta, crear nuevo
        response = await fetch(`${window.DIRECTUS_URL}/items/convenio_cafeteria_qr`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'Cookie': document.cookie
          },
          body: JSON.stringify({
            imagen_qr: fileId,
            fecha_actualizacion: new Date().toISOString()
          })
        });
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Error al actualizar registro:', errorData);
        throw new Error('Error al actualizar el registro');
      }

      showStatus('Código QR actualizado correctamente', 'success');
      
      setTimeout(() => {
        closeQrModal();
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
      closeQrModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales
window.openQrModifyModal = openQrModifyModal;
window.closeQrModal = closeQrModal;