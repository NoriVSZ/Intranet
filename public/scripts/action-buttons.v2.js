/**
 * action-buttons.js
 * Maneja las acciones de modificar y eliminar en las tablas de procedimientos
 */

// Función para confirmar eliminación
async function confirmDelete(button) {
  const itemId = button.getAttribute('data-item-id');
  const collection = button.getAttribute('data-collection');
  
  if (!confirm('¿Estás seguro de que deseas eliminar este documento? Esta acción no se puede deshacer.')) {
    return;
  }
  
  button.disabled = true;
  button.textContent = 'Eliminando...';
  
  try {
    const response = await fetch('/api/delete-item', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ collection, id: itemId })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al eliminar el documento');
    }
    
    alert('Documento eliminado correctamente');
    location.reload();
    
  } catch (error) {
    console.error('Error al eliminar:', error);
    alert(`Error: ${error.message}`);
    button.disabled = false;
    button.textContent = 'Eliminar';
  }
}

async function confirmDeleteCategoria(categoriaId, nombre) {
  if (!confirm(`¿Eliminar "${nombre}"?\n\nSe eliminarán también los documentos asociados.`)) {
    return;
  }

  try {
    const docsResponse = await fetch(`${window.DIRECTUS_URL}/items/acreditacion_documentos?filter[categoria][_eq]=${categoriaId}&fields=id`, {
      credentials: 'include',
      headers: { 'Cookie': document.cookie }
    });

    if (docsResponse.ok) {
      const docsData = await docsResponse.json();
      const docs = docsData.data || [];

      for (const doc of docs) {
        const deleteResponse = await fetch('/api/delete-item', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ collection: 'acreditacion_documentos', id: doc.id })
        });

        if (!deleteResponse.ok) {
          const errorData = await deleteResponse.json().catch(() => ({}));
          throw new Error(errorData.error || 'Error al eliminar un documento asociado');
        }
      }
    }

    const categoryResponse = await fetch('/api/delete-item', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ collection: 'acreditacion_categorias', id: categoriaId })
    });

    if (!categoryResponse.ok) {
      const errorData = await categoryResponse.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al eliminar la categoría');
    }

    alert('Categoría eliminada correctamente');
    location.reload();
  } catch (error) {
    console.error('Error al eliminar categoría:', error);
    alert(`Error: ${error.message}`);
  }
}

// Función placeholder para modificar (se implementará después con el modal)
function openEditModal(button) {
  const itemId = button.getAttribute('data-item-id');
  const collection = button.getAttribute('data-collection');
  
  if (window.openProcedimientoEditModal) {
    window.openProcedimientoEditModal(itemId, collection);
  } else {
    alert('Error: Modal de edición no disponible');
  }
}

// Hacer funciones globales
window.confirmDelete = confirmDelete;
window.confirmDeleteCategoria = confirmDeleteCategoria;
window.openEditModal = openEditModal;

console.log('action-buttons.v2.js cargado')