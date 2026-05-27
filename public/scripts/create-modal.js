/**
 * create-modal.js
 * Modal para crear nuevos items (sistemas, contratos, etc.)
 * Estructura idéntica a upload-modal.js
 */

// Función principal para abrir el modal
function openModal() {
  console.log('🔵 openModal llamado');
  
  // Verificar si ya existe
  if (document.querySelector('[data-create-modal]')) {
    document.querySelector('[data-create-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  // Obtener categorías desde el data attribute
  const dataEl = document.getElementById('categorias-data');
  let categorias = [];
  
  if (dataEl && dataEl.dataset.json) {
    try {
      categorias = JSON.parse(dataEl.dataset.json);
      console.log('📂 Categorías cargadas:', categorias);
    } catch (e) {
      console.error('❌ Error parsing JSON:', e);
    }
  }

  // Generar opciones del dropdown
  const optionsHTML = categorias.map(cat => 
    `<option value="${cat.id}" data-slug="${cat.slug}">${cat.nombre}</option>`
  ).join('');

  // Crear modal dinámicamente (MISMA ESTRUCTURA que upload-modal.js)
  const modalHTML = `
    <div class="create-modal open" data-create-modal>
      <div class="modal-overlay" onclick="closeModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Crear Nuevo Campo</h2>
          <p>Selecciona una categoría y asigna un nombre.</p>
        </div>

        <form id="create-form" class="create-form">
          <div class="form-group">
            <label for="categoria-select">Categoría *</label>
            <select id="categoria-select" required>
              <option value="" disabled selected>Selecciona una opción...</option>
              ${optionsHTML}
            </select>
          </div>

          <div class="form-group">
            <label for="titulo-input">Nombre del Campo *</label>
            <input type="text" id="titulo-input" required placeholder="Ej: Sistema de Gestión..." />
            <small class="help-text">Se generará automáticamente una URL amigable.</small>
          </div>

          <div class="slug-preview">
            URL sugerida: <span id="slug-preview-text">/.../sistemas/nombre-sistema</span>
          </div>

          <div class="upload-status" id="create-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeModal()">Cancelar</button>
            <button type="submit" class="btn-submit" id="btn-submit">
              <span class="btn-text">Crear Campo</span>
              <span class="btn-loading" style="display: none;"><span class="spinner"></span> Creando...</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  // Inicializar lógica
  initCreateModalLogic();
}

// Cerrar modal
function closeModal() {
  const modal = document.querySelector('[data-create-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

// Lógica del modal
function initCreateModalLogic() {
  const form = document.getElementById('create-form');
  const tituloInput = document.getElementById('titulo-input');
  const categoriaSelect = document.getElementById('categoria-select');
  const slugPreview = document.getElementById('slug-preview-text');
  const statusEl = document.getElementById('create-status');
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  // Generar slug preview en tiempo real
  function updateSlugPreview() {
    const titulo = tituloInput.value;
    const catSlug = categoriaSelect.options[categoriaSelect.selectedIndex]?.dataset.slug || 'categoria';
    
    const slug = titulo
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")  // Quitar tildes
      .replace(/[^\w\s-]/g, '')                            // Quitar caracteres especiales
      .replace(/\s+/g, '-')                                // Espacios a guiones
      .replace(/-+/g, '-');                                // Guiones múltiples a uno solo

    slugPreview.textContent = titulo && slug 
      ? `/.../${catSlug}/${slug}` 
      : '/.../sistemas/nombre-sistema';
  }

  tituloInput.addEventListener('input', updateSlugPreview);
  categoriaSelect.addEventListener('change', updateSlugPreview);

  // Manejar submit del formulario
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const titulo = tituloInput.value.trim();
    const categoriaId = categoriaSelect.value;
    
    if (!titulo || !categoriaId) {
      showStatus('Por favor completa todos los campos', 'error');
      return;
    }

    setLoading(true);
    showStatus('Creando campo...', 'success');

    try {
      // Generar slug final
      const finalSlug = titulo
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');

      // Crear registro en items_subdireccion
      const response = await fetch('http://localhost:8055/items/items_subdireccion', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          titulo: titulo,
          categoria: categoriaId,
          slug: finalSlug
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.errors?.[0]?.message || 'Error al crear el campo');
      }

      showStatus('Campo creado correctamente', 'success');
      
      // Recargar después de 1 segundo para mostrar el nuevo item
      setTimeout(() => {
        closeModal();
        window.location.reload();
      }, 1000);

    } catch (error) {
      console.error('Error creando campo:', error);
      showStatus(`Error: ${error.message}`, 'error');
      setLoading(false);
    }
  });

  // Helpers
  function showStatus(message, type) {
    if (statusEl) {
      statusEl.textContent = message;
      statusEl.className = `upload-status show ${type}`;
      statusEl.style.display = message ? 'block' : 'none';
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
      closeModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

// Hacer funciones globales para onclick
window.openModal = openModal;
window.closeModal = closeModal;

console.log('create-modal.js cargado');