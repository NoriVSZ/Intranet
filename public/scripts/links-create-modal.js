/**
 * links-create-modal.js
 * Modal para crear nuevos links en la colección "Links"
 */

function openLinksCreateModal() {
  // Evitar múltiples modales
  if (document.querySelector('[data-links-create-modal]')) {
    document.querySelector('[data-links-create-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-links-create-modal>
      <div class="modal-overlay" onclick="closeLinksCreateModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeLinksCreateModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Nuevo Link</h2>
          <p>Completa los datos del nuevo enlace</p>
        </div>

        <form id="links-create-form" class="upload-form">
          <div class="form-group">
            <label for="create-sitio">Nombre del Sitio *</label>
            <input 
              type="text" 
              id="create-sitio" 
              name="sitio" 
              required 
              placeholder="Ej: Google"
            />
            <small class="help-text">Nombre que aparecerá en la tabla</small>
          </div>

          <div class="form-group">
            <label for="create-descripcion">Descripción</label>
            <textarea 
              id="create-descripcion" 
              name="descripcion" 
              rows="3"
              placeholder="Breve descripción del sitio (opcional)"
            ></textarea>
          </div>

          <div class="form-group">
            <label for="create-url">URL *</label>
            <input 
              type="url" 
              id="create-url" 
              name="url" 
              required 
              placeholder="https://ejemplo.com"
            />
            <small class="help-text">Debe comenzar con http:// o https://</small>
          </div>

          <div class="form-group">
            <label for="create-orden">Orden</label>
            <input 
              type="number" 
              id="create-orden" 
              name="orden" 
              value="0"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar los links (menor número = aparece primero)</small>
          </div>

          <div class="upload-status" id="create-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeLinksCreateModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="create-btn-submit">
              <span class="btn-text">Agregar Link</span>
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
  
  initLinksCreateModalLogic();
}

function closeLinksCreateModal() {
  const modal = document.querySelector('[data-links-create-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initLinksCreateModalLogic() {
  const form = document.getElementById('links-create-form');
  const status = document.getElementById('create-status');
  const btnSubmit = document.getElementById('create-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const sitio = formData.get('sitio')?.toString().trim();
    const descripcion = formData.get('descripcion')?.toString().trim() || '';
    const url = formData.get('url')?.toString().trim();
    const orden = parseInt(formData.get('orden')) || 0;

    // Validaciones
    if (!sitio) {
      showStatus('El nombre del sitio es obligatorio', 'error');
      return;
    }

    if (!url) {
      showStatus('La URL es obligatoria', 'error');
      return;
    }

    // Validar formato de URL
    try {
      new URL(url);
    } catch {
      showStatus('La URL no tiene un formato válido', 'error');
      return;
    }

    setLoading(true);
    showStatus('Creando link...', 'success');

    try {
      const itemData = {
        sitio,
        descripcion,
        url,
        orden
      };

      const response = await fetch(`${window.DIRECTUS_URL}/items/Links`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(itemData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Error al crear link:', errorData);
        throw new Error(errorData.errors?.[0]?.message || 'Error al crear el link');
      }

      showStatus('Link creado correctamente', 'success');
      
      setTimeout(() => {
        closeLinksCreateModal();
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
      closeLinksCreateModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales
window.openLinksCreateModal = openLinksCreateModal;
window.closeLinksCreateModal = closeLinksCreateModal;