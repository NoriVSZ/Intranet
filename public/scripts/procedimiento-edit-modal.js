/**
 * procedimiento-edit-modal.js
 * Modal genérico para modificar documentos en diferentes colecciones
 */

// Configuración de campos por colección
const editConfigs = {
  'imalab_contenido': {
    title: 'Editar IMALAB',
    fields: ['imagen']
  },
  'imalab_documentos': {
    title: 'Editar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'redicon_instructivos':{
    title: 'Editar Instructivo',
    fields: ['titulo', 'archivo', 'orden']
  },
  'redicon_procedimientos':{
    title: 'Editar Procedimiento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'redicon_protocolos':{
    title: 'Editar Protocolo',
    fields: ['titulo', 'archivo', 'orden']
  },
  'redicon_programas':{
    title: 'Editar Programa',
    fields: ['titulo', 'archivo', 'orden']
  },
  'redicon_noticias':{
    title: 'Editar Noticia',
    fields: ['titulo', 'slug', 'imagen_portada', 'texto', 'imagenes']
  },
  'desarrollo_programa_anual': {
    title: 'Editar programa anual',
    fields: ['archivo']
  },
  'desarrollo_anexos': {
    title: 'Editar Anexo',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'desarrollo_quienes_somos':{
    title: 'Editar Contenido',
    fields: ['nombre', 'cargo', 'foto', 'orden']
  },
  'desarrollo_actividades': { 
    title: 'Editar Actividad', 
    fields: ['titulo', 'descripcion', 'fecha_subida', 'imagen_portada', 'archivo_pdf', 'medios', 'orden']
  },
  'estadisticas_inicio': {
    title: 'Cambiar Imagen',
    fields: ['imagen']
  },
  'estadisticas_inicio_documentos': {
    title: 'Editar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'estadisticas_cartillas': {
    title: 'Cambiar Imagen',
    fields: ['imagen']
  },
  'estadisticas_cartillas_documentos': {
    title: 'Editar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'estadisticas_formularios': {
    title: 'Cambiar Imagen',
    fields: ['imagen']
  },
  'estadisticas_formularios_documentos': {
    title: 'Editar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'finanzas_documentos': {
    title: 'Editar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'recaudacion_categorias': {
    title: 'Editar Categoría',
    fields: ['nombre', 'orden']
  },
  'recaudacion_documentos': {
    title: 'Editar Archivo',
    fields: ['titulo', 'archivo', 'categoria', 'orden']
  },
  'mantenimiento_documentos':{
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'categoria', 'orden']
  },
  'mantenimiento_categorias':{
    title: 'Modificar Categoría',
    fields: ['nombre', 'orden']
  },
  'urgencia_archivos':{
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'urgencia_img': {
    title: 'Cambiar Imagen',
    fields: ['imagen']
  },
  'proa_archivos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'proa_videos': {
    title: 'Modificar Video',
    fields: ['titulo', 'video', 'orden']
  },
  'nefrologia_categorias': {
    title: 'Modificar Categoría',
    fields: ['nombre', 'orden']
  },
  'nefrologia_documentos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'categoria', 'orden']
  },
  'medicina_nuclear_contenido':{
    title: 'Editar Contenido',
    fields: ['imagen_superior', 'imagen_inferior']
  },
  'medicina_nuclear_documentos':{
    title: 'Modificar fecha de evento',
    fields: ['titulo', 'archivo', 'descripcion', 'orden']
  },
  'comite_etico_miembros': {
    title: 'Modificar Miembro',
    fields: ['cargo', 'persona', 'descripcion', 'orden']
  },
  'comite_etico_requisitos': {
    title: 'Modificar Requisito',
    fields: ['titulo', 'descripcion', 'archivo', 'orden']
  },
  'comite_etico_memoria': {
    title: 'Modificar Documento de Memoria',
    fields: ['titulo', 'archivo', 'orden']
  },
  'comite_etico_reglamento': {
    title: 'Modificar Reglamento',
    fields: ['titulo', 'archivo']
  },
  'comite_etico_resolucion': {
    title: 'Modificar Resolución',
    fields: ['titulo', 'archivo']
  },
  'comite_etico_documentos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'categoria', 'orden']
  },
  'comite_etico_categorias': {
    title: 'Modificar Categoría',
    fields: ['nombre', 'orden']
  },
  'relaciones_publicas_galeria': {
    title: 'Titulo para Galeria',
    fields: ['titulo', 'imagen_portada', 'orden']
  },
  'relaciones_publicas_imagenes': {
    title: 'Modificar',
    fields: ['titulo', 'archivo']
  },
  'cofach_sectores': {
    title: 'Modificar Anexo',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cofach_mesa_central': {
    title: 'Modificar Anexo',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cofach_residencia': {
    title: 'Modificar Anexo',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cofach_rayos': {
    title: 'Modificar Anexo',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cofach_direccion': {
    title: 'Modificar Anexo',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_direccion': {
    title: 'Modificar Anexo',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_planificacion_y_control_operativo': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_modulos': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_oftalmologia': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_nutricion': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_silla_rotatoria': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_secretaria_sdep': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_secretaria_sdef': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_abastecimiento': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_mesa_central': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_archivo': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_dental': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_sala_procedimientos': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_orl': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_enfermeras': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_doc_investigacion': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_personal': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_gat_simulador': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cmae_camara_hipobarica': {
    title: '',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'e_t_muestra_documentos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo']
  },
  'e_t_muestra_documentos_categoria': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'docencia_documentos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo']
  },
  'docencia_documentos_categoria': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'c_informado_documentos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo']
  },
  'c_informado_info_medica': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'cmae_documentos': {
    title: 'Modificar Documento CMAE',
    fields: ['titulo', 'archivo']
  },
  'acreditacion_documentos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'acreditacion_categorias': {
    title: 'Modificar Categoría',
    fields: ['nombre', 'orden']
  },
  'apuntes_documentos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'categoria', 'orden']
  },
  'apuntes_categorias': {
    title: 'Modificar Categoría',
    fields: ['nombre', 'orden']
  },
  'subd_contratos_no_medicos': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_control_central': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_apoyo_general': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_recepcion_despacho': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_admin_central': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'consignaciones': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'farmacia_qf': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'carros_omnicell': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'almacen_distribucion_insumos_clinicos': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'insumos_clinicos_consignados': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'almacen_abast_generales': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_apoyo_operativo': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_edireccion_abastecimientoducacion': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_educacion': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_gestion_y_servicios': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'septo_costos_y_aranceles': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_contabilidad_y_finanzas': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_recursos_humanos': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_convenios': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_estadisticas': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'direccion': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subdireccion_ti': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'otros': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'transporte': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'estacionamiento_caja': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'infraestructura': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_alimentacion': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_servicios_generales': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_de_climatizacion': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'taller_electrico': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'central_termica': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'equipos_medicos': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'taller_de_sistemas': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_de_sistemas': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_control_de_mantenimiento': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_mantenimiento': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'direccion_apoyo_general': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'imalab': {
    title: 'Modificar Contacto',
    fields: ['servicio', 'informacion', 'telefono', 'orden']
  },
  'cons_juanita_aguirre': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cons_stgo_centro': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cons_tantauco': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'centro_tantauco': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'enfermeria_baeb': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'plana_mayor': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'ersam': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_clinico_medicina': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_clinico_quirurgico': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_clinico_cardio': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_clinico_pabellon_quirurgico': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'salud_mental': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'centro_medico': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'unidad_hemato_oncologia': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'medicina_hiperbarica': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'cdt': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_clinico_urgencia': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'jefe_iaas': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subd_de_enfermeria': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'unidad_geriatria': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_clinico_pediatria_hospitalizados': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'departamento_gineco_obstetricia': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'departamento_paciente_critico': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'pensionado_4_y_5_piso': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'medicina_preventiva': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_clinico_medicina_fisica': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'consultorio_pediatrico': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'departamento_clinico_ambulatorio': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'some': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'call_center': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'central_camilleros': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_contratos_imalab': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'depto_lista_de_espera': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'medicina_reproductiva': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'jefatura': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'direccion_org_salud': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'auditoria_administrativa': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'auditoria_juridica': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'relaciones_publicas': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'comite_etico_ca': {
    title: 'Modificar Contacto',
    fields: ['cargo', 'persona', 'anexo', 'orden_personal']
  },
  'subdireccion_educacion_universidades': {
    title: 'Modificar Universidad',
    fields: ['nombre', 'logo', 'orden']
  },
  'subdireccion_educacion_cursos': {
    title: 'Modificar Curso',
    fields: ['titulo', 'url', 'orden']
  },
  'subdireccion_educacion_certificados': {
    title: 'Modificar Certificado',
    fields: ['categoria', 'titulo', 'archivo', 'orden']
  },
  'subdireccion_educacion_noticias': {
    title: 'Modificar Noticia',
    fields: ['titulo', 'slug', 'resumen', 'contenido', 'imagen']
  },
  'docs_direccion_medica': {
    title: 'Modificar',
    fields: ['titulo', 'categoria_diremedica', 'archivo', 'url']
  },
  'curso_prevencion_iaas': {
    title: 'Modificar Contenido',
    fields: ['titulo', 'imagen', 'video', 'archivo']
  },
  'reas': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'guarnicion': {
    title: 'Modificar Rol de Guardia',
    fields: ['titulo', 'archivo', 'orden']
  },
  'depto_planificacion_docs': {
    title: 'Modificar documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'depto_planificacion_btns': {
    title: 'Modificar Acceso Directo',
    fields: ['titulo_boton', 'icono_boton', 'enlace_boton', 'orden']
  },
  'departamento_calidad': {
    title: 'Modificar',
    fields: ['titulo', 'archivo', 'url']
  },
  'plana_mayor_docs': {
    title: 'Editar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'plana_mayor_botones': {
    title: 'Editar Acceso Directo',
    fields: ['titulo_boton', 'icono_boton', 'enlace_boton', 'orden']
  },
  'fundacion_colabora': {
    title: 'Editar Video Fundacion Colabora',
    fields: ['titulo', 'imagen', 'video', 'orden']
  },
  'fundacion_perez_rifo': {
    title: 'Editar Doc',
    fields: ['titulo', 'archivo', 'orden']
  },
  'soma_protocolos': {
    title: 'Modificar Contenido de Protocolos',
    fields: ['titulo', 'tipo_contenido', 'archivo', 'url', 'orden']
  },
  'soma_capacitacion': {
    title: 'Modificar Contenido de Capacitación',
    fields: ['titulo', 'subcategoria', 'tipo_contenido', 'archivo', 'url']
  },
  'soma_emergencias': {
    title: 'Modificar Contenido de Emergencias',
    fields: ['titulo', 'subcategoria', 'tipo_contenido', 'archivo', 'url']
  },
  'soma_seguridad': {
    title: 'Modificar Contenido de Seguridad',
    fields: ['titulo', 'subcategoria', 'tipo_contenido', 'archivo', 'url']
  },
  'soma_documentacion': {
    title: 'Modificar Documento',
    fields: ['titulo', 'subcategoria', 'tipo_contenido', 'archivo', 'url']
  },
  'soma_organigrama': {
    title: 'Modificar Organigrama',
    fields: ['titulo', 'subcategoria', 'tipo_contenido', 'archivo', 'url']
  },
  'soma_boletines': {
    title: 'Modificar Boletín SOMA',
    fields: ['titulo', 'imagen_portada', 'archivo']
  },
  'denuncias_acoso_sexual':{
    title: 'Editar Documento',
    fields: ['titulo', 'archivo', 'orden']
  },
  'ley_deberes_derechos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo', 'fecha_subida']
  },
  'ges': {
    title: 'Editar Documento GES',
    fields: ['titulo', 'archivo', 'orden']
  },
  'vds_contenido_clinico': {
    title: 'Modificar Video',
    fields: ['titulo', 'imagen', 'video', 'url']
  },
  'boletines_div_org_salud': {
    title: 'Modificar Boletin',
    fields: ['titulo', 'imagen', 'archivo_pdf']
  },
  'boletines_sisaf': {
    title: 'Modificar Boletín SISAF',
    fields: ['titulo', 'imagen', 'archivo_pdf']
  },
  'documentos_informativos': {
    title: 'Modificar Documento',
    fields: ['titulo', 'imagen', 'archivo_pdf']
  },
  'informativo_institucional': {
    title: 'Modificar Informativo',
    fields: ['titulo', 'imagen', 'archivo_pdf']
  },
  'informacion_comando_personal': {
    title: 'Modificar Información Comando',
    fields: ['titulo', 'imagen', 'archivo_pdf']
  },
  'departamento_comunicacional': {
    title: 'Modificar Comunicado',
    fields: ['titulo', 'imagen', 'archivo_pdf']
  },
  'sistemas_informaticos_botones':{
    title: 'Modificar Boton de sistema',
    fields: ['titulo', 'imagen', 'url', 'orden']
  },
  'subdireccion_enfermeria_galeria':{
    title: 'Modificar articulo de galeria',
    fields: ['titulo', 'imagen_portada']
  },
  'subdireccion_enfermeria_documentos':{
    title: 'Modificar Documento',
    fields: ['titulo', 'archivo']
  },
  'formatos_fach':{
    title:'Modificar documento',
    fields: ['titulo', 'orden', 'archivo']
  },
  'Links': {
    title: 'Modificar Link',
    fields: ['sitio', 'descripcion', 'url', 'orden'],
    descripcionOptional: true
  },
  'proc_instructivos': {
    title: 'Modificar Instructivo',
    fields: ['titulo_documento', 'descripcion', 'fecha_subida', 'archivo']
  },
  'procedimientos_administrativos': {
    title: 'Modificar Procedimiento Administrativo',
    fields: ['titulo_documento', 'descripcion', 'fecha_subida', 'archivo']
  },
  'procedimientos_logisticos': {
    title: 'Modificar Procedimiento Logístico',
    fields: ['titulo_documento', 'descripcion', 'fecha_subida', 'archivo']
  },
  'procedimientos_operacionales': {
    title: 'Modificar Procedimiento Operacional',
    fields: ['titulo_archivo', 'descripcion', 'fecha_subida', 'archivo']
  },
  'proc_seguridad_militar': {
    title: 'Modificar Procedimiento de Seguridad Militar',
    fields: ['titulo_documento', 'descripcion', 'fecha_subida', 'archivo']
  },
  'orden_del_dia': {
    title: 'Modificar Orden del Día',
    fields: ['nombre_del_documento', 'fecha_subida', 'archivo']
  },
  'comunicados_cj': {
    title: 'Modificar Comunicado CJ',
    fields: ['nombre_del_documento', 'fecha_subida', 'archivo']
  },
  'salud_mental_covid_documentos': {
    title: 'Modificar documento',
    fields: ['titulo', 'archivo', 'orden']
  }
};

async function openProcedimientoEditModal(itemId, collection) {
  const config = editConfigs[collection];
  
  if (!config) {
    console.error(`Configuración no encontrada para: ${collection}`);
    alert('Error: Configuración de edición no disponible para esta colección');
    return;
  }

  if (document.querySelector('[data-edit-modal]')) {
    document.querySelector('[data-edit-modal]').classList.add('open');
    document.body.style.overflow = 'hidden';
    return;
  }

  const loadingHTML = `
    <div class="upload-modal open" data-edit-modal>
      <div class="modal-overlay" onclick="closeEditModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeEditModal()" aria-label="Cerrar">✕</button>
        <div class="modal-header">
          <h2>Cargando documento...</h2>
        </div>
        <div style="text-align: center; padding: 2rem;">
          <div class="spinner" style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #2196F3; border-radius: 50%; animation: spin 1s linear infinite;"></div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', loadingHTML);
  document.body.style.overflow = 'hidden';

  try {
    const response = await fetch(`${window.DIRECTUS_URL}/items/${collection}/${itemId}`, {
      method: 'GET',
      credentials: 'include',
      headers: { 'Cookie': document.cookie }
    });

    if (!response.ok) {
      throw new Error('Error al cargar los datos del documento');
    }

    const data = await response.json();
    const item = data.data;

    let fieldsToShow = config.fields;

    if (collection === 'departamento_calidad' && item.categoria_deptocalidad) {
      if (item.categoria_deptocalidad === 'pageinterna') {
        fieldsToShow = ['titulo', 'url'];
      } else if (item.categoria_deptocalidad === 'principales') {
        fieldsToShow = ['titulo', 'archivo'];
      }
    }

    const fechaFormateada = item.fecha_subida ? new Date(item.fecha_subida).toISOString().split('T')[0] : '';

    const archivoActual = {};
    const camposArchivo = ['archivo', 'imagen', 'imagen_portada', 'archivo_pdf', 'logo', 'video', 'icono_boton', 'foto'];
    
    for (const campo of camposArchivo) {
      if (item[campo]) {
        try {
          const fileResponse = await fetch(`${window.DIRECTUS_URL}/files/${item[campo]}`, {
            credentials: 'include',
            headers: { 'Cookie': document.cookie }
          });
          if (fileResponse.ok) {
            const fileData = await fileResponse.json();
            archivoActual[campo] = fileData.data?.title || 'Archivo actual';
          } else {
            archivoActual[campo] = 'Sin archivo';
          }
        } catch (error) {
          archivoActual[campo] = 'Sin archivo';
        }
      } else {
        archivoActual[campo] = 'Sin archivo';
      }
    }

    const formFields = generateFormFields(fieldsToShow, item, fechaFormateada, archivoActual, config);

    const modal = document.querySelector('[data-edit-modal]');
    if (modal) {
      modal.remove();
    }

    const modalHTML = `
      <div class="upload-modal open" data-edit-modal data-item-id="${itemId}" data-collection="${collection}">
        <div class="modal-overlay" onclick="closeEditModal()"></div>
        <div class="modal-content">
          <button class="modal-close" onclick="closeEditModal()" aria-label="Cerrar">✕</button>
          
          <div class="modal-header">
            <h2>${config.title}</h2>
            <p>Edita los campos que deseas actualizar</p>
          </div>

          <form id="edit-form" class="upload-form">
            ${formFields}

            <div class="upload-status" id="edit-status"></div>

            <div class="form-actions">
              <button type="button" class="btn-cancel" onclick="closeEditModal()">Cancelar</button>
              <button type="submit" class="btn-upload" id="edit-btn-submit">
                <span class="btn-text">Guardar Cambios</span>
                <span class="btn-loading" style="display: none;">
                  <span class="spinner"></span> Guardando...
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    initEditModalLogic(itemId, collection, config);

  } catch (error) {
    console.error('Error al cargar documento:', error);
    alert(`Error: ${error.message}`);
    closeEditModal();
  }
}

function generateFormFields(fields, item, fechaFormateada, archivoActual, config) {
  let html = '';
  const descripcionOptional = config?.descripcionOptional || false;

  fields.forEach(field => {
    switch(field) {
      case 'cargo':
        html += `
          <div class="form-group">
            <label for="edit-cargo">Cargo *</label>
            <input 
              type="text" 
              id="edit-cargo" 
              name="cargo" 
              required 
              value="${item.cargo || ''}"
            />
          </div>
        `;
        break;

      case 'servicio':
        html += `
          <div class="form-group">
            <label for="edit-servicio">Servicio *</label>
            <input 
              type="text" 
              id="edit-servicio" 
              name="servicio" 
              required 
              value="${item.servicio || ''}"
            />
          </div>
        `;
        break;

      case 'persona':
        html += `
          <div class="form-group">
            <label for="edit-persona">Responsable</label>
            <input 
              type="text" 
              id="edit-persona" 
              name="persona" 
              value="${item.persona || ''}"
            />
          </div>
        `;
        break;

      case 'informacion':
        html += `
          <div class="form-group">
            <label for="edit-informacion">Información</label>
            <input 
              type="text" 
              id="edit-informacion" 
              name="informacion" 
              value="${item.informacion || ''}"
            />
          </div>
        `;
        break;

      case 'anexo':
        html += `
          <div class="form-group">
            <label for="edit-anexo">Anexo</label>
            <input 
              type="text" 
              id="edit-anexo" 
              name="anexo" 
              value="${item.anexo || ''}"
              placeholder="Ej: 26003"
            />
            <small class="help-text">Deja vacío si no aplica</small>
          </div>
        `;
        break;

      case 'telefono':
        html += `
          <div class="form-group">
            <label for="edit-telefono">Teléfono</label>
            <input 
              type="text" 
              id="edit-telefono" 
              name="telefono" 
              value="${item.telefono || ''}"
              placeholder="Ej: 26003"
            />
            <small class="help-text">Deja vacío si no aplica</small>
          </div>
        `;
        break;

      case 'orden_personal':
        html += `
          <div class="form-group">
            <label for="edit-orden-personal">Orden</label>
            <input 
              type="number" 
              id="edit-orden-personal" 
              name="orden_personal" 
              value="${item.orden_personal || 0}"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar (menor número = aparece primero)</small>
          </div>
        `;
        break;

      case 'nombre':
        html += `
          <div class="form-group">
            <label for="edit-nombre">Nombre *</label>
            <input 
              type="text" 
              id="edit-nombre" 
              name="nombre" 
              required 
              value="${item.nombre || ''}"
              placeholder="Ej: Universidad de Chile"
            />
          </div>
        `;
        break;

      case 'logo':
        html += `
          <div class="form-group">
            <label>Logo Actual</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              ${archivoActual.logo || 'Sin logo'}
            </div>
          </div>

          <div class="form-group">
            <label for="edit-logo">Nuevo Logo (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="edit-logo" 
                name="logo" 
                accept="image/*"
              />
              <div class="file-info" id="edit-logo-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener el logo actual</small>
          </div>
        `;
        break;

      case 'resumen':
        html += `
          <div class="form-group">
            <label for="edit-resumen">Resumen</label>
            <textarea 
              id="edit-resumen" 
              name="resumen" 
              rows="3"
              placeholder="Breve descripción de la noticia"
            >${item.resumen || ''}</textarea>
          </div>
        `;
        break;

      case 'titulo_boton':
        html += `
          <div class="form-group">
            <label for="edit-titulo-boton">Título del Botón *</label>
            <input 
              type="text" 
              id="edit-titulo-boton" 
              name="titulo_boton" 
              required 
              value="${item.titulo_boton || ''}"
            />
          </div>
        `;
        break;

      case 'icono_boton':
        html += `
          <div class="form-group">
            <label>Ícono Actual</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              ${archivoActual.icono_boton || 'Sin ícono'}
            </div>
          </div>

          <div class="form-group">
            <label for="edit-icono-boton">Nuevo Ícono (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="edit-icono-boton" 
                name="icono_boton" 
                accept="image/*"
              />
              <div class="file-info" id="edit-icono-boton-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener el ícono actual</small>
          </div>
        `;
        break;

      case 'enlace_boton':
        html += `
          <div class="form-group">
            <label for="edit-enlace-boton">Enlace/URL</label>
            <input 
              type="text" 
              id="edit-enlace-boton" 
              name="enlace_boton" 
              value="${item.enlace_boton || ''}"
              placeholder="https://ejemplo.com"
            />
          </div>
        `;
        break;

      case 'video':
        html += `
          <div class="form-group">
            <label>Video Actual</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              ${archivoActual.video || 'Sin video'}
            </div>
          </div>

          <div class="form-group">
            <label for="edit-video">Nuevo Video (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="edit-video" 
                name="video" 
                accept="video/*"
              />
              <div class="file-info" id="edit-video-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener el video actual</small>
          </div>
        `;
        break;

      case 'subcategoria':
        html += `
          <div class="form-group">
            <label for="edit-subcategoria">Subcategoría *</label>
            <input 
              type="text" 
              id="edit-subcategoria" 
              name="subcategoria" 
              required 
              value="${item.subcategoria || ''}"
              placeholder="Ej: Accidente Cortopunzantes"
            />
          </div>
        `;
        break;

      case 'tipo_contenido':
        html += `
          <div class="form-group">
            <label for="edit-tipo-contenido">Tipo de Contenido *</label>
            <select id="edit-tipo-contenido" name="tipo_contenido" required>
              <option value="pdf" ${item.tipo_contenido === 'pdf' ? 'selected' : ''}>PDF</option>
              <option value="imagen" ${item.tipo_contenido === 'imagen' ? 'selected' : ''}>Imagen</option>
              <option value="video" ${item.tipo_contenido === 'video' ? 'selected' : ''}>Video</option>
              <option value="link" ${item.tipo_contenido === 'link' ? 'selected' : ''}>Link Externo</option>
              <option value="pptx" ${item.tipo_contenido === 'pptx' ? 'selected' : ''}>PowerPoint</option>
            </select>
          </div>
        `;
        break;

      case 'titulo_documento':
        html += `
          <div class="form-group">
            <label for="edit-titulo">Título del Documento *</label>
            <input 
              type="text" 
              id="edit-titulo" 
              name="titulo_documento" 
              required 
              value="${item.titulo_documento || ''}"
            />
          </div>
        `;
        break;

      case 'titulo_archivo':
        html += `
          <div class="form-group">
            <label for="edit-titulo">Título del Documento *</label>
            <input 
              type="text" 
              id="edit-titulo" 
              name="titulo_archivo" 
              required 
              value="${item.titulo_archivo || ''}"
            />
          </div>
        `;
        break;

      case 'nombre_del_documento':
        html += `
          <div class="form-group">
            <label for="edit-nombre">Nombre del Documento *</label>
            <input 
              type="text" 
              id="edit-nombre" 
              name="nombre_del_documento" 
              required 
              value="${item.nombre_del_documento || ''}"
            />
          </div>
        `;
        break;

      case 'sitio':
        html += `
          <div class="form-group">
            <label for="edit-sitio">Nombre del Sitio *</label>
            <input 
              type="text" 
              id="edit-sitio" 
              name="sitio" 
              required 
              value="${item.sitio || ''}"
            />
          </div>
        `;
        break;

      case 'descripcion':
        if (descripcionOptional) {
          html += `
            <div class="form-group">
              <label for="edit-descripcion">Descripción</label>
              <textarea 
                id="edit-descripcion" 
                name="descripcion" 
                rows="3"
              >${item.descripcion || ''}</textarea>
            </div>
          `;
        } else {
          html += `
            <div class="form-group">
              <label for="edit-descripcion">Descripción / Tema *</label>
              <textarea 
                id="edit-descripcion" 
                name="descripcion" 
                rows="3"
                required
              >${item.descripcion || ''}</textarea>
            </div>
          `;
        }
        break;

      case 'slug':
        html += `
          <div class="form-group">
            <label for="edit-slug">Slug (URL amigable) *</label>
            <input 
              type="text" 
              id="edit-slug" 
              name="slug" 
              required 
              value="${item.slug || ''}"
              placeholder="ej: mi-noticia-2026"
            />
            <small class="help-text">Solo letras minúsculas, números y guiones (sin espacios)</small>
          </div>
        `;
        break;

      case 'contenido':
        html += `
          <div class="form-group">
            <label for="edit-contenido">Contenido *</label>
            <textarea 
              id="edit-contenido" 
              name="contenido" 
              rows="10"
              required
            >${item.contenido || ''}</textarea>
          </div>
        `;
        break;

      case 'url':
        html += `
          <div class="form-group">
            <label for="edit-url">URL *</label>
            <input 
              type="text" 
              id="edit-url" 
              name="url" 
              value="${item.url || ''}"
              placeholder="https://ejemplo.com"
            />
          </div>
        `;
        break;

      case 'orden':
        html += `
          <div class="form-group">
            <label for="edit-orden">Orden</label>
            <input 
              type="number" 
              id="edit-orden" 
              name="orden" 
              value="${item.orden || '0'}"
              placeholder="0"
            />
            <small class="help-text">Número para ordenar (menor número = aparece primero)</small>
          </div>
        `;
        break;

      case 'fecha_subida':
        html += `
          <div class="form-group">
            <label for="edit-fecha">Fecha *</label>
            <input 
              type="date" 
              id="edit-fecha" 
              name="fecha_subida" 
              required 
              value="${fechaFormateada}"
            />
          </div>
        `;
        break;

      case 'archivo':
        html += `
          <div class="form-group">
            <label>Archivo Actual</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              ${archivoActual.archivo || 'Sin archivo'}
            </div>
          </div>

          <div class="form-group">
            <label for="edit-archivo">Nuevo Archivo (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="edit-archivo" 
                name="archivo" 
                accept=".pdf,.doc,.docx"
              />
              <div class="file-info" id="edit-file-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener el archivo actual</small>
          </div>
        `;
        break;

      case 'titulo':
        html += `
          <div class="form-group">
            <label for="edit-titulo">Título *</label>
            <input 
              type="text" 
              id="edit-titulo" 
              name="titulo" 
              required 
              value="${item.titulo || ''}"
            />
          </div>
        `;
        break;

      case 'imagen_portada':
        html += `
          <div class="form-group">
            <label>Imagen de Portada Actual</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              ${archivoActual.imagen_portada || 'Sin archivo'}
            </div>
          </div>

          <div class="form-group">
            <label for="edit-imagen-portada">Nueva Imagen de Portada (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="edit-imagen-portada" 
                name="imagen_portada" 
                accept="image/*"
              />
              <div class="file-info" id="edit-portada-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener la imagen actual</small>
          </div>
        `;
        break;

      case 'imagen':
        html += `
          <div class="form-group">
            <label>Imagen Actual</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              ${archivoActual.imagen || 'Sin archivo'}
            </div>
          </div>

          <div class="form-group">
            <label for="edit-imagen">Nueva Imagen (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="edit-imagen" 
                name="imagen" 
                accept="image/*"
              />
              <div class="file-info" id="edit-imagen-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener la imagen actual</small>
          </div>
        `;
        break;

      case 'foto':
        html += `
          <div class="form-group">
            <label>Foto Actual</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              ${archivoActual.foto || 'Sin archivo'}
            </div>
          </div>

          <div class="form-group">
            <label for="edit-foto">Nueva Foto (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="edit-foto" 
                name="foto" 
                accept="image/*"
              />
              <div class="file-info" id="edit-foto-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener la imagen actual</small>
          </div>
        `;
        break;

      case 'archivo_pdf':
        html += `
          <div class="form-group">
            <label>PDF Actual</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              ${archivoActual.archivo_pdf || 'Sin archivo'}
            </div>
          </div>

          <div class="form-group">
            <label for="edit-archivo-pdf">Nuevo PDF (opcional)</label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                id="edit-archivo-pdf" 
                name="archivo_pdf" 
                accept=".pdf"
              />
              <div class="file-info" id="edit-archivo-pdf-info"></div>
            </div>
            <small class="help-text">Deja vacío para mantener el PDF actual</small>
          </div>
        `;
        break;

      case 'medios':
        html += `
          <div class="form-group">
            <label>Medios Asociados</label>
            <div class="file-info" style="background: #f5f5f5; padding: 0.75rem; border-radius: 4px;">
              <p style="margin: 0; color: #666; font-size: 0.9rem;">
                Los medios (imágenes/videos) se pueden agregar o editar desde el modal de actividades. 
                Para modificar los medios, guarde los cambios de esta actividad y luego use el botón de edición nuevamente para actualizar.
              </p>
            </div>
          </div>
        `;
        break;

      case 'categoria':
        html += `
          <div class="form-group">
            <label for="edit-categoria">Categoría *</label>
            <input 
              type="text" 
              id="edit-categoria" 
              name="categoria" 
              required 
              value="${item.categoria || ''}"
              placeholder="Ej: ACV 2026"
            />
            <small class="help-text">Los certificados se agruparán por esta categoría</small>
          </div>
        `;
        break;

      case 'categoria_diremedica':
        html += `
          <div class="form-group">
            <label for="edit-categoria">Categoría *</label>
            <select id="edit-categoria" name="categoria_diremedica" required>
              <option value="documentos" ${item.categoria_diremedica === 'documentos' ? 'selected' : ''}>Documentos Principales</option>
              <option value="paginasinternas" ${item.categoria_diremedica === 'paginasinternas' ? 'selected' : ''}>Páginas Internas</option>
            </select>
          </div>
        `;
        break;
    }
  });

  return html;
}

function closeEditModal() {
  const modal = document.querySelector('[data-edit-modal]');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function initEditModalLogic(itemId, collection, config) {
  const form = document.getElementById('edit-form');
  const fileInput = document.getElementById('edit-archivo');
  const fileInfo = document.getElementById('edit-file-info');
  const status = document.getElementById('edit-status');
  const btnSubmit = document.getElementById('edit-btn-submit');
  const btnText = btnSubmit?.querySelector('.btn-text');
  const btnLoading = btnSubmit?.querySelector('.btn-loading');
  const portadaFileInput = document.getElementById('edit-imagen-portada');
  const portadaInfo = document.getElementById('edit-portada-info');
  const imagenFileInput = document.getElementById('edit-imagen');
  const imagenInfo = document.getElementById('edit-imagen-info');
  const archivoPdfInput = document.getElementById('edit-archivo-pdf');
  const archivoPdfInfo = document.getElementById('edit-archivo-pdf-info');
  const logoFileInput = document.getElementById('edit-logo');
  const logoInfo = document.getElementById('edit-logo-info');
  const imagenInput = document.getElementById('edit-foto');
  const imagenInfoInput = document.getElementById('edit-foto-info');

  if (!form) return;

  if (logoFileInput) {
    logoFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file && logoInfo) {
        const size = (file.size / 1024 / 1024).toFixed(2);
        logoInfo.textContent = `${file.name} (${size} MB)`;
      }
    });
  }

  if (imagenFileInput) {
    imagenFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file && imagenInfo) {
        const size = (file.size / 1024 / 1024).toFixed(2);
        imagenInfo.textContent = `${file.name} (${size} MB)`;
      }
    });
  }

  if (archivoPdfInput) {
    archivoPdfInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file && archivoPdfInfo) {
        const size = (file.size / 1024 / 1024).toFixed(2);
        archivoPdfInfo.textContent = `${file.name} (${size} MB)`;
      }
    });
  }

  if (portadaFileInput) {
    portadaFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file && portadaInfo) {
        const size = (file.size / 1024 / 1024).toFixed(2);
        portadaInfo.textContent = `${file.name} (${size} MB)`;
      }
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file && fileInfo) {
        const size = (file.size / 1024 / 1024).toFixed(2);
        fileInfo.textContent = `${file.name} (${size} MB)`;
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const nuevoArchivo = fileInput?.files?.[0];
    
    const updateData = {};
    const descripcionOptional = config?.descripcionOptional || false;

    for (const field of config.fields) {
      switch(field) {
        case 'cargo':
          updateData.cargo = formData.get('cargo');
          break;

        case 'persona':
          updateData.persona = formData.get('persona');
          break;

        case 'anexo':
          updateData.anexo = formData.get('anexo') || null;
          break;

        case 'servicio':
          updateData.servicio = formData.get('servicio');
          break;

        case 'informacion':
          updateData.informacion = formData.get('informacion');
          break;

        case 'telefono':
          updateData.telefono = formData.get('telefono') || null;
          break;

        case 'orden_personal':
          const ordenPersonal = formData.get('orden_personal');
          updateData.orden_personal = ordenPersonal ? parseInt(ordenPersonal) : 0;
          break;

        case 'nombre':
          updateData.nombre = formData.get('nombre');
          if (!updateData.nombre) {
            showStatus('El nombre es obligatorio', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'logo':
          const nuevoLogo = document.getElementById('edit-logo')?.files?.[0];
          if (nuevoLogo) {
            const logoFormData = new FormData();
            logoFormData.append('file', nuevoLogo);
            logoFormData.append('title', `Logo - ${updateData.nombre || 'Universidad'}`);
            
            const logoResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
              method: 'POST',
              credentials: 'include',
              headers: { 'Cookie': document.cookie },
              body: logoFormData
            });
            
            if (!logoResponse.ok) {
              throw new Error('Error al subir el logo');
            }
            
            const logoData = await logoResponse.json();
            updateData.logo = logoData.data?.id;
          }
          break;

        case 'titulo_boton':
          updateData.titulo_boton = formData.get('titulo_boton');
          if (!updateData.titulo_boton) {
            showStatus('El título es obligatorio', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'icono_boton':
          const nuevoIcono = document.getElementById('edit-icono-boton')?.files?.[0];
          if (nuevoIcono) {
            const iconoFormData = new FormData();
            iconoFormData.append('file', nuevoIcono);
            iconoFormData.append('title', `Ícono - ${updateData.titulo_boton || 'Botón'}`);
            
            const iconoResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
              method: 'POST',
              credentials: 'include',
              headers: { 'Cookie': document.cookie },
              body: iconoFormData
            });
            
            if (!iconoResponse.ok) {
              throw new Error('Error al subir el nuevo ícono');
            }
            
            const iconoData = await iconoResponse.json();
            updateData.icono_boton = iconoData.data?.id;
          }
          break;

        case 'enlace_boton':
          updateData.enlace_boton = formData.get('enlace_boton') || null;
          break;
        
        case 'video':
          const nuevoVideo = document.getElementById('edit-video')?.files?.[0];
          if (nuevoVideo) {
            const videoFormData = new FormData();
            videoFormData.append('file', nuevoVideo);
            videoFormData.append('title', `Video - ${updateData.titulo || 'Video'}`);
            
            const videoResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
              method: 'POST',
              credentials: 'include',
              headers: { 'Cookie': document.cookie },
              body: videoFormData
            });
            
            if (!videoResponse.ok) {
              throw new Error('Error al subir el nuevo video');
            }
            
            const videoData = await videoResponse.json();
            updateData.video = videoData.data?.id;
          }
          break;
          
        case 'subcategoria':
          const subcategoria = formData.get('subcategoria');
          if (!subcategoria) {
            showStatus('La subcategoría es obligatoria', 'error');
            setLoading(false);
            return;
          }
          updateData.subcategoria = subcategoria;
          break;

        case 'tipo_contenido':
          updateData.tipo_contenido = formData.get('tipo_contenido');
          break;

        case 'titulo_documento':
          updateData.titulo_documento = formData.get('titulo_documento');
          if (!updateData.titulo_documento) {
            showStatus('El título es obligatorio', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'titulo_archivo':
          updateData.titulo_archivo = formData.get('titulo_archivo');
          if (!updateData.titulo_archivo) {
            showStatus('El título es obligatorio', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'nombre_del_documento':
          updateData.nombre_del_documento = formData.get('nombre_del_documento');
          if (!updateData.nombre_del_documento) {
            showStatus('El nombre es obligatorio', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'sitio':
          updateData.sitio = formData.get('sitio');
          if (!updateData.sitio) {
            showStatus('El nombre del sitio es obligatorio', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'categoria':
          updateData.categoria = formData.get('categoria');
          if (!updateData.categoria) {
            showStatus('La categoría es obligatoria', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'categoria_diremedica':
          updateData.categoria_diremedica = formData.get('categoria_diremedica');
          if (!updateData.categoria_diremedica) {
            showStatus('La categoría es obligatoria', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'descripcion':
          const descValue = formData.get('descripcion');
          if (!descripcionOptional && !descValue) {
            showStatus('La descripción es obligatoria', 'error');
            setLoading(false);
            return;
          }
          updateData.descripcion = descValue || '';
          break;

        case 'slug':
          updateData.slug = formData.get('slug');
          if (!updateData.slug) {
            showStatus('El slug es obligatorio', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'contenido':
          updateData.contenido = formData.get('contenido');
          if (!updateData.contenido) {
            showStatus('El contenido es obligatorio', 'error');
            setLoading(false);
            return;
          }
          break;

        case 'resumen':
          updateData.resumen = formData.get('resumen') || '';
          break;

        case 'url':
          updateData.url = formData.get('url') || null;
          break;

        case 'orden':
          const ordenValue = formData.get('orden');
          updateData.orden = ordenValue ? parseInt(ordenValue) : 0;
          break;

        case 'fecha_subida':
          const fecha = formData.get('fecha_subida');
          if (!fecha) {
            showStatus('La fecha es obligatoria', 'error');
            setLoading(false);
            return;
          }
          updateData.fecha_subida = new Date(fecha).toISOString();
          break;
        
        case 'titulo':
          const titulo = formData.get('titulo');
          if (!titulo) {
            showStatus('El título es obligatorio', 'error');
            setLoading(false);
            return;
          }
          updateData.titulo = titulo;
          break;

        case 'imagen_portada':
          const nuevaPortada = document.getElementById('edit-imagen-portada')?.files?.[0];
          if (nuevaPortada) {
            const portadaFormData = new FormData();
            portadaFormData.append('file', nuevaPortada);
            portadaFormData.append('title', `Portada - ${updateData.titulo || 'Galería'}`);
            
            const portadaResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
              method: 'POST',
              credentials: 'include',
              headers: { 'Cookie': document.cookie },
              body: portadaFormData
            });
            
            if (!portadaResponse.ok) {
              throw new Error('Error al subir la nueva portada');
            }
            
            const portadaData = await portadaResponse.json();
            updateData.imagen_portada = portadaData.data?.id;
          }
          break;

        case 'imagen':
          const nuevaImagen = document.getElementById('edit-imagen')?.files?.[0];
          if (nuevaImagen) {
            const imagenFormData = new FormData();
            imagenFormData.append('file', nuevaImagen);
            imagenFormData.append('title', `Imagen - ${updateData.titulo || 'Documento'}`);
            
            const imagenResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
              method: 'POST',
              credentials: 'include',
              headers: { 'Cookie': document.cookie },
              body: imagenFormData
            });
            
            if (!imagenResponse.ok) {
              throw new Error('Error al subir la nueva imagen');
            }
            
            const imagenData = await imagenResponse.json();
            updateData.imagen = imagenData.data?.id;
          }
          break;

        case 'foto':
          const nuevaFoto = document.getElementById('edit-foto')?.files?.[0];
          if (nuevaFoto) {
            const imagenFormData = new FormData();
            imagenFormData.append('file', nuevaFoto);
            imagenFormData.append('title', `foto - ${updateData.titulo || 'Documento'}`);
            
            const imagenResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
              method: 'POST',
              credentials: 'include',
              headers: { 'Cookie': document.cookie },
              body: imagenFormData
            });
            
            if (!imagenResponse.ok) {
              throw new Error('Error al subir la nueva imagen');
            }
            
            const imagenData = await imagenResponse.json();
            updateData.foto = imagenData.data?.id;
          }
          break;

        case 'archivo_pdf':
          const nuevoPdf = document.getElementById('edit-archivo-pdf')?.files?.[0];
          if (nuevoPdf) {
            const pdfFormData = new FormData();
            pdfFormData.append('file', nuevoPdf);
            pdfFormData.append('title', `PDF - ${updateData.titulo || 'Documento'}`);
            
            const pdfResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
              method: 'POST',
              credentials: 'include',
              headers: { 'Cookie': document.cookie },
              body: pdfFormData
            });
            
            if (!pdfResponse.ok) {
              throw new Error('Error al subir el nuevo PDF');
            }
            
            const pdfData = await pdfResponse.json();
            updateData.archivo_pdf = pdfData.data?.id;
          }
          break;

        case 'medios':
          // Los medios se editan desde el modal de galería, no desde aquí
          break;
      
      }
    }

    if (nuevoArchivo && nuevoArchivo.size > 50 * 1024 * 1024) {
      showStatus('El archivo no debe superar los 50MB', 'error');
      return;
    }

    setLoading(true);
    showStatus('Guardando cambios...', 'success');

    try {
      let archivoId = null;

      if (nuevoArchivo) {
        const fileFormData = new FormData();
        fileFormData.append('file', nuevoArchivo);
        
        const tituloArchivo = updateData.titulo_documento || updateData.titulo_archivo || updateData.nombre_del_documento || updateData.sitio || 'Documento';
        fileFormData.append('title', tituloArchivo);
        
        if (updateData.descripcion) {
          fileFormData.append('description', updateData.descripcion);
        }

        const fileResponse = await fetch(`${window.DIRECTUS_URL}/files`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Cookie': document.cookie },
          body: fileFormData
        });

        if (!fileResponse.ok) {
          throw new Error('Error al subir el nuevo archivo');
        }

        const fileData = await fileResponse.json();
        archivoId = fileData.data?.id;
        updateData.archivo = archivoId;
      }

      const updateResponse = await fetch(`${window.DIRECTUS_URL}/items/${collection}/${itemId}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 
          'Content-Type': 'application/json',
          'Cookie': document.cookie 
        },
        body: JSON.stringify(updateData)
      });

      if (!updateResponse.ok) {
        const errorData = await updateResponse.json().catch(() => ({}));
        console.error('Error al actualizar:', errorData);
        throw new Error('Error al actualizar el documento');
      }

      showStatus('Documento actualizado correctamente', 'success');
      
      setTimeout(() => {
        closeEditModal();
        location.reload();
      }, 1000);

    } catch (error) {
      console.error('Error detallado:', error);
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
      closeEditModal();
      document.removeEventListener('keydown', handleEscape);
    }
  }, { once: true });
}

window.openProcedimientoEditModal = openProcedimientoEditModal;
window.closeEditModal = closeEditModal;