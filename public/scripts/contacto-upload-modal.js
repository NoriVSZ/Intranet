/**
 * agregar-contacto-modal.js
 * Modal genérico para agregar contactos a diferentes colecciones de teléfonos
 */

function openAddContactModal(collection, sectionTitle) {
  if (document.querySelector('[data-add-contact-modal]')) {
    document.querySelector('[data-add-contact-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-add-contact-modal data-collection="${collection}">
      <div class="modal-overlay" onclick="closeAddContactModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeAddContactModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar Contacto</h2>
          <p>${sectionTitle}</p>
        </div>

        <form id="add-contact-form" class="upload-form">
          <div class="form-group">
            <label for="add-cargo">Cargo *</label>
            <input 
              type="text" 
              id="add-cargo" 
              name="cargo" 
              required 
              placeholder="Ej: SECRETARIA, JEFE DEPTO, ETC."
            />
          </div>

          <div class="form-group">
            <label for="add-persona">Responsable *</label>
            <input 
              type="text" 
              id="add-persona" 
              name="persona" 
              required 
              placeholder="Ej: JUAN PÉREZ GONZÁLEZ"
            />
          </div>

          <div class="form-group">
            <label for="add-anexo">Anexo</label>
            <input 
              type="text" 
              id="add-anexo" 
              name="anexo" 
              placeholder="Ej: 26003"
            />
            <small class="help-text">Deja vacío si no aplica</small>
          </div>

          <div class="form-group">
            <label for="add-orden">Orden</label>
            <input 
              type="number" 
              id="add-orden" 
              name="orden_personal" 
              value="0"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar (menor número = aparece primero)</small>
          </div>

          <div class="upload-status" id="add-contact-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeAddContactModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="add-contact-btn-submit">
              <span class="btn-text">Agregar Contacto</span>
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
  
  initAddContactModalLogic(collection);
}

function closeAddContactModal() {
  const modal = document.querySelector('[data-add-contact-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initAddContactModalLogic(collection) {
  const form = document.getElementById('add-contact-form');
  const status = document.getElementById('add-contact-status');
  const btnSubmit = document.getElementById('add-contact-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const cargo = formData.get('cargo');
    const persona = formData.get('persona');
    const anexo = formData.get('anexo');
    const orden = parseInt(formData.get('orden_personal')) || 0;

    if (!cargo || !persona) {
      showStatus('El cargo y el responsable son obligatorios', 'error');
      return;
    }

    setLoading(true);
    showStatus('Agregando contacto...', 'success');

    try {
      const contactData = {
        cargo,
        persona,
        anexo: anexo || null,
        orden_personal: orden
      };

      const response = await fetch(`${window.DIRECTUS_URL}/items/${collection}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(contactData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.errors?.[0]?.message || 'Error al agregar el contacto');
      }

      showStatus('Contacto agregado correctamente', 'success');
      
      setTimeout(() => {
        closeAddContactModal();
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
      closeAddContactModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openAddContactModal = openAddContactModal;
window.closeAddContactModal = closeAddContactModal;

console.log('agregar-contacto-modal.js cargado');