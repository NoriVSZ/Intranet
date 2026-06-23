function openCertificadoUploadModal() {
  if (document.querySelector('[data-certificado-modal]')) {
    document.querySelector('[data-certificado-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-certificado-modal>
      <div class="modal-overlay" onclick="closeCertificadoUploadModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeCertificadoUploadModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Certificado</h2>
          <p>Sube un certificado PDF</p>
        </div>

        <form id="certificado-form" class="upload-form">
          <div class="form-group">
            <label for="certificado-categoria">Categoría *</label>
            <input type="text" id="certificado-categoria" name="categoria" required placeholder="Ej: ACV 2026, Soporte Vital Pediátrico" />
            <small class="help-text">Los certificados se agruparán por categoría</small>
          </div>

          <div class="form-group">
            <label for="certificado-titulo">Título del Certificado *</label>
            <input type="text" id="certificado-titulo" name="titulo" required placeholder="Ej: Certificado Curso ACV 2026" />
          </div>

          <div class="form-group">
            <label for="certificado-archivo">Archivo PDF *</label>
            <div class="file-input-wrapper">
              <input type="file" id="certificado-archivo" name="archivo" accept=".pdf" required />
              <div class="file-info" id="certificado-archivo-info"></div>
            </div>
          </div>

          <div class="form-group">
            <label for="certificado-orden">Orden</label>
            <input type="number" id="certificado-orden" name="orden" value="0" placeholder="0" />
          </div>

          <div class="upload-status" id="certificado-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeCertificadoUploadModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="certificado-btn-submit">
              <span class="btn-text">Publicar Certificado</span>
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
  
  initCertificadoUploadModalLogic();
}

function closeCertificadoUploadModal() {
  const modal = document.querySelector('[data-certificado-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initCertificadoUploadModalLogic() {
  const form = document.getElementById('certificado-form');
  const archivoInput = document.getElementById('certificado-archivo');
  const archivoInfo = document.getElementById('certificado-archivo-info');
  const status = document.getElementById('certificado-upload-status');
  const btnSubmit = document.getElementById('certificado-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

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
    const categoria = formData.get('categoria');
    const titulo = formData.get('titulo');
    const archivoFile = archivoInput.files?.[0];
    const orden = parseInt(formData.get('orden')) || 0;

    if (!categoria || !titulo || !archivoFile) {
      showStatus('Todos los campos son obligatorios', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo certificado...', 'success');

    try {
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

      const certificadoData = {
        categoria,
        titulo,
        archivo: archivoData.data?.id,
        orden
      };

      const response = await fetch(`${window.DIRECTUS_URL}/items/subdireccion_educacion_certificados`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(certificadoData)
      });

      if (!response.ok) throw new Error('Error al publicar el certificado');

      showStatus('Certificado publicado correctamente', 'success');
      
      setTimeout(() => {
        closeCertificadoUploadModal();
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
      closeCertificadoUploadModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openCertificadoUploadModal = openCertificadoUploadModal;
window.closeCertificadoUploadModal = closeCertificadoUploadModal;

console.log('certificado-upload-modal.js cargado');