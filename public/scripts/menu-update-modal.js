let menuDataGlobal = {};

function openMenuUpdateModal() {
  if (document.querySelector('[data-menu-update-modal]')) {
    document.querySelector('[data-menu-update-modal]').classList.add('open');
    return;
  }

  const modalHTML = `
    <div class="upload-modal open" data-menu-update-modal>
      <div class="modal-overlay" onclick="closeMenuUpdateModal()"></div>
      <div class="modal-content menu-update-modal-content">
        <button class="modal-close" onclick="closeMenuUpdateModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>Actualizar Menú Semanal</h2>
          <p>Modifica los menús de toda la semana</p>
        </div>

        <form id="menu-update-form" class="menu-update-form">
          <div class="form-group">
            <label for="menu-tipo">Tipo de Comida *</label>
            <select id="menu-tipo" name="tipo_comida" required onchange="loadMenuSemana()">
              <option value="">Seleccionar...</option>
              <option value="desayuno">Desayuno</option>
              <option value="almuerzo">Almuerzo</option>
              <option value="once">Once</option>
              <option value="cena">Cena</option>
            </select>
          </div>

          <div id="menu-semana-container" style="display: none;">
            <div class="menu-semana-grid" id="menu-semana-grid"></div>

            <div class="upload-status" id="menu-update-status"></div>

            <div class="form-actions">
              <button type="button" class="btn-cancel" onclick="closeMenuUpdateModal()">Cancelar</button>
              <button type="submit" class="btn-upload" id="menu-btn-submit">
                <span class="btn-text">Guardar Cambios</span>
                <span class="btn-loading" style="display: none;">
                  <span class="spinner"></span> Guardando...
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.body.style.overflow = 'hidden';
  
  loadAllMenuData();
  
  attachFormListener();
  
  // Iniciar en modo compacto
  const modalContent = document.querySelector('[data-menu-update-modal] .menu-update-modal-content');
  if (modalContent) {
    modalContent.classList.add('modal-compact');
  }
}

function attachFormListener() {
  const form = document.getElementById('menu-update-form');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const tipo = document.getElementById('menu-tipo').value;
    if (!tipo) {
      showStatus('Selecciona un tipo de comida', 'error');
      return;
    }
    
    setLoading(true);
    showStatus('Guardando menú semanal...', 'success');
    
    try {
      const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
      let successCount = 0;
      let errorCount = 0;
      
      for (const dia of dias) {
        const card = document.querySelector(`[data-dia="${dia}"]`);
        if (!card) {
          errorCount++;
          continue;
        }
        
        const itemId = card.querySelector('.dia-item-id')?.value;
        const fecha = card.querySelector('.dia-fecha')?.value;
        
        if (!itemId || !fecha) {
          errorCount++;
          continue;
        }
        
        let menuData = {
          fecha: new Date(fecha).toISOString()
        };
        
        if (tipo === 'almuerzo' || tipo === 'cena') {
          menuData = {
            ...menuData,
            salad_bar: card.querySelector('.dia-salad-bar')?.value || '',
            plato_fondo: card.querySelector('.dia-plato-fondo')?.value || '',
            postre: card.querySelector('.dia-postre')?.value || ''
          };
        } else {
          menuData = {
            ...menuData,
            contenido_simple: card.querySelector('.dia-contenido')?.value || ''
          };
        }
        
        const response = await fetch(`${window.DIRECTUS_URL}/items/menu_detalle/${itemId}`, {
          method: 'PATCH',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'Cookie': document.cookie
          },
          body: JSON.stringify(menuData)
        });
        
        if (response.ok) {
          successCount++;
        } else {
          errorCount++;
        }
      }
      
      if (errorCount === 0) {
        showStatus(`✅ Menú actualizado correctamente (${successCount}/${dias.length} días)`, 'success');
        setTimeout(() => {
          closeMenuUpdateModal();
          location.reload();
        }, 1500);
      } else {
        showStatus(`⚠️ Actualizado parcialmente (${successCount}/${dias.length} días, ${errorCount} errores)`, 'error');
        setLoading(false);
      }
      
    } catch (error) {
      console.error('Error:', error);
      showStatus(`Error: ${error.message}`, 'error');
      setLoading(false);
    }
  });
}

async function loadAllMenuData() {
  try {
    const response = await fetch(`${window.DIRECTUS_URL}/items/menu_detalle`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Cookie': document.cookie
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      menuDataGlobal = {};
      data.data.forEach(item => {
        const key = `${item.tipo_comida}|${item.dia_semana}`;
        menuDataGlobal[key] = item;
      });
    }
  } catch (error) {
    console.error('Error cargando datos:', error);
  }
}

function generateDiaInputs(dia, label, tipo) {
  const key = `${tipo}|${dia}`;
  const item = menuDataGlobal[key];
  const itemId = item?.id || '';
  
  const fechaValue = item?.fecha ? new Date(item.fecha).toISOString().split('T')[0] : '';
  
  if (tipo === 'almuerzo' || tipo === 'cena') {
    return `
      <div class="dia-card" data-dia="${dia}" data-tipo="${tipo}">
        <input type="hidden" name="${dia}_id" class="dia-item-id" value="${itemId}" />
        <h3>${label}</h3>
        
        <div class="form-group">
          <label>Fecha *</label>
          <input 
            type="date" 
            name="${dia}_fecha" 
            class="dia-field dia-fecha"
            value="${fechaValue}"
            required
          />
        </div>
        
        <div class="form-group">
          <label>Salad Bar / Entrada</label>
          <textarea 
            name="${dia}_salad_bar" 
            class="dia-field dia-salad-bar"
            rows="2"
            placeholder="Ej: Ensalada de lechuga y tomate"
          >${item?.salad_bar || ''}</textarea>
        </div>
        
        <div class="form-group">
          <label>Plato de Fondo</label>
          <textarea 
            name="${dia}_plato_fondo" 
            class="dia-field dia-plato-fondo"
            rows="2"
            placeholder="Ej: Pollo al horno con papas"
          >${item?.plato_fondo || ''}</textarea>
        </div>
        
        <div class="form-group">
          <label>Postre</label>
          <textarea 
            name="${dia}_postre" 
            class="dia-field dia-postre"
            rows="2"
            placeholder="Ej: Jugo de naranja"
          >${item?.postre || ''}</textarea>
        </div>
      </div>
    `;
  } else {
    return `
      <div class="dia-card" data-dia="${dia}" data-tipo="${tipo}">
        <input type="hidden" name="${dia}_id" class="dia-item-id" value="${itemId}" />
        <h3>${label}</h3>
        
        <div class="form-group">
          <label>Fecha *</label>
          <input 
            type="date" 
            name="${dia}_fecha" 
            class="dia-field dia-fecha"
            value="${fechaValue}"
            required
          />
        </div>
        
        <div class="form-group">
          <label>Contenido</label>
          <textarea 
            name="${dia}_contenido" 
            class="dia-field dia-contenido"
            rows="3"
            placeholder="Ej: Café con leche + pan con queso"
          >${item?.contenido_simple || ''}</textarea>
        </div>
      </div>
    `;
  }
}

async function loadMenuSemana() {
  const tipo = document.getElementById('menu-tipo').value;
  if (!tipo) return;
  
  await loadAllMenuData();
  
  const dias = [
    { id: 'lunes', label: 'Lunes' },
    { id: 'martes', label: 'Martes' },
    { id: 'miercoles', label: 'Miércoles' },
    { id: 'jueves', label: 'Jueves' },
    { id: 'viernes', label: 'Viernes' },
    { id: 'sabado', label: 'Sábado' },
    { id: 'domingo', label: 'Domingo' }
  ];
  
  const container = document.getElementById('menu-semana-grid');
  const html = dias.map(d => generateDiaInputs(d.id, d.label, tipo)).join('');
  
  container.innerHTML = html;
  document.getElementById('menu-semana-container').style.display = 'block';

  // Expandir modal
  const modalContent = document.querySelector('[data-menu-update-modal] .menu-update-modal-content');
  if (modalContent) {
    modalContent.classList.remove('modal-compact');
  }
}

function closeMenuUpdateModal() {
  const modal = document.querySelector('[data-menu-update-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function showStatus(message, type) {
  const status = document.getElementById('menu-update-status');
  if (status) {
    status.textContent = message;
    status.className = `upload-status show ${type}`;
  }
}

function setLoading(isLoading) {
  const btnSubmit = document.getElementById('menu-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');
  
  if (btnSubmit) btnSubmit.disabled = isLoading;
  if (btnText && btnLoading) {
    btnText.style.display = isLoading ? 'none' : 'inline';
    btnLoading.style.display = isLoading ? 'flex' : 'none';
  }
}

window.openMenuUpdateModal = openMenuUpdateModal;
window.closeMenuUpdateModal = closeMenuUpdateModal;