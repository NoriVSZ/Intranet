function openUniversidadUploadModal() {
  if (document.querySelector('[data-universidad-modal]')) {
    document.querySelector('[data-universidad-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-universidad-modal>
      <div class="modal-overlay" onclick="closeUniversidadUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeUniversidadUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Universidad</h2>
          <p>Añade una universidad en convenio con su logo</p>
        </div>

        <form id="universidad-form" class="upload-form">
          <div class="form-group">
            <label for="universidad-nombre">Nombre de la Universidad *</label>
            <input type="text" id="universidad-nombre" name="nombre" required placeholder="Ej: Universidad de Chile" />
          </div>

          <div class="form-group">
            <label for="universidad-logo">Logo *</label>
            <div class="file-input-wrapper">
              <input type="file" id="universidad-logo" name="logo" accept="image/*" required />
              <div class="file-info" id="universidad-logo-info"></div>
            </div>
          </div>

          <div class="form-group">
            <label for="universidad-orden">Orden</label>
            <input type="number" id="universidad-orden" name="orden" value="0" placeholder="0" />
          </div>

          <div class="upload-status" id="universidad-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeUniversidadUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="universidad-btn-submit">
              <span class="btn-text">Publicar Universidad</span>
              <span class="btn-loading" style="display: none;">
                <span class="spinner"></span> Publicando...
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  initUniversidadUploadModalLogic();
}

function closeUniversidadUploadModal() {
  const modal = document.querySelector('[data-universidad-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initUniversidadUploadModalLogic() {
  const form = document.getElementById('universidad-form');
  const logoInput = document.getElementById('universidad-logo');
  const logoInfo = document.getElementById('universidad-logo-info');
  const status = document.getElementById('universidad-upload-status');
  const btnSubmit = document.getElementById('universidad-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  logoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && logoInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      logoInfo.textContent = `${file.name} (${size} MB)`;
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const nombre = formData.get('nombre');
    const logoFile = logoInput.files?.[0];
    const orden = parseInt(formData.get('orden')) || 0;

    if (!nombre || !logoFile) {
      showStatus('El nombre y el logo son obligatorios', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo universidad...', 'success');

    try {
      const logoFormData = new FormData();
      logoFormData.append('file', logoFile);
      logoFormData.append('title', `Logo - ${nombre}`);

      const logoResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: logoFormData
      });

      if (!logoResponse.ok) throw new Error('Error al subir el logo');

      const logoData = await logoResponse.json();

      const universidadData = {
        nombre,
        logo: logoData.data?.id,
        orden
      };

      const response = await fetch(`${window.DIRECTUS_URL}/items/subdireccion_educacion_universidades`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(universidadData)
      });

      if (!response.ok) throw new Error('Error al publicar la universidad');

      showStatus('Universidad publicada correctamente', 'success');
      
      setTimeout(() => {
        closeUniversidadUploadModal();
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
      closeUniversidadUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openUniversidadUploadModal = openUniversidadUploadModal;
window.closeUniversidadUploadModal = closeUniversidadUploadModal;

console.log('universidad-upload-modal.js cargado');