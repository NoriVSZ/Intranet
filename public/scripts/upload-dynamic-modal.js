/**
 * upload-dynamic-modal.js
 * Modal dinámico para subir contenido a diferentes colecciones de Directus (boletines y noticias de org_salud)
 */

// Configuración por colección
const modalConfigs = {
  'imalab_contenido': {
    title: 'Configurar IMALAB',
    collection: 'imalab_contenido',
    fields: [
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen/Icono',
        accept: 'image/*',
        help: 'Imagen circular que se muestra a la derecha'
      }
    ]
  },

  'imalab_documentos': {
    title: 'Subir Documento',
    collection: 'imalab_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Documento',
        placeholder: 'Ej: Manual de Usuario IMALAB'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf,.doc,.docx',
        help: 'PDF o documento Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  // ==========================================
  // REDICON - INSTRUCTIVOS
  // ==========================================
  'redicon_instructivos': {
    title: 'Subir Instructivo',
    collection: 'redicon_instructivos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título',
        placeholder: 'Ej: Instructivo de Operación'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf,.doc,.docx',
        help: 'PDF o documento Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los instructivos'
      }
    ]
  },

  // ==========================================
  // REDICON - PROCEDIMIENTOS
  // ==========================================
  'redicon_procedimientos': {
    title: 'Subir Procedimiento',
    collection: 'redicon_procedimientos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título',
        placeholder: 'Ej: Procedimiento de Atención'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf,.doc,.docx',
        help: 'PDF o documento Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los procedimientos'
      }
    ]
  },

  // ==========================================
  // REDICON - PROTOCOLOS
  // ==========================================
  'redicon_protocolos': {
    title: 'Subir Protocolo',
    collection: 'redicon_protocolos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título',
        placeholder: 'Ej: Protocolo de Seguridad'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf,.doc,.docx',
        help: 'PDF o documento Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los protocolos'
      }
    ]
  },

  // ==========================================
  // REDICON - PROGRAMAS
  // ==========================================
  'redicon_programas': {
    title: 'Subir Programa',
    collection: 'redicon_programas',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título',
        placeholder: 'Ej: Programa Anual 2026'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf,.doc,.docx',
        help: 'PDF o documento Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los programas'
      }
    ]
  },

  // ==========================================
  // REDICON - NOTICIAS
  // ==========================================
  'redicon_noticias': {
    title: 'Nueva Noticia',
    collection: 'redicon_noticias',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título de la Noticia',
        placeholder: 'Ej: Nueva capacitación disponible',
        class: 'slug-source'
      },
      {
        name: 'slug',
        type: 'text',
        required: true,
        label: 'Slug (URL amigable)',
        placeholder: 'Ej: nueva-capacitacion-disponible',
        class: 'slug-target',
        help: 'Se genera automáticamente desde el título'
      },
      {
        name: 'imagen_portada',
        type: 'file',
        required: false,
        label: 'Imagen de Portada',
        accept: 'image/*',
        help: 'Imagen principal de la noticia'
      },
      {
        name: 'texto',
        type: 'textarea',
        required: true,
        label: 'Texto de la Noticia',
        placeholder: 'Escribe el contenido...',
        help: 'Usa saltos de línea para separar párrafos'
      },
      {
        name: 'galeria_imagenes',  // ← CAMBIO: Campo multi-file
        type: 'multi-file',
        required: false,
        label: 'Galería de Imágenes',
        accept: 'image/*',
        help: 'Selecciona múltiples imágenes de una vez (JPG, PNG)'
      }
    ],
    features: ['auto-slug', 'multi-upload-gallery']  // ← Nueva feature
  },
  'redicon_noticias_galeria': {
    title: 'Agregar Imagen a Galería',
    collection: 'redicon_noticias_galeria',
    fields: [
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Imagen',
        accept: 'image/*',
        help: 'JPG, PNG, etc.'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar las imágenes'
      }
    ]
  },
  'desarrollo_mision': {
    title: 'Configurar Misión',
    collection: 'desarrollo_mision',
    fields: [
      { name: 'titulo', type: 'text', required: true, label: 'Título' },
      { name: 'imagen', type: 'file', required: false, label: 'Imagen', accept: 'image/*' },
      { name: 'texto', type: 'textarea', required: true, label: 'Texto de la Misión' }
    ]
  },
  'desarrollo_quienes_somos': {
    title: 'Agregar Integrante',
    collection: 'desarrollo_quienes_somos',
    fields: [
      { name: 'foto', type: 'file', required: false, label: 'Foto', accept: 'image/*' },
      { name: 'nombre', type: 'text', required: true, label: 'Nombre' },
      { name: 'cargo', type: 'text', required: true, label: 'Cargo' },
      { name: 'orden_personal', type: 'number', required: false, label: 'Orden' }
    ]
  },
  'desarrollo_historia': {
    title: 'Configurar Historia',
    collection: 'desarrollo_historia',
    fields: [
      { name: 'texto', type: 'textarea', required: true, label: 'Texto de la Historia' }
    ]
  },
  'desarrollo_anexos': {
    title: 'Agregar Anexo',
    collection: 'desarrollo_anexos',
    fields: [
      { name: 'cargo', type: 'text', required: true, label: 'Cargo' },
      { name: 'persona', type: 'text', required: true, label: 'Persona' },
      { name: 'anexo', type: 'text', required: true, label: 'Anexo' },
      { name: 'orden', type: 'number', required: false, label: 'Orden' }
    ]
  },
  'desarrollo_programa_anual': {
    title: 'Subir Programa Anual',
    collection: 'desarrollo_programa_anual',
    fields: [
      { name: 'archivo', type: 'file', required: true, label: 'Archivo PDF', accept: '.pdf' }
    ]
  },
  'desarrollo_talleres': {
    title: 'Subir Taller Online',
    collection: 'desarrollo_talleres',
    fields: [
      { name: 'titulo', type: 'text', required: true, label: 'Título' },
      { name: 'imagen_portada', type: 'file', required: false, label: 'Imagen de Portada', accept: 'image/*' },
      { name: 'archivo_pdf', type: 'file', required: false, label: 'Archivo PDF (opcional)', accept: '.pdf' }
    ]
  },
  'desarrollo_actividades': {
    title: 'Agregar Actividad',
    collection: 'desarrollo_actividades',
    fields: [
      { name: 'titulo', type: 'text', required: true, label: 'Título' },
      { name: 'descripcion', type: 'textarea', required: false, label: 'Descripción' },
      { 
        name: 'fecha_subida', 
        type: 'datetime',
        required: true, 
        label: 'Fecha de la Actividad',
        help: 'Fecha en que se realizó la actividad'
      },
      { name: 'imagen_portada', type: 'file', required: false, label: 'Imagen de Portada', accept: 'image/*' },
      { name: 'archivo_pdf', type: 'file', required: false, label: 'Archivo PDF (opcional)', accept: '.pdf' },
      { name: 'galeria', type: 'multi-file', required: false, label: 'Galería de Imágenes', accept: 'image/*', maxFiles: 10 },
      { name: 'orden', type: 'number', required: false, label: 'Orden' }
    ]
  },
  'estadisticas_inicio': {
    title: 'Subir Imagen de Inicio',
    collection: 'estadisticas_inicio',
    fields: [
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen',
        accept: 'image/*'
      }
    ]
  },
  'estadisticas_inicio_documentos': {
    title: 'Subir Documento',
    collection: 'estadisticas_inicio_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '*'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  'estadisticas_cartillas': {
    title: 'Subir Imagen de Cartillas',
    collection: 'estadisticas_cartillas',
    fields: [
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen',
        accept: 'image/*'
      }
    ]
  },
  'estadisticas_cartillas_documentos': {
    title: 'Subir Cartilla/Procedimiento',
    collection: 'estadisticas_cartillas_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '*'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  'estadisticas_formularios': {
    title: 'Subir Imagen de Formularios',
    collection: 'estadisticas_formularios',
    fields: [
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen',
        accept: 'image/*'
      }
    ]
  },
  'estadisticas_formularios_documentos': {
    title: 'Subir Formulario',
    collection: 'estadisticas_formularios_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '*'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  'finanzas_documentos': {
    title: 'Subir Documento',
    collection: 'finanzas_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Documento',
        placeholder: 'Ej: Documento Importante'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        placeholder: 'Sube el archivo PDF, Word, Excel, etc.',
        help: 'Documento en formato PDF, Word, Excel, etc.',
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  'recaudacion_categorias': {
    title: 'Nueva Categoría',
    collection: 'recaudacion_categorias',
    fields: [
      {
        name: 'nombre',
        type: 'text',
        required: true,
        label: 'Nombre de la Categoría',
        placeholder: 'Ej: Aranceles 2026'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar las categorías'
      }
    ]
  },

  'recaudacion_documentos': {
    title: 'Agregar Archivo',
    collection: 'recaudacion_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Archivo',
        placeholder: 'Ej: Tabla de Aranceles Enero 2026'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '*',
        help: 'PDF, Excel, Word, imagen, etc.'
      },
      {
        name: 'categoria',
        type: 'select',
        required: true,
        label: 'Categoría'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los archivos'
      }
    ]
  },
  'mantenimiento_categorias': {
    title: 'Nueva Categoría',
    collection: 'mantenimiento_categorias',
    fields: [
      {
        name: 'nombre',
        type: 'text',
        required: true,
        label: 'Nombre de la Categoría',
        placeholder: 'Ej: Protocolos de Mantenimiento'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar las categorías'
      }
    ]
  },
  'mantenimiento_documentos': {
    title: 'Agregar Documento',
    collection: 'mantenimiento_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Documento',
        placeholder: 'Ej: Protocolo de Mantenimiento'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Sube el archivo PDF del documento'
      },
      {
        name: 'categoria',
        type: 'select',
        required: true,
        label: 'Categoría (Automáticamente asignada)',
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  'urgencia_archivos': {
    title: 'Subir Archivo',
    collection: 'urgencia_archivos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Archivo',
        placeholder: 'Ej: Protocolo de Urgencia'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Sube el archivo PDF'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los archivos'
      }
    ]
  },
  'urgencia_img': {
    title: 'Subir Imagen de Urgencia',
    collection: 'urgencia_img',
    fields: [
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen',
        accept: 'image/*',
        help: 'Sube la imagen que se mostrará en la sección de urgencia'
      }
    ]
  },
  'proa_archivos': {
    title: 'Subir Archivo',
    collection: 'proa_archivos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Archivo',
        placeholder: 'Ej: Protocolo de Uso de Antibióticos'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Sube el archivo PDF del protocolo'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los archivos'
      }
    ]
  },

  'proa_videos': {
    title: 'Subir Cápsula Educativa',
    collection: 'proa_videos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Video',
        placeholder: 'Ej: Uso correcto de antimicrobianos'
      },
      {
        name: 'video',
        type: 'file',
        required: true,
        label: 'Archivo de Video',
        accept: 'video/*',
        help: 'Sube el video en formato MP4'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los videos'
      }
    ]
  },
  'nefrologia_categorias': {
    title: 'Nueva Categoría',
    collection: 'nefrologia_categorias',
    fields: [
      {
        name: 'nombre',
        type: 'text',
        required: true,
        label: 'Nombre de la Categoría',
        placeholder: 'Ej: Diálisis'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar las categorías'
      }
    ]
  },

  'nefrologia_documentos': {
    title: 'Agregar Documento',
    collection: 'nefrologia_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Documento',
        placeholder: 'Ej: Protocolo de Diálisis'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Sube el archivo PDF del documento'
      },
      {
        name: 'categoria',
        type: 'select',
        required: true,
        label: 'Categoría (Automáticamente asignada)',
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  'medicina_nuclear_contenido': {
    title: 'Configurar Contenido de Medicina Nuclear',
    collection: 'medicina_nuclear_contenido',
    fields: [
      {
        name: 'imagen_superior',
        type: 'file',
        required: false,
        label: 'Imagen Superior',
        accept: 'image/*',
        help: 'Imagen grande que aparece arriba'
      },
      {
        name: 'imagen_inferior',
        type: 'file',
        required: false,
        label: 'Imagen Inferior',
        accept: 'image/*',
        help: 'Imagen más pequeña que aparece abajo'
      }
    ]
  },

  'medicina_nuclear_documentos': {
    title: 'Agregar Documento',
    collection: 'medicina_nuclear_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo del Documento',
        placeholder: 'Ej: Protocolo de Gammagrafía'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word'
      },
      {
        name: 'descripcion',
        type: 'textarea',
        required: true,
        label: 'Tema',
        placeholder: 'Descripción del tema...'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  'comite_etico_calendario': {
    title: 'Agregar Fecha al Calendario',
    collection: 'comite_etico_calendario',
    fields: [
      {
        name: 'tipo',
        type: 'select',
        required: true,
        label: 'Tipo de fecha',
        options: [
          { value: 'entrega', label: 'Fecha de entrega de documentos' },
          { value: 'reunion', label: 'Fecha de reunión CEC' }
        ]
      },
      {
        name: 'dia',
        type: 'text',
        required: true,
        label: 'Día',
        placeholder: 'Ej: Jueves'
      },
      {
        name: 'fecha',
        type: 'text',
        required: true,
        label: 'Fecha',
        placeholder: 'Ej: 01 de Enero'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar las filas'
      }
    ]
  },
  'comite_etico_documentos': {
    title: 'Agregar contenido',
    collection: 'comite_etico_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo',
        placeholder: 'Ej: Documento Importante'
      },
      {
        name: 'archivo',
        type: 'file',
        required: false,
        label: 'Archivo PDF',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word',
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Numero para ordenar los documentos'
      },
      {
        name: 'categoria',
        type: 'select',
        required: true,
        label: 'Categoria',
      }
    ]
  },
  'comite_etico_miembros': {
    title: 'Agregar Miembro',
    collection: 'comite_etico_miembros',
    fields: [
      {
        name: 'cargo',
        type: 'text',
        required: true,
        label: 'Cargo',
        placeholder: 'Ej: Presidente, Vicepresidente, Secretario'
      },
      {
        name: 'persona',
        type: 'text',
        required: true,
        label: 'Nombre Completo',
        placeholder: 'Ej: E.U Maritza Fuenzalida Méndez'
      },
      {
        name: 'descripcion',
        type: 'textarea',
        required: false,
        label: 'Descripción / Formación',
        placeholder: 'Ej: Enfermera de la Universidad de Chile. Magister en Gestión...'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los miembros en la tabla'
      }
    ]
  },
  
  'comite_etico_requisitos': {
    title: 'Agregar Requisito',
    collection: 'comite_etico_requisitos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Requisito',
        placeholder: 'Ej: Formulario de Postulación'
      },
      {
        name: 'descripcion',
        type: 'textarea',
        required: false,
        label: 'Descripción',
        placeholder: 'Descripción del requisito...'
      },
      {
        name: 'archivo',
        type: 'file',
        required: false,
        label: 'Archivo Adjunto',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los requisitos'
      }
    ]
  },
  
  'comite_etico_memoria': {
    title: 'Subir Documento de Memoria',
    collection: 'comite_etico_memoria',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título',
        placeholder: 'Ej: Memoria Anual 2024'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Documento en formato PDF'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
  
  'comite_etico_reglamento': {
    title: 'Subir Reglamento',
    collection: 'comite_etico_reglamento',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título',
        placeholder: 'Ej: Reglamento del Comité Ético-Científico'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Documento en formato PDF'
      }
    ]
  },
  
  'comite_etico_resolucion': {
    title: 'Subir Resolución',
    collection: 'comite_etico_resolucion',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título',
        placeholder: 'Ej: Resolución N° 123/2024'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Documento en formato PDF'
      }
    ]
  },
  'docs_direccion_medica': {
    title: 'Agregar documento',
    collection: 'docs_direccion_medica',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo',
        placeholder: 'Ej: Documento Importante'
      },
      {
        name: 'archivo',
        type: 'file',
        required: false,
        label: 'Archivo PDF',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word',
        showWhen: { categoria_diremedica: 'documentos' }
      },
      {
        name: 'url',
        type: 'text',
        required: false,
        label: 'URL de la pagina',
        help: 'Enlace a la pagina interna',
        showWhen: { categoria_diremedica: 'paginasinternas' }
      },
      {
        name: 'categoria',
        type: 'select',
        required: true,
        label: 'Categoria',
        options: [
          { value: 'documentos', label: 'Documentos Principales' },
          { value: 'paginasinternas', label: 'Páginas Internas' }
        ],
        hidden: true
      }
    ]
  },
  'reas': {
    title: 'Agregar documento REAS',
    collection: 'reas',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo para documento REAS',
        placeholder: 'Ej: programa capacitacion'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Numero para ordenar los documentos'
      }
    ]
  },
  'guarnicion': {
    title: 'Agregar rol de guardia',
    collection: 'guarnicion',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo de rol de guardia',
        placeholder: 'Ej: ROL DE GUARDIA MES DE MARZO'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Numero para ordenar los documentos'
      }
    ]
  },
  'depto_planificacion_docs': {
    title: 'Agregar Documentos de planificacion',
    collection: 'depto_planificacion_docs',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo del documento',
        placeholder: 'Ej: Documento Importante'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Numero para ordenar los documentos'
      }
    ]
  },
  'depto_planificacion_btns': {
    title: 'Agregar boton de Acceso Directo',
    collection: 'depto_planificacion_btns',
    fields: [
      {
        name: 'titulo_boton',
        type: 'text',
        required: true,
        label: 'Titulo del boton',
        placeholder: 'Ej: SOMA'
      },
      {
        name: 'icono_boton',
        type: 'file',
        required: true,
        label: 'Icono/Image',
        accept: 'image/',
        help: 'Imagen que se mostrata como icono del boton'
      },
      {
        name: 'enlace_boton',
        type: 'text',
        required: false,
        label: 'Enlace/URL',
        placeholder: 'https://url.com',
        help: 'url a la que llegue el boton'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualizacion',
        placeholder: 'Ej 1',
        help: 'Numero para ordenar botones'
      }
    ]
  },
  'plana_mayor_docs': {
    title: 'Agregar Documentos',
    collection: 'plana_mayor_docs',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo del documento',
        placeholder: 'Ej: Documento Importante'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Numero para ordenar los documentos'
      }
    ]
  },
  'plana_mayor_botones': {
    title: 'Agregar boton de Acceso Directo',
    collection: 'plana_mayor_botones',
    fields: [
      {
        name: 'titulo_boton',
        type: 'text',
        required: true,
        label: 'Titulo del boton',
        placeholder: 'Ej: SOMA'
      },
      {
        name: 'icono_boton',
        type: 'file',
        required: true,
        label: 'Icono/Image',
        accept: 'image/',
        help: 'Imagen que se mostrata como icono del boton'
      },
      {
        name: 'enlace_boton',
        type: 'text',
        required: false,
        label: 'Enlace/URL',
        placeholder: 'https://url.com',
        help: 'url a la que llegue el boton'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualizacion',
        placeholder: 'Ej 1',
        help: 'Numero para ordenar botones'
      }
    ]
  },
  'fundacion_perez_rifo':{
    title: 'Agregar Doc',
    collection: 'fundacion_perez_rifo',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo del Documento',
        placeholder: 'Ej: Formulario ECO'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Documento en formato PDF'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualizacion',
        placeholder: 'Ej: 1',
        help: 'Numero para ordenar los documentos'
      },
      {
        name: 'categoria',
        type: 'select',
        required: true,
        label: 'Categoria',
        options: [
          {value: 'documentos_disponibles', label: 'Documentos Disponibles'},
          {value: 'enfermedades_cronicas', label: 'Enfermedades Cronicas'}
        ]
      }
    ]
  },
  'denuncias_acoso_sexual' : {
    title: 'Agregar Documento',
    collection: 'denuncias_acoso_sexual',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo del Documento',
        placeholder: 'Ej: Norma de conocimiento...'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Documento en formato PDF'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualizacion',
        placeholder: 'Ej: 1',
        help: 'Numero para ordenar los documentos'
      }
    ]
  },
  'ley_deberes_derechos': {
    title: 'Agregar Documento',
    collection: 'ley_deberes_derechos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo del documento',
        placeholder: 'Ej: Ley de derecho del paciente'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF, Word, etc.'
      },
      {
        name: 'categoria',
        type: 'select',
        required: true,
        label: 'Categoria',
        options: [
          {value: 'principales', label: 'Documentos Principales'},
          {value: 'imprimir', label: 'Documentos para Imprimir'},
          {value: 'reglamentos', label: 'Reglamentos y Protocolos'}
        ]
      }
    ]
  },
  'ges':{
    title: 'Agregar Documento GES',
    collection: 'ges',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo del Documento',
        placeholder: 'Ej: Formulario GES'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo PDF',
        accept: '.pdf',
        help: 'Documento en formato PDF'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualizacion',
        placeholder: 'Ej: 1',
        help: 'Numero para ordenar los documentos'
      }
    ]
  },
  'boletines_div_org_salud': {
    title: 'Subir Boletín',
    collection: 'boletines_div_org_salud',
    fields: [
      { 
        name: 'titulo', 
        type: 'text', 
        required: true, 
        label: 'Título del Boletín',
        placeholder: 'Ej: Boletín Informativo'
      },
      { 
        name: 'imagen', 
        type: 'file', 
        required: true, 
        label: 'Imagen de Portada', 
        accept: 'image/*',
        help: 'Imagen que se mostrará de portada del boletín'
      },
      { 
        name: 'archivo_pdf', 
        type: 'file', 
        required: false, 
        label: 'Archivo PDF (opcional)', 
        accept: '.pdf',
        help: 'Si se sube, al hacer clic se abrirá este PDF'
      }
    ]
  },
  
  'noticias_div_org_salud': {
    title: 'Nueva Noticia',
    collection: 'noticias_div_org_salud',
    fields: [
      { 
        name: 'titulo', 
        type: 'text', 
        required: true, 
        label: 'Título de la Noticia',
        placeholder: 'Ej: Nueva campaña de vacunación',
        class: 'slug-source' // Para auto-generar slug
      },
      { 
        name: 'slug', 
        type: 'text', 
        required: true, 
        label: 'URL amigable',
        placeholder: 'ej: nueva-campana-vacunacion',
        class: 'slug-target',
        help: 'Se genera automáticamente desde el título'
      },
      { 
        name: 'imagen', 
        type: 'file', 
        required: true, 
        label: 'Imagen Principal', 
        accept: 'image/*',
        help: 'Imagen de portada'
      },
      { 
        name: 'contenido', 
        type: 'wysiwyg', 
        required: true, 
        label: 'Contenido',
        placeholder: 'Escribe el contenido de la noticia...'
      },
      { 
        name: 'galeria', 
        type: 'multi-file', 
        required: false, 
        label: 'Galería de Imágenes', 
        accept: 'image/*',
        maxFiles: 10,
        help: 'Imágenes adicionales (arrastra para reordenar)'
      }
    ],
    features: ['auto-slug', 'gallery-drag-drop', 'wysiwyg']
  },
  'boletin_sisaf_comando_personal':{
    title: 'Subir Boletin SISAF',
    collection: 'boletines_sisaf',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Boletín',
        placeholder: 'Ej: Boletín Informativo'
      },
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen de Portada',
        accept: 'image/*',
        help: 'Imagen que se mostrará de portada del boletín'
      },
      {
        name: 'archivo_pdf',
        type: 'file',
        required: false,
        label: 'Archivo PDF (opcional)',
        accept: '.pdf',
        help: 'Si se sube, al hacer clic se abrirá este PDF'
      }
    ]
  },
  'documentos_informativos': {
    title: 'Subir Documento',
    collection: 'documentos_informativos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Documento',
        placeholder: 'Ej: Documento Informativo'
      },
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen de Portada',
        accept: 'image/*',
        help: 'Imagen que se mostrará de portada del documento'
      },
      {
        name: 'archivo_pdf',
        type: 'file',
        required: false,
        label: 'Archivo PDF (opcional)',
        accept: '.pdf',
        help: 'Si se sube, al hacer clic se abrirá este PDF'
      }
    ]
  },
  'informativo_institucional':{
      title: 'Subir Informativo',
      collection: 'informativo_institucional',
      fields: [
        {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Informativo',
        placeholder: 'Ej: Informativo Importante'
      },
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen de Portada',
        accept: 'image/*',
        help: 'Imagen que se mostrará de portada'
      },
      {
        name: 'archivo_pdf',
        type: 'file',
        required: false,
        label: 'Archivo PDF (opcional)',
        accept: '.pdf',
        help: 'Si se sube, al hacer clic se abrirá este PDF'
      }
      ]
  },
  'informacion_comando_personal':{
    title: 'Subir Información Comando Personal',
    collection: 'informacion_comando_personal',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título de la información',
        placeholder: 'Ej: Información Importante'
      },
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen de Portada',
        accept: 'image/*',
        help: 'Imagen que se mostrará de portada'
      },
      {
        name: 'archivo_pdf',
        type: 'file',
        required: false,
        label: 'Archivo PDF (opcional)',
        accept: '.pdf',
        help: 'Si se sube, al hacer clic se abrirá este PDF'
      }
    ]
  },
  'departamento_comunicacional':{
    title: 'Subir Comunicado',
    collection: 'departamento_comunicacional',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del Comunicado',
        placeholder: 'Ej: Comunicado Importante'
      },
      {
        name: 'imagen',
        type: 'file',
        required: true,
        label: 'Imagen de Portada',
        accept: 'image/*',
        help: 'Imagen que se mostrará de portada del comunicado'
      },
      {
        name: 'archivo_pdf',
        type: 'file',
        required: false,
        label: 'Archivo PDF (opcional)',
        accept: '.pdf',
        help: 'Si se sube, al hacer clic se abrirá este PDF'
      }
    ]
  },
  'departamento_calidad': {
    title: 'Agregar a Departamento de Calidad',
    collection: 'departamento_calidad',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Titulo',
        placeholder: 'Ej: Documento Importante'
      },
      {
        name: 'archivo',
        type: 'file',
        required: false,
        label: 'Archivo PDF',
        accept: '.pdf, .doc, .docx',
        help: 'Documento en formato PDF o Word',
        showWhen: { categoria_deptocalidad: 'principales' }
      },
      {
        name: 'url',
        type: 'text',
        required: false,
        label: 'URL de la pagina',
        help: 'Enlace a la pagina interna',
        showWhen: { categoria_deptocalidad: 'pageinterna' }
      },
      {
        name: 'categoria',
        type: 'select',
        required: true,
        label: 'Categoria',
        options: [
          { value: 'principales', label: 'Documentos Principales' },
          { value: 'pageinterna', label: 'Páginas Internas' }
        ],
        hidden: true
      }
    ]
  },
  'salud_mental_covid_documentos': {
    title: 'Agregar documento',
    collection: 'salud_mental_covid_documentos',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        required: true,
        label: 'Título del documento',
        placeholder: 'Ej: Protocolo de seguimiento'
      },
      {
        name: 'archivo',
        type: 'file',
        required: true,
        label: 'Archivo',
        accept: '.pdf, .doc, .docx, .png, .jpg, .jpeg',
        help: 'Archivo que se abrirá o descargará al hacer clic en la tarjeta'
      },
      {
        name: 'orden',
        type: 'number',
        required: false,
        label: 'Orden de visualización',
        placeholder: 'Ej: 1',
        help: 'Número para ordenar los documentos'
      }
    ]
  },
};

// Función principal para abrir el modal
function openDynamicModal(collectionKey, options = {}) {
  const config = modalConfigs[collectionKey];
  
  if (!config) {
    console.error(`Configuración no encontrada para: ${collectionKey}`);
    return;
  }

  // Verificar si ya existe el modal
  if (document.querySelector('[data-dynamic-modal]')) {
    document.querySelector('[data-dynamic-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  // Crear HTML del modal
  // Crear HTML del modal
// Filtrar campos según opciones (categoría predefinida)
  const camposFiltrados = config.fields.filter(field => {
    // Si el campo tiene showWhen, verificar si coincide con options
    if (field.showWhen) {
      for (const [key, value] of Object.entries(field.showWhen)) {
        if (options[key] !== value) {
          return false; // No mostrar este campo
        }
      }
    }
    // Si el campo está oculto (como categoria predefinida)
    if (field.hidden) {
      return false;
    }
    return true;
  });

  // Crear HTML del modal
  const modalHTML = `
    <div class="dynamic-upload-modal open" data-dynamic-modal data-collection="${collectionKey}">
      <div class="modal-overlay" onclick="closeDynamicModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeDynamicModal()" aria-label="Cerrar">✕</button>
        
        <div class="modal-header">
          <h2>${config.title}</h2>
        </div>

        <form id="dynamic-upload-form" class="upload-form">
          ${camposFiltrados.map(field => renderField(field, options)).join('')}
          
          <div class="upload-status" id="upload-status"></div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" onclick="closeDynamicModal()">Cancelar</button>
            <button type="submit" class="btn-upload" id="btn-submit">
              <span class="btn-text">Publicar</span>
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
  
  // Inicializar lógica
  initDynamicModalLogic(config, options);
}

// Renderizar campo según tipo
function renderField(field, options = {}) {
  const required = field.required ? '*' : '';
  const helpText = field.help ? `<small class="help-text">${field.help}</small>` : '';
  
  // Si el campo tiene un valor predefinido en options
  const defaultValue = options[field.name] || '';
  
  switch(field.type) {
    case 'datetime':
      return `
        <div class="form-group">
          <label for="${field.name}">${field.label} ${required}</label>
          <input 
            type="datetime-local" 
            id="${field.name}" 
            name="${field.name}" 
            ${field.required ? 'required' : ''}
            value="${defaultValue}"
          />
          ${helpText}
        </div>
      `;
    case 'text':
      return `
        <div class="form-group">
          <label for="${field.name}">${field.label} ${required}</label>
          <input 
            type="text" 
            id="${field.name}" 
            name="${field.name}" 
            ${field.required ? 'required' : ''}
            placeholder="${field.placeholder || ''}"
            class="${field.class || ''}"
            value="${defaultValue}"
          />
          ${helpText}
        </div>
      `;
      
    case 'textarea':
      return `
        <div class="form-group">
          <label for="${field.name}">${field.label} ${required}</label>
          <textarea 
            id="${field.name}" 
            name="${field.name}" 
            rows="5"
            ${field.required ? 'data-required="true"' : ''}
            placeholder="${field.placeholder || ''}"
          >${defaultValue}</textarea>
          ${helpText}
        </div>
      `;
      
    case 'wysiwyg':
      return `
        <div class="form-group">
          <label for="${field.name}">${field.label} ${required}</label>
          <textarea 
            id="${field.name}" 
            name="${field.name}"
            ${field.required ? 'aria-required="true"' : ''}
          >${defaultValue}</textarea>
          ${helpText}
        </div>
      `;
      
    case 'file':
      return `
        <div class="form-group">
          <label for="${field.name}">${field.label} ${required}</label>
          <div class="file-input-wrapper">
            <input 
              type="file" 
              id="${field.name}" 
              name="${field.name}" 
              accept="${field.accept}"
              ${field.required ? 'required' : ''}
            />
            <div class="file-info" id="${field.name}-info"></div>
          </div>
          ${helpText}
        </div>
      `;
      
    case 'multi-file':
      return `
        <div class="form-group">
          <label for="${field.name}">${field.label} ${required}</label>
          <div class="multi-file-wrapper">
            <input 
              type="file" 
              id="${field.name}" 
              name="${field.name}" 
              accept="${field.accept}"
              ${field.required ? 'required' : ''}
              multiple
              ${field.maxFiles ? `max-files="${field.maxFiles}"` : ''}
            />
            <div class="gallery-preview" id="${field.name}-preview"></div>
          </div>
          ${helpText}
        </div>
      `;
      
    case 'select':
      return `
        <div class="form-group">
          <label for="${field.name}">${field.label} ${required}</label>
          <select 
            id="${field.name}" 
            name="${field.name}" 
            ${field.required ? 'required' : ''}
            ${defaultValue ? 'disabled' : ''}
          >
            <option value="">Seleccionar...</option>
            ${(field.options || []).map(opt => `
              <option value="${opt.value}" ${opt.value === defaultValue ? 'selected' : ''}>${opt.label}</option>
            `).join('')}
          </select>
          ${helpText}
        </div>
      `;
      
    case 'number':
      return `
        <div class="form-group">
          <label for="${field.name}">${field.label} ${required}</label>
          <input 
            type="number" 
            id="${field.name}" 
            name="${field.name}" 
            ${field.required ? 'required' : ''}
            placeholder="${field.placeholder || ''}"
            value="${defaultValue}"
          />
          ${helpText}
        </div>
      `;
      
    default:
      return '';
  }
}

// Inicializar lógica del modal
function initDynamicModalLogic(config, options = {}) {
  const form = document.getElementById('dynamic-upload-form');
  const btnSubmit = document.getElementById('btn-submit');

  initFileInputs();
  
  // Inicializar TinyMCE si existe campo WYSIWYG
  if (config.features?.includes('wysiwyg')) {
    initTinyMCE();
  }
  
  // Auto-generar slug si está configurado
  if (config.features?.includes('auto-slug')) {
    initAutoSlug();
  }
  
  // Inicializar drag & drop para galería
  if (config.features?.includes('gallery-drag-drop')) {
    initGalleryDragDrop();
  }
  
  // Manejar submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleSubmit(form, config, btnSubmit, options);
  });
}

function initFileInputs() {
  const fileInputs = document.querySelectorAll('input[type="file"]');

  fileInputs.forEach(input => {
    input.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      const fileInfo = document.getElementById(`${input.name}-info`);

      if (file && fileInfo) {
        const size = (file.size / 1024 / 1024).toFixed(2);
        fileInfo.textContent = `${file.name} (${size} MB)`;
        fileInfo.style.color = '#2f7acf';
        fileInfo.style.fontWeight = '500'
      }
    });
  });
}

// Inicializar TinyMCE
// Inicializar TinyMCE
function initTinyMCE() {
  // Buscar el primer campo wysiwyg de la configuración
  const wysiwygField = Array.from(document.querySelectorAll('textarea'))
    .find(textarea => {
      const name = textarea.name;
      // Verificar si este campo es wysiwyg según la configuración
      // (esto se puede mejorar pasando la config como parámetro)
      return true; // Por ahora buscamos cualquier textarea
    });
  
  if (!wysiwygField) return;
  
  // Cargar TinyMCE desde CDN si no existe
  if (!window.tinymce) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/tinymce@6/tinymce.min.js';
    script.referrerPolicy = 'origin';
    script.onload = () => {
      if (window.tinymce) {
        window.tinymce.baseURL = 'https://cdn.jsdelivr.net/npm/tinymce@6';
      }
      initEditor(wysiwygField);
    };
    script.onerror = () => console.error('No se pudo cargar TinyMCE.');
    document.head.appendChild(script);
  } else {
    initEditor(wysiwygField);
  }

  function initEditor(editorTarget) {
    tinymce.init({
      target: editorTarget,
      height: 400,
      plugins: 'lists paste',
      toolbar: 'undo redo | bold italic | alignleft aligncenter alignright | bullist numlist | fontsizedecrease fontsizeincrease',
      content_style: 'body { font-family: system-ui, -apple-system, sans-serif; font-size: 16px; }',
      base_url: 'https://cdn.jsdelivr.net/npm/tinymce@6',
      menubar: false,
      branding: false,
      cache_suffix: '?v=1.0.0',
      convert_urls: false,
      paste_data_images: true,
      paste_as_text: false,
      relative_urls: false,
      remove_script_host: true,
      setup(editor) {
        const fontSizes = [12, 14, 16, 18, 20, 24, 28, 32];

        function getClosestSize(currentSize) {
          let closest = fontSizes[0];
          fontSizes.forEach(size => {
            if (Math.abs(size - currentSize) < Math.abs(closest - currentSize)) {
              closest = size;
            }
          });
          return closest;
        }

        function applySize(editor, size) {
          const formatName = `fontsize-${size}`;
          editor.formatter.register(formatName, {
            inline: 'span',
            styles: { 'font-size': `${size}px` },
          });
          editor.formatter.apply(formatName);
        }

        editor.ui.registry.addButton('fontsizedecrease', {
          text: 'A-',
          tooltip: 'Disminuir tamaño de fuente',
          onAction() {
            const node = editor.selection.getNode();
            const currentSize = parseInt(editor.dom.getStyle(node, 'font-size'), 10) || 16;
            const closest = getClosestSize(currentSize);
            const index = Math.max(fontSizes.indexOf(closest) - 1, 0);
            applySize(editor, fontSizes[index]);
          },
        });

        editor.ui.registry.addButton('fontsizeincrease', {
          text: 'A+',
          tooltip: 'Aumentar tamaño de fuente',
          onAction() {
            const node = editor.selection.getNode();
            const currentSize = parseInt(editor.dom.getStyle(node, 'font-size'), 10) || 16;
            const closest = getClosestSize(currentSize);
            const index = Math.min(fontSizes.indexOf(closest) + 1, fontSizes.length - 1);
            applySize(editor, fontSizes[index]);
          },
        });
      },
    });
  }
}

// Auto-generar slug desde título
function initAutoSlug() {
  const titleInput = document.querySelector('.slug-source');
  const slugInput = document.querySelector('.slug-target');
  
  if (!titleInput || !slugInput) return;
  
  titleInput.addEventListener('input', (e) => {
    if (slugInput.value === '' || slugInput.dataset.autoGenerated === 'true') {
      const slug = generateSlug(e.target.value);
      slugInput.value = slug;
      slugInput.dataset.autoGenerated = 'true';
    }
  });
  
  slugInput.addEventListener('input', () => {
    slugInput.dataset.autoGenerated = 'false';
  });
}

// Generar slug desde texto
function generateSlug(text) {
  return text
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // Remover acentos
    .replace(/[^a-z0-9]+/g, '-') // Reemplazar no alfanuméricos con -
    .replace(/(^-|-$)/g, ''); // Remover guiones al inicio/fin
}

// Inicializar drag & drop para galería
function initGalleryDragDrop() {
  const preview = document.querySelector('.gallery-preview');
  if (!preview) return;
  
  let draggedItem = null;
  
  preview.addEventListener('dragstart', (e) => {
    if (e.target.classList.contains('gallery-item')) {
      draggedItem = e.target;
      setTimeout(() => e.target.classList.add('dragging'), 0);
    }
  });
  
  preview.addEventListener('dragend', (e) => {
    if (draggedItem) {
      draggedItem.classList.remove('dragging');
      draggedItem = null;
    }
  });
  
  preview.addEventListener('dragover', (e) => {
    e.preventDefault();
    const afterElement = getDragAfterElement(preview, e.clientY);
    if (draggedItem) {
      if (afterElement == null) {
        preview.appendChild(draggedItem);
      } else {
        preview.insertBefore(draggedItem, afterElement);
      }
    }
  });
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.gallery-item:not(.dragging)')];
  
  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Manejar submit del formulario
async function handleSubmit(form, config, btnSubmit, options = {}) {
  // Validación de WYSIWYG (dinámica según el campo configurado)
  if (config.features?.includes('wysiwyg')) {
    const wysiwygField = config.fields.find(f => f.type === 'wysiwyg');
    if (wysiwygField) {
      const editor = tinymce.get(wysiwygField.name);
      if (editor) {
        const content = editor.getContent().trim();
        if (content === '') {
          showStatus(`El campo ${wysiwygField.label} no puede estar vacío.`, 'error');
          editor.focus();
          return;
        }
      }
    }
  }
  
  setLoading(true);
  showStatus('Subiendo contenido...', 'success');
  
  // Declarar formData al inicio de la función
  let formData = new FormData(form);
  const uploadedFiles = {};
  
  try {
    // Subir archivos individuales
    for (const field of config.fields) {
      if (field.type === 'file' || field.type === 'multi-file') {
        const input = form.querySelector(`input[name="${field.name}"]`);
        if (input?.files?.length > 0) {
          if (field.type === 'file') {
            // Archivo único
            const fileId = await uploadFile(input.files[0], field.name);
            uploadedFiles[field.name] = fileId;
          } else {
            // Múltiples archivos (galería)
            const galleryIds = [];
            for (const file of input.files) {
              const fileId = await uploadFile(file, field.name);
              galleryIds.push(fileId);
            }
            uploadedFiles[field.name] = galleryIds;
          }
        }
      }
    }
    
    // Obtener contenido de TinyMCE si existe
    if (config.features?.includes('wysiwyg')) {
      const wysiwygField = config.fields.find(f => f.type === 'wysiwyg');
      if (wysiwygField) {
        const editor = window.tinymce?.get(wysiwygField.name);
        if (editor) {
          const content = editor.getContent();
          formData.set(wysiwygField.name, content);
        }
      }
    }
    
    // Preparar datos para Directus
    const itemData = {};
    config.fields.forEach(field => {
      // Solo procesar campos que no estén ocultos
      if (field.hidden) return;
      
      // Verificar si el campo debe mostrarse según showWhen
      if (field.showWhen) {
        let shouldShow = true;
        for (const [key, value] of Object.entries(field.showWhen)) {
          if (options[key] !== value) {
            shouldShow = false;
            break;
          }
        }
        if (!shouldShow) return;
      }
      
      if (field.type !== 'file' && field.type !== 'multi-file') {
        itemData[field.name] = formData.get(field.name);
      } else if (field.type === 'file') {
        itemData[field.name] = uploadedFiles[field.name];
      } else if (field.type === 'multi-file') {
        const galleryIds = uploadedFiles[field.name];
        if (galleryIds?.length) {
          itemData[field.name] = galleryIds.map(id => ({ directus_files_id: id }));
        }
      }
    });
    
    // Agregar campos de options que no estén en el form (como categoria predefinida)
    Object.keys(options).forEach(key => {
      if (!itemData[key]) {
        itemData[key] = options[key];
      }
    });
    
    // Agregar fecha automática
    itemData.fecha_subida = new Date().toISOString();
    
    // Crear item en Directus
    const response = await fetch(`${window.DIRECTUS_URL}/items/${config.collection}`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': document.cookie
      },
      body: JSON.stringify(itemData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.errors?.[0]?.message || 'Error al crear el contenido');
    }

    const result = await response.json();
    const itemId = result.data.id;

    // ==========================================
    // MANEJO ESPECIAL PARA REDICON_NOTICIAS
    // ==========================================
    if (config.collection === 'redicon_noticias') {
      console.log('📰 Noticia creada con ID:', itemId);
      console.log('🖼️ Archivos de galería subidos:', uploadedFiles.galeria_imagenes);
      
      if (uploadedFiles.galeria_imagenes && uploadedFiles.galeria_imagenes.length > 0) {
        console.log(`📸 Creando ${uploadedFiles.galeria_imagenes.length} imágenes en galería...`);
        
        for (let i = 0; i < uploadedFiles.galeria_imagenes.length; i++) {
          const fileId = uploadedFiles.galeria_imagenes[i];
          console.log(`📸 Imagen ${i + 1}:`, fileId);
          
          const galleryData = {
            redicon_noticias_id: itemId,
            archivo: fileId,
            orden: i
          };
          
          console.log('📤 Enviando a Directus:', galleryData);
          
          const galleryResponse = await fetch(`${window.DIRECTUS_URL}/items/redicon_noticias_galeria`, {
            method: 'POST',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
              'Cookie': document.cookie
            },
            body: JSON.stringify(galleryData)
          });
          
          if (!galleryResponse.ok) {
            const errorData = await galleryResponse.json();
            console.error('❌ Error al crear imagen de galería:', errorData);
          } else {
            const successData = await galleryResponse.json();
            console.log('✅ Imagen creada:', successData.data);
          }
        }
      } else {
        console.log('⚠️ No hay imágenes de galería para crear');
      }
    }

    showStatus('Contenido publicado correctamente', 'success');

    setTimeout(() => {
      closeDynamicModal();
      location.reload();
    }, 1500);
    
  } catch (error) {
    console.error('Error:', error);
    showStatus(`Error: ${error.message}`, 'error');
    setLoading(false);
  }
}

// Subir archivo a Directus Files
async function uploadFile(file, fieldName) {
  const fileFormData = new FormData();
  fileFormData.append('file', file);
  fileFormData.append('title', file.name);
  
  console.log('Subiendo archivo:', file.name);
  
  const response = await fetch(`${window.DIRECTUS_URL}/files`, {
    method: 'POST',
    credentials: 'include',
    headers: { 
      'Cookie': document.cookie 
    },
    body: fileFormData
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error('Error en upload:', errorData);
    
    if (response.status === 403) {
      throw new Error('Permisos insuficientes para subir archivos.');
    }
    throw new Error(`Error al subir ${file.name}`);
  }
  
  const data = await response.json();
  console.log('Archivo subido:', data.data?.id);
  return data.data.id;
}

// Utilidades
function setLoading(isLoading) {
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');
  
  if (btnSubmit) btnSubmit.disabled = isLoading;
  if (btnText && btnLoading) {
    btnText.style.display = isLoading ? 'none' : 'inline';
    btnLoading.style.display = isLoading ? 'flex' : 'none';
  }
}

function showStatus(message, type) {
  const status = document.getElementById('upload-status');
  if (status) {
    status.textContent = message;
    status.className = `upload-status show ${type}`;
  }
}

function closeDynamicModal() {
  const modal = document.querySelector('[data-dynamic-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
      // Destruir TinyMCE si esta presente
      if (window.tinymce) {
        tinymce.remove();
      }
    }, 300);
  }
}

// Hacer funciones globales
window.openDynamicModal = openDynamicModal;
window.closeDynamicModal = closeDynamicModal;