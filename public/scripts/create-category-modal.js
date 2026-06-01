/**
 * create-category-modal.js (ACTUALIZADO)
 * Crea categorías con o sin estructura de documentos
 */

function openCategoryModal() {
  console.log('🔵 openCategoryModal llamado');
  
  if (document.querySelector('[data-category-modal]')) {
    document.querySelector('[data-category-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="category-modal open" data-category-modal>
      <div class="modal-overlay" onclick="closeCategoryModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeCategoryModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Crear Categoría</h2>
          <p>Define una nueva sección y su estructura de documentos.</p>
        </div>

        <form id="category-form" class="category-form">
          <div class="form-group">
            <label for="category-name">Nombre de la Categoría *</label>
            <input type="text" id="category-name" required placeholder="Ej: Sistemas, Contratos..." />
          </div>

          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input type="checkbox" id="has-structure" />
              <span>Definir estructura de documentos</span>
            </label>
            <small class="help-text">Cada item tendrá estos tipos de documentos predefinidos.</small>
          </div>

          <!-- Sección para definir estructura -->
          <div id="structure-section" class="structure-section" style="display: none;">
            <div class="structure-header">
              <span>Tipos de documentos</span>
              <button type="button" class="btn-add-row" id="btn-add-row" title="Agregar tipo">+</button>
            </div>
            
            <div class="structure-list" id="structure-list">
              <!-- Filas dinámicas -->
            </div>
            <small class="help-text">Ej: "Manual de usuario", "Diagrama de red", "Contrato firmado"</small>
          </div>

          <div class="upload-status" id="category-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeCategoryModal()">Cancelar</button>
            <button type="submit" class="btn-submit" id="btn-submit">
              <span class="btn-text">Crear Categoría</span>
              <span class="btn-loading" style="display: none;"><span class="spinner"></span> Creando...</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  initCategoryModalLogic();
}

function closeCategoryModal() {
  const modal = document.querySelector('[data-category-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initCategoryModalLogic() {
  const form = document.getElementById('category-form');
  const nameInput = document.getElementById('category-name');
  const hasStructureCheckbox = document.getElementById('has-structure');
  const structureSection = document.getElementById('structure-section');
  const structureList = document.getElementById('structure-list');
  const btnAddRow = document.getElementById('btn-add-row');
  const statusEl = document.getElementById('category-status');
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  // Toggle estructura
  hasStructureCheckbox.addEventListener('change', (e) => {
    structureSection.style.display = e.target.checked ? 'block' : 'none';
    if (e.target.checked && structureList.children.length === 0) {
      addStructureRow('Documento general');
    }
  });

  // Agregar fila
  function addStructureRow(value = '') {
    const row = document.createElement('div');
    row.className = 'structure-row';
    row.innerHTML = `
      <input type="text" class="structure-input" placeholder="Nombre del documento..." value="${value}" required />
      <button type="button" class="btn-remove-row" title="Eliminar">✕</button>
    `;
    
    row.querySelector('.btn-remove-row').addEventListener('click', () => row.remove());
    structureList.appendChild(row);
  }

  btnAddRow.addEventListener('click', () => addStructureRow());

  // Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const categoryName = nameInput.value.trim();
    const withStructure = hasStructureCheckbox.checked;
    
    if (!categoryName) {
      showStatus('Ingresa un nombre', 'error');
      return;
    }

    // Recolectar estructura
    let estructura = [];
    if (withStructure) {
      document.querySelectorAll('.structure-input').forEach(input => {
        const val = input.value.trim();
        if (val) estructura.push(val);
      });
      
      if (estructura.length === 0) {
        showStatus('Agrega al menos un tipo de documento o desmarca la opción', 'error');
        return;
      }
    }

    setLoading(true);
    showStatus('Creando categoría...', 'success');

    try {
      const slug = categoryName
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');

      // Payload para Directus
      const payload = {
        nombre: categoryName,
        slug: slug,
        orden: 99,
        tiene_estructura: withStructure && estructura.length > 0
      };

      // Si hay estructura, agregar al payload
      if (withStructure && estructura.length > 0) {
        payload.estructura = estructura;
      }

      const response = await fetch(`${window.DIRECTUS_URL}/items/categorias_subdireccion`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.errors?.[0]?.message || 'Error al crear la categoría');
      }

      showStatus('Categoría creada correctamente', 'success');
      
      setTimeout(() => {
        closeCategoryModal();
        window.location.reload();
      }, 1000);

    } catch (error) {
      console.error('Error creando categoría:', error);
      showStatus(`Error: ${error.message}`, 'error');
      setLoading(false);
    }
  });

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
      closeCategoryModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openCategoryModal = openCategoryModal;
window.closeCategoryModal = closeCategoryModal;

console.log('create-category-modal.js cargado');