/**
 * agregar-contacto-modal.js
 * Modal genérico para agregar contactos a diferentes colecciones de teléfonos
 * Soporta estructura estándar (cargo, persona, anexo) e IMALAB (servicio, informacion, telefono)
 */

function openAddContactModal(collection, sectionTitle) {
  if (document.querySelector('[data-add-contact-modal]')) {
    document.querySelector('[data-add-contact-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  // Detectar si es IMALAB para usar campos diferentes
  const isImalab = collection === 'imalab';
  
  const formFields = isImalab ? `
    <div class="form-group">
      <label for="add-servicio">Servicio *</label>
      <input 
        type="text" 
        id="add-servicio" 
        name="servicio" 
        required 
        placeholder="Ej: CONSULTA MÉDICA"
      />
    </div>

    <div class="form-group">
      <label for="add-informacion">Información</label>
      <input 
        type="text" 
        id="add-informacion" 
        name="informacion" 
        placeholder="Ej: DR. JUAN PÉREZ"
      />
    </div>

    <div class="form-group">
      <label for="add-telefono">Teléfono</label>
      <input 
        type="text" 
        id="add-telefono" 
        name="telefono" 
        placeholder="Ej: 26003"
      />
      <small class="help-text">Deja vacío si no aplica</small>
    </div>

    <div class="form-group">
      <label for="add-orden">Orden</label>
      <input 
        type="number" 
        id="add-orden" 
        name="orden" 
        value="0"
        placeholder="0"
      />
      <small class="help-text">Número para ordenar (menor número = aparece primero)</small>
    </div>
  ` : `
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
      <label for="add-persona">Responsable</label>
      <input 
        type="text" 
        id="add-persona" 
        name="persona" 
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
  `;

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
          ${formFields}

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
  
  initAddContactModalLogic(collection, isImalab);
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

function initAddContactModalLogic(collection, isImalab) {
  const form = document.getElementById('add-contact-form');
  const status = document.getElementById('add-contact-status');
  const btnSubmit = document.getElementById('add-contact-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    
    // Construir datos según el tipo de colección
    let contactData;
    
    if (isImalab) {
      // Estructura IMALAB
      const servicio = formData.get('servicio');
      const informacion = formData.get('informacion');
      const telefono = formData.get('telefono');
      const orden = parseInt(formData.get('orden')) || 0;

      contactData = {
        servicio,
        informacion: informacion || null,
        telefono: telefono || null,
        orden: orden
      };
    } else {
      // Estructura estándar
      const cargo = formData.get('cargo');
      const persona = formData.get('persona');
      const anexo = formData.get('anexo');
      const orden = parseInt(formData.get('orden_personal')) || 0;

      contactData = {
        cargo,
        persona,
        anexo: anexo || null,
        orden_personal: orden
      };
    }

    setLoading(true);
    showStatus('Agregando contacto...', 'success');

    try {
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