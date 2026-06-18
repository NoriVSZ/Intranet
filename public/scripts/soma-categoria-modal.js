/**
 * soma-categoria-modal.js
 * Modal para crear nuevas categorías en SOMA
 */

function openCategoriaModal(categoriaCollection) {
  // Evitar múltiples modales
  if (document.querySelector('[data-categoria-modal]')) {
    document.querySelector('[data-categoria-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-categoria-modal>
      <div class="modal-overlay" onclick="closeCategoriaModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeCategoriaModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Nueva Categoría</h2>
          <p>Agrega una nueva categoría de contenido</p>
        </div>

        <form id="categoria-form" class="upload-form">
          <div class="form-group">
            <label for="categoria-titulo">Nombre de la Categoría *</label>
            <input 
              type="text" 
              id="categoria-titulo" 
              name="titulo" 
              required 
              placeholder="Ej: Accidente Cortopunzantes"
              autocomplete="off"
            />
            <small class="help-text">Este nombre se mostrará en la página</small>
          </div>

          <div class="form-group">
            <label for="categoria-orden">Orden de visualización</label>
            <input 
              type="number" 
              id="categoria-orden" 
              name="orden" 
              value="0"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar las categorías (menor número = aparece primero)</small>
          </div>

          <div class="upload-status" id="categoria-upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeCategoriaModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="categoria-btn-submit">
              <span class="btn-text">Crear Categoría</span>
              <span class="btn-loading" style="display: none;">
                <span class="spinner"></span> Creando...
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  initCategoriaModalLogic(categoriaCollection);
}

function closeCategoriaModal() {
  const modal = document.querySelector('[data-categoria-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initCategoriaModalLogic(categoriaCollection) {
  const form = document.getElementById('categoria-form');
  const status = document.getElementById('categoria-upload-status');
  const btnSubmit = document.getElementById('categoria-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  // Manejar submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const orden = parseInt(formData.get('orden')) || 0;

    if (!titulo) {
      showStatus('El nombre es obligatorio', 'error');
      return;
    }

    setLoading(true);
    showStatus('Creando categoría...', 'success');

    try {
      // Crear categoría
      const categoriaData = {
        titulo,
        orden
      };

      const response = await fetch(`${window.DIRECTUS_URL}/items/${categoriaCollection}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify(categoriaData)
      });

      if (!response.ok) {
        throw new Error('Error al crear la categoría');
      }

      showStatus('Categoría creada correctamente', 'success');
      
      setTimeout(() => {
        closeCategoriaModal();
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

  // Cerrar con Escape
  document.addEventListener('keydown', function handleEscape(e) {
    if (e.key === 'Escape') {
      closeCategoriaModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales
window.openCategoriaModal = openCategoriaModal;
window.closeCategoriaModal = closeCategoriaModal;

console.log('soma-categoria-modal.js cargado');