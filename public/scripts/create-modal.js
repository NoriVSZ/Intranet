// /**
//  * create-modal.js
//  * Maneja la creación dinámica del modal "Crear Campo"
//  */

// // Leer categorías desde el JSON inyectado por Astro
// function getCategoriasData() {
//   const el = document.getElementById('categorias-data');
//   console.log('🔍 Elemento encontrado:', !!el);
//   console.log(' Dataset:', el?.dataset);
//   console.log('🔍 JSON string:', el?.dataset?.json);
  
//   if (!el || !el.dataset.json) return [];
//   try {
//     const parsed = JSON.parse(el.dataset.json);
//     console.log('✅ Categorías parseadas:', parsed);
//     return parsed;
//   } catch (e) {
//     console.error('❌ Error parsing JSON:', e);
//     console.error('JSON raw:', el.dataset.json);
//     return [];
//   }
// }

// // Función principal para abrir el modal (estructura idéntica a upload-modal.js)
// function openModal() {
//   console.log('🔵 openModal llamado');
  
//   // Verificar si ya existe
//   if (document.querySelector('[data-create-modal]')) {
//     document.querySelector('[data-create-modal]').classList.add('open');
//     document.body.style.overflow = 'hidden';
//     return;
//   }

//   const categorias = getCategoriasData();
//   console.log('📂 Categorías cargadas:', categorias);

//   // Generar opciones del dropdown
//   const optionsHTML = categorias.map(cat => 
//     `<option value="${cat.id}" data-slug="${cat.slug}">${cat.nombre}</option>`
//   ).join('');

//   // Estructura IDÉNTICA a upload-modal.js:
//   // Wrapper con clase "open" desde el inicio + overlay y content como hermanos
//   // Busca esto en create-modal.js y reemplázalo:
// const modalHTML = `
//   <div class="create-modal open" data-create-modal>
//     <div class="modal-overlay" onclick="closeModal()"></div>
//     <div class="modal-content">
//       <button class="modal-close" onclick="closeModal()" aria-label="Cerrar">✕</button>
      
//       <div class="modal-header">
//         <h2>Crear Nuevo Campo</h2>
//         <p>Selecciona una categoría y asigna un nombre.</p>
//       </div>

//       <form id="create-form" class="create-form">
//         <div class="form-group">
//           <label for="categoria-select">Categoría *</label>
//           <select id="categoria-select" required>
//             <option value="" disabled selected>Selecciona una opción...</option>
//             ${optionsHTML}
//           </select>
//         </div>

//         <div class="form-group">
//           <label for="titulo-input">Nombre del Campo *</label>
//           <input type="text" id="titulo-input" required placeholder="Ej: Sistema de Gestión..." />
//           <small class="help-text">Se generará automáticamente una URL amigable.</small>
//         </div>

//         <div class="slug-preview">
//           URL sugerida: <span id="slug-preview-text">/.../sistemas/nombre-sistema</span>
//         </div>

//         <div class="upload-status" id="create-status"></div>

//         <div class="form-actions">
//           <button type="button" class="btn-cancel" onclick="closeModal()">Cancelar</button>
//           <button type="submit" class="btn-submit" id="btn-submit">
//             <span class="btn-text">Crear Campo</span>
//             <span class="btn-loading" style="display: none;"><span class="spinner"></span> Creando...</span>
//           </button>
//         </div>
//       </form>
//     </div>
//   </div>
// `;

//   document.body.insertAdjacentHTML('beforeend', modalHTML);
//   document.body.style.overflow = 'hidden';

//   initCreateModalLogic();
//   console.log('Modal creado y visible');
// }

// // Cerrar modal (idéntico a upload-modal.js)
// function closeModal() {
//   const modal = document.querySelector('[data-create-modal]');
//   if (modal) {
//     modal.classList.remove('open');
//     setTimeout(() => {
//       modal.remove();
//       document.body.style.overflow = '';
//     }, 300);
//   }
// }

// // Lógica del modal
// function initCreateModalLogic() {
//   const form = document.getElementById('create-form');
//   const tituloInput = document.getElementById('titulo-input');
//   const categoriaSelect = document.getElementById('categoria-select');
//   const slugPreview = document.getElementById('slug-preview-text');
//   const statusEl = document.getElementById('create-status');
//   const btnSubmit = document.getElementById('btn-submit');
//   const btnText = btnSubmit?.querySelector('.btn-text');
//   const btnLoading = btnSubmit?.querySelector('.btn-loading');

//   if (!form) return;

//   // Generar slug preview en tiempo real
//   function updateSlugPreview() {
//     const titulo = tituloInput.value;
//     const catSlug = categoriaSelect.options[categoriaSelect.selectedIndex]?.dataset.slug || 'categoria';
    
//     const slug = titulo
//       .toLowerCase()
//       .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
//       .replace(/[^\w\s-]/g, '')
//       .replace(/\s+/g, '-')
//       .replace(/-+/g, '-');

//     slugPreview.textContent = titulo && slug 
//       ? `/.../${catSlug}/${slug}` 
//       : '/.../sistemas/nombre-sistema';
//   }

//   tituloInput.addEventListener('input', updateSlugPreview);
//   categoriaSelect.addEventListener('change', updateSlugPreview);

//   // Manejar submit del formulario
//   form.addEventListener('submit', async (e) => {
//     e.preventDefault();
    
//     const titulo = tituloInput.value.trim();
//     const categoriaId = categoriaSelect.value;
    
//     if (!titulo || !categoriaId) {
//       showStatus('Por favor completa todos los campos', 'error');
//       return;
//     }

//     setLoading(true);
//     showStatus('Creando campo...', 'success');

//     try {
//       const session = document.cookie
//         .split('; ')
//         .find(row => row.startsWith('directus_session_token'))
//         ?.split('=')[1];

//       if (!session) throw new Error('Sesión no encontrada');

//       const finalSlug = titulo
//         .toLowerCase()
//         .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
//         .replace(/[^\w\s-]/g, '')
//         .replace(/\s+/g, '-')
//         .replace(/-+/g, '-');

//       const response = await fetch('http://localhost:8055/items/items_subdireccion', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${session}`,
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           titulo: titulo,
//           categoria: categoriaId,
//           slug: finalSlug
//         })
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.errors?.[0]?.message || 'Error al crear el campo');
//       }

//       showStatus('Campo creado correctamente', 'success');
      
//       setTimeout(() => {
//         closeModal();
//         window.location.reload();
//       }, 1000);

//     } catch (error) {
//       console.error('Error creando campo:', error);
//       showStatus(`Error: ${error.message}`, 'error');
//       setLoading(false);
//     }
//   });

//   // Helpers
//   function showStatus(message, type) {
//     if (statusEl) {
//       statusEl.textContent = message;
//       statusEl.className = `upload-status show ${type}`;
//       statusEl.style.display = message ? 'block' : 'none';
//     }
//   }

//   function setLoading(isLoading) {
//     if (btnSubmit) btnSubmit.disabled = isLoading;
//     if (btnText && btnLoading) {
//       btnText.style.display = isLoading ? 'none' : 'inline';
//       btnLoading.style.display = isLoading ? 'flex' : 'none';
//     }
//   }

//   // Cerrar con Escape
//   document.addEventListener('keydown', function handleEscape(e) {
//     if (e.key === 'Escape') {
//       closeModal();
//       document.removeEventListener('keydown', handleEscape);
//     }
//   }, { once: true });
// }

// //Hacer funciones globales para onclick
// window.openModal = openModal;
// window.closeModal = closeModal;

// console.log('create-modal.js nuevoo cargado');

{/*no me esta funcionando nada*/}