/**
 * create-modal.js
 * Modal para crear items (sistemas, contratos, etc.)
 * Ahora acepta ID de categoría para auto-selección
 */

function openModal(categoriaId = null, categoriaNombre = null) {
  console.log('🔵 openModal llamado', { categoriaId, categoriaNombre });
  
  if (document.querySelector('[data-create-modal]')) {
    document.querySelector('[data-create-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  // Generar HTML del dropdown o badge
  let dropdownHTML = '';
  
  if (!categoriaId) {
    // Modo normal: mostrar dropdown
    const dataEl = document.getElementById('categorias-data');
    let categorias = [];
    if (dataEl && dataEl.dataset.json) {
      try { categorias = JSON.parse(dataEl.dataset.json); } catch (e) {}
    }
    const optionsHTML = categorias.map(cat => 
      `<option value="${cat.id}" data-slug="${cat.slug}">${cat.nombre}</option>`
    ).join('');
    
    dropdownHTML = `
      <div class="form-group">
        <label for="categoria-select">Categoría *</label>
        <select id="categoria-select" required>
          <option value="" disabled selected>Selecciona una opción...</option>
          ${optionsHTML}
        </select>
      </div>
    `;
  } else {
    // Modo directo: mostrar badge
    dropdownHTML = `
      <div class="form-group">
        <label>Categoría Seleccionada</label>
        <div class="category-badge">${categoriaNombre || 'Categoría'}</div>
        <input type="hidden" id="categoria-select" value="${categoriaId}" />
      </div>
    `;
  }

  const modalHTML = `
    <div class="create-modal open" data-create-modal>
      <div class="modal-overlay" onclick="closeModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>${categoriaId ? 'Nuevo Campo en ' + categoriaNombre : 'Crear Nuevo Campo'}</h2>
          <p>Asigna un nombre para generar la URL.</p>
        </div>

        <form id="create-form" class="create-form">
          ${dropdownHTML}

          <div class="form-group">
            <label for="titulo-input">Nombre del Campo *</label>
            <input type="text" id="titulo-input" required placeholder="Ej: Sistema de Gestión..." />
          </div>

          <div class="slug-preview">
            URL sugerida: <span id="slug-preview-text">/.../categoria/nombre-sistema</span>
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
  
  initCreateModalLogic(categoriaId);
}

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

function initCreateModalLogic(fixedCategoryId = null) {
  const form = document.getElementById('create-form');
  const tituloInput = document.getElementById('titulo-input');
  const categoriaSelect = document.getElementById('categoria-select');
  const slugPreview = document.getElementById('slug-preview-text');
  const statusEl = document.getElementById('create-status');
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) {
    console.error('No se encontró el formulario');
    return;
  }

  // Actualizar preview de slug
  function updateSlugPreview() {
    const titulo = tituloInput.value;
    let catSlug = 'categoria';
    
    if (fixedCategoryId) {
      catSlug = 'sistema'; // Placeholder
    } else if (categoriaSelect && categoriaSelect.options[categoriaSelect.selectedIndex]) {
      const opt = categoriaSelect.options[categoriaSelect.selectedIndex];
      if (opt && opt.dataset.slug) catSlug = opt.dataset.slug;
    }
    
    const slug = titulo
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

    slugPreview.textContent = titulo && slug ? `/.../${catSlug}/${slug}` : '/.../categoria/nombre-sistema';
  }

  tituloInput.addEventListener('input', updateSlugPreview);
  if (!fixedCategoryId && categoriaSelect) {
    categoriaSelect.addEventListener('change', updateSlugPreview);
  }

  // SUBMIT DEL FORMULARIO
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    console.log('Iniciando creación...');
    
    const titulo = tituloInput.value.trim();
    const categoriaId = categoriaSelect ? categoriaSelect.value : fixedCategoryId;
    
    console.log('📦 Datos:', { titulo, categoriaId });
    
    if (!titulo || !categoriaId) {
      showStatus('Por favor completa el nombre', 'error');
      return;
    }

    setLoading(true);
    showStatus('Creando campo...', 'success');

    try {
      const finalSlug = titulo
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');

      console.log('📡 Enviando a Directus...', { titulo, categoria: categoriaId, slug: finalSlug });

      const response = await fetch(`${window.DIRECTUS_URL}/items/items_subdireccion`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titulo: titulo,
          categoria: categoriaId,
          slug: finalSlug
        })
      });

      console.log('📥 Respuesta:', response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error de Directus:', errorData);
        throw new Error(errorData.errors?.[0]?.message || 'Error al crear el campo');
      }

      console.log('Campo creado exitosamente');
      showStatus('Campo creado correctamente', 'success');
      
      setTimeout(() => {
        console.log('Cerrando modal y recargando...');
        closeModal();
        window.location.reload();
      }, 1000);

    } catch (error) {
      console.error('Error creando campo:', error);
      showStatus(`Error: ${error.message}`, 'error');
      setLoading(false);
    }
  });

  // Funciones auxiliares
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

window.openModal = openModal;
window.closeModal = closeModal;

console.log('create-modal.js cargado');