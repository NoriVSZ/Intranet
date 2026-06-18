function openBoletinUploadModal() {
  if (document.querySelector('[data-boletin-upload-modal]')) {
    document.querySelector('[data-boletin-upload-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-boletin-upload-modal>
      <div class="modal-overlay" onclick="closeBoletinUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeBoletinUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Subir Boletín SOMA</h2>
          <p>Sube la portada y opcionalmente el PDF</p>
        </div>

        <form id="boletin-upload-form" class="upload-form">
          <div class="form-group">
            <label for="boletin-titulo">Título *</label>
            <input type="text" id="boletin-titulo" name="titulo" required />
          </div>

          <div class="form-group">
            <label for="boletin-portada">Imagen de Portada *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="boletin-portada" 
                name="portada" 
                accept="image/*"
                required 
              />
              <div class="file-info" id="portada-file-info"></div>
            </div>
          </div>

          <div class="form-group">
            <label for="boletin-archivo">Archivo PDF (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="boletin-archivo" 
                name="archivo" 
                accept=".pdf"
              />
              <div class="file-info" id="archivo-file-info"></div>
            </div>
            <small class="help-text">Si no subes PDF, se mostrará la imagen de portada en el preview</small>
          </div>

          <div class="upload-status" id="boletin-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeBoletinUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="boletin-btn-submit">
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
  
  initBoletinUploadModalLogic();
}

function closeBoletinUploadModal() {
  const modal = document.querySelector('[data-boletin-upload-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initBoletinUploadModalLogic() {
  const form = document.getElementById('boletin-upload-form');
  const portadaInput = document.getElementById('boletin-portada');
  const portadaInfo = document.getElementById('portada-file-info');
  const archivoInput = document.getElementById('boletin-archivo');
  const archivoInfo = document.getElementById('archivo-file-info');
  const status = document.getElementById('boletin-upload-status');
  const btnSubmit = document.getElementById('boletin-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  portadaInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && portadaInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      portadaInfo.textContent = `${file.name} (${size} MB)`;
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
    
    const titulo = document.getElementById('boletin-titulo').value;
    const portadaFile = portadaInput.files?.[0];
    const archivoFile = archivoInput.files?.[0];

    if (!titulo || !portadaFile) {
      showStatus('Título y portada son obligatorios', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo boletín...', 'success');

    try {
      // Subir portada
      const portadaFormData = new FormData();
      portadaFormData.append('file', portadaFile);
      portadaFormData.append('title', `Portada - ${titulo}`);

      const portadaResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: portadaFormData
      });

      if (!portadaResponse.ok) throw new Error('Error al subir la portada');
      const portadaData = await portadaResponse.json();
      const portadaId = portadaData.data?.id;

      // Subir PDF si existe
      let archivoId = null;
      if (archivoFile) {
        const archivoFormData = new FormData();
        archivoFormData.append('file', archivoFile);
        archivoFormData.append('title', titulo);

        const archivoResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Cookie': document.cookie },
          body: archivoFormData
        });

        if (!archivoResponse.ok) throw new Error('Error al subir el PDF');
        const archivoData = await archivoResponse.json();
        archivoId = archivoData.data?.id;
      }

      // Crear item
      const itemData = {
        titulo,
        imagen_portada: portadaId,
        fecha_subida: new Date().toISOString()
      };
      if (archivoId) itemData.archivo = archivoId;

      const itemResponse = await fetch(`${window.DIRECTUS_URL}/items/soma_boletines`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(itemData)
      });

      if (!itemResponse.ok) throw new Error('Error al crear el boletín');

      showStatus('Boletín publicado correctamente', 'success');
      
      setTimeout(() => {
        closeBoletinUploadModal();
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
      closeBoletinUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openBoletinUploadModal = openBoletinUploadModal;
window.closeBoletinUploadModal = closeBoletinUploadModal;

console.log('boletin-upload-modal.js cargado');