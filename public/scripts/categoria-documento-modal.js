/**
 * categoria-documento-modal.js
 * Modal genérico para crear categorías y subir documentos
 * Funciona para: Acreditación, Apuntes, y cualquier otra sección similar
 */

function openCategoriaModal(collectionCategorias, collectionDocumentos, sectionName = 'categoría') {
  if (document.querySelector('[data-generic-categoria-modal]')) {
    document.querySelector('[data-generic-categoria-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-generic-categoria-modal data-collection="${collectionCategorias}">
      <div class="modal-overlay" onclick="closeGenericCategoriaModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeGenericCategoriaModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Nueva ${sectionName.charAt(0).toUpperCase() + sectionName.slice(1)}</h2>
          <p>Crea una ${sectionName} para organizar documentos</p>
        </div>

        <form id="generic-categoria-form" class="upload-form">
          <div class="form-group">
            <label for="cat-nombre">Nombre *</label>
            <input 
              type="text" 
              id="cat-nombre" 
              name="nombre" 
              required 
              placeholder="Ej: Guías Clínicas, Protocolos, etc."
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
            <small class="help-text">Número para ordenar</small>
          </div>

          <div class="upload-status" id="categoria-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeGenericCategoriaModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="categoria-btn-submit">
              <span class="btn-text">Crear</span>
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
  initGenericCategoriaModalLogic(collectionCategorias);
}

function closeGenericCategoriaModal() {
  const modal = document.querySelector('[data-generic-categoria-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initGenericCategoriaModalLogic(collection) {
  const form = document.getElementById('generic-categoria-form');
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
    showStatus('Creando...', 'success');

    try {
      const response = await fetch(`${window.DIRECTUS_URL}/items/${collection}`, {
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
        const msg = errorData.errors?.[0]?.message || 'Error al crear';
        
        if (msg.includes('Unique') || msg.includes('duplicate')) {
          throw new Error('Ya existe con ese nombre');
        }
        throw new Error(msg);
      }

      showStatus('Creado correctamente', 'success');
      
      setTimeout(() => {
        closeGenericCategoriaModal();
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
      closeGenericCategoriaModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

function openDocumentoModal(collectionCategorias, collectionDocumentos, categoriaId, categoriaNombre, sectionName = 'documento') {
  if (document.querySelector('[data-generic-documento-modal]')) {
    document.querySelector('[data-generic-documento-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-generic-documento-modal data-categoria="${categoriaId}">
      <div class="modal-overlay" onclick="closeGenericDocumentoModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeGenericDocumentoModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Agregar ${sectionName.charAt(0).toUpperCase() + sectionName.slice(1)}</h2>
          <p>Categoría: <strong>${categoriaNombre}</strong></p>
        </div>

        <form id="generic-documento-form" class="upload-form">
          <div class="form-group">
            <label for="doc-titulo">Título *</label>
            <input 
              type="text" 
              id="doc-titulo" 
              name="titulo" 
              required 
              placeholder="Ej: Documento 2026"
            />
          </div>

          <div class="form-group">
            <label for="doc-archivo">Archivo *</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="doc-archivo" 
                name="archivo" 
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                required
              />
              <div class="file-info" id="doc-archivo-info"></div>
            </div>
          </div>

          <div class="form-group">
            <label for="doc-orden">Orden</label>
            <input 
              type="number" 
              id="doc-orden" 
              name="orden" 
              value="0"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar</small>
          </div>

          <div class="upload-status" id="documento-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeGenericDocumentoModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="documento-btn-submit">
              <span class="btn-text">Subir</span>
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
  initGenericDocumentoModalLogic(collectionCategorias, collectionDocumentos, categoriaId);
}

function closeGenericDocumentoModal() {
  const modal = document.querySelector('[data-generic-documento-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initGenericDocumentoModalLogic(collectionCategorias, collectionDocumentos, categoriaId) {
  const form = document.getElementById('generic-documento-form');
  const archivoInput = document.getElementById('doc-archivo');
  const archivoInfo = document.getElementById('doc-archivo-info');
  const status = document.getElementById('documento-status');
  const btnSubmit = document.getElementById('documento-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');

  if (!form) return;

  archivoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && archivoInfo) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      archivoInfo.textContent = `${file.name} (${size} MB)`;
      
      const tituloInput = document.getElementById('doc-titulo');
      if (tituloInput && !tituloInput.value) {
        tituloInput.value = file.name.replace(/\.[^/.]+$/, '');
      }
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const titulo = formData.get('titulo');
    const archivoFile = archivoInput.files?.[0];
    const orden = parseInt(formData.get('orden')) || 0;

    if (!titulo || !archivoFile) {
      showStatus('El título y el archivo son obligatorios', 'error');
      return;
    }

    if (archivoFile.size > 50 * 1024 * 1024) {
      showStatus('El archivo no debe superar los 50MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Subiendo archivo...', 'success');

    try {
      const fileFormData = new FormData();
      fileFormData.append('file', archivoFile);
      fileFormData.append('title', titulo);

      const fileResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Cookie': document.cookie },
        body: fileFormData
      });

      if (!fileResponse.ok) {
        throw new Error('Error al subir el archivo');
      }

      const fileData = await fileResponse.json();
      const archivoId = fileData.data?.id;

      showStatus('Creando registro...', 'success');

      const docResponse = await fetch(`${window.DIRECTUS_URL}/items/${collectionDocumentos}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': document.cookie
        },
        body: JSON.stringify({
          titulo,
          archivo: archivoId,
          categoria: categoriaId,
          orden
        })
      });

      if (!docResponse.ok) {
        throw new Error('Error al crear el documento');
      }

      showStatus('Agregado correctamente', 'success');
      
      setTimeout(() => {
        closeGenericDocumentoModal();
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
      closeGenericDocumentoModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

async function confirmDeleteGenericCategoria(categoriaId, collectionCategorias, collectionDocumentos, nombre) {
  if (!confirm(`¿Eliminar "${nombre}"?\n\nTodos los documentos asociados también serán eliminados.`)) {
    return;
  }

  try {
    const docsResponse = await fetch(
      `${window.DIRECTUS_URL}/items/${collectionDocumentos}?filter[categoria][_eq]=${categoriaId}&fields=id,archivo`,
      {
        credentials: 'include',
        headers: { 'Cookie': document.cookie }
      }
    );

    if (docsResponse.ok) {
      const docsData = await docsResponse.json();
      const docs = docsData.data || [];

      for (const doc of docs) {
        if (doc.archivo) {
          await fetch(`${window.DIRECTUS_URL}/files/${doc.archivo}`, {
            method: 'DELETE',
            credentials: 'include',
            headers: { 'Cookie': document.cookie }
          });
        }
        await fetch(`${window.DIRECTUS_URL}/items/${collectionDocumentos}/${doc.id}`, {
          method: 'DELETE',
          credentials: 'include',
          headers: { 'Cookie': document.cookie }
        });
      }
    }

    const response = await fetch(`${window.DIRECTUS_URL}/items/${collectionCategorias}/${categoriaId}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: { 'Cookie': document.cookie }
    });

    if (!response.ok) {
      throw new Error('Error al eliminar');
    }

    alert('Eliminado correctamente');
    location.reload();

  } catch (error) {
    console.error('Error:', error);
    alert(`Error: ${error.message}`);
  }
}

window.openCategoriaModal = openCategoriaModal;
window.closeGenericCategoriaModal = closeGenericCategoriaModal;
window.openDocumentoModal = openDocumentoModal;
window.closeGenericDocumentoModal = closeGenericDocumentoModal;
window.confirmDeleteGenericCategoria = confirmDeleteGenericCategoria;

console.log('categoria-documento-modal.js cargado');