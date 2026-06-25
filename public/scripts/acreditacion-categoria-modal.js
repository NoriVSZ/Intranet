/**
 * acreditacion-categoria-modal.js
 * Modal para crear/eliminar categorías de acreditación
 */

function openCategoriaModal() {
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
          <p>Crea una categoría para organizar documentos</p>
        </div>

        <form id="categoria-form" class="upload-form">
          <div class="form-group">
            <label for="cat-nombre">Nombre de la Categoría *</label>
            <input 
              type="text" 
              id="cat-nombre" 
              name="nombre" 
              required 
              placeholder="Ej: Protocolos, Manuales, Guías, etc."
            />
          </div>

          <div class="form-group">
            <label for="cat-orden">Orden</label>
            <input 
              type="number" 
              id="cat-orden" 
              name="orden" 
              value="0"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar las categorías</small>
          </div>

          <div class="upload-status" id="categoria-status"></div>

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
  initCategoriaModalLogic();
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

function initCategoriaModalLogic() {
  const form = document.getElementById('categoria-form');
  const status = document.getElementById('categoria-status');
  const btnSubmit = document.getElementById('categoria-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const nombre = formData.get('nombre');
    const orden = parseInt(formData.get('orden')) || 0;

    if (!nombre) {
      showStatus('El nombre es obligatorio', 'error');
      return;
    }

    setLoading(true);
    showStatus('Creando categoría...', 'success');

    try {
      const response = await fetch(`${window.DIRECTUS_URL}/items/acreditacion_categorias`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify({ nombre, orden })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const msg = errorData.errors?.[0]?.message || 'Error al crear la categoría';
        
        if (msg.includes('Unique') || msg.includes('duplicate')) {
          throw new Error('Ya existe una categoría con ese nombre');
        }
        throw new Error(msg);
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

  document.addEventListener('keydown', function handleEscape(e) {
    if (e.key === 'Escape') {
      closeCategoriaModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

async function confirmDeleteCategoria(categoriaId, nombre) {
  if (!confirm(`¿Eliminar la categoría "${nombre}"?\n\nTodos los documentos asociados también serán eliminados.`)) {
    return;
  }

  try {
    // Primero eliminar documentos de la categoría
    const docsResponse = await fetch(
      `${window.DIRECTUS_URL}/items/acreditacion_documentos?filter[categoria][_eq]=${categoriaId}&fields=id,archivo`,
      {
        credentials: 'include',
        headers: { 'Cookie': document.cookie }
      }
    );

    if (docsResponse.ok) {
      const docsData = await docsResponse.json();
      const docs = docsData.data || [];

      // Eliminar archivos y documentos
      for (const doc of docs) {
        if (doc.archivo) {
          await fetch(`${window.DIRECTUS_URL}/files/${doc.archivo}`, {
            method: 'DELETE',
            credentials: 'include',
            headers: { 'Cookie': document.cookie }
          });
        }
        await fetch(`${window.DIRECTUS_URL}/items/acreditacion_documentos/${doc.id}`, {
          method: 'DELETE',
          credentials: 'include',
          headers: { 'Cookie': document.cookie }
        });
      }
    }

    // Eliminar categoría
    const response = await fetch(`${window.DIRECTUS_URL}/items/acreditacion_categorias/${categoriaId}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: { 'Cookie': document.cookie }
    });

    if (!response.ok) {
      throw new Error('Error al eliminar la categoría');
    }

    alert('Categoría eliminada correctamente');
    location.reload();

  } catch (error) {
    console.error('Error:', error);
    alert(`Error: ${error.message}`);
  }
}

window.openCategoriaModal = openCategoriaModal;
window.closeCategoriaModal = closeCategoriaModal;
window.confirmDeleteCategoria = confirmDeleteCategoria;

console.log('acreditacion-categoria-modal.js cargado');