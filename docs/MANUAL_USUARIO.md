---
title: "Manual de usuario, para editores de contenido"
author: "José Tomás González Pérez - Alumno en Practica"
date: "Julio 2026"
coverTitle: "Intranet Hospital Clínico FACH\nGral. Dr. Raúl Yazigi J.\n\nManual de Usuario"
footer: "© 2026 Hospital Clínico FACH - Documento Confidencial"
toc: true
tocTitle: "Tabla de Contenidos"
headerLeft: "Intranet FACH"
headerRight: "v1.0"
paperSize: "letter"
margin: "1in"
---

# Manual de Usuario - Intranet Hospital Clínico FACH

**Version:** 1.0
**Fecha:** Julio 2026
**Autor:** José Tomás González Pérez, Alumno en practica
**Departamento:** STI

## Tabla de Contenidos:

1. [Introducción](#1-introduccion)
2. [Acceso al Sistema](#2-acceso-al-sistema)
3. [Roles y Permisos](#3-roles-y-permisos)
4. [Navegación General](#4-navegación-general)
5. [Gestión de Contenido (Para Editores)](#5-gestión-de-contenido-para-editores)
6. [Guias por Seccion](#6-guías-por-sección)
7. [Directus](#7-directus)
8. [Buenas Prácticas](#8-buenas-practicas)
9. [Problemas Comunes](#9-problemas-comunes)
10. [Preguntas](#10-preguntas)

## 1. Introduccion

### ¿Qué es la Intranet?
La intranet del Hospital Clínico FACH es una plataforma web interna que permite:

  - Consultar noticias y boletines institucionales
  - Acceder a documentos y procedimientos por departamento
  - Ver el directorio telefonico
  - Consultar el menú semanal del casino
  - Descargar formularios y normativas
  - Ver galerias de fotos con mis mejores amigos

### ¿Quién puede usarla?
Todos los funcionarios del Hospital pueden acceder a la Intranet. Dependiendo de su rol podrán:

  - Solo ver contenido (Public rol, no necesita login)
  - Editar y subir contenido (Editores designados por departamento)

## 2. Acceso al Sistema
### 2.1 ¿Como ingresar?

1. Abra su navegador web preferido
2. Ingrese a la direccion: http://intranet2.hospital.fach.cl
3. La página principal se cargará automáticamente

### 2.2 ¿Necesito iniciar sesión?
No es obligatorio para ver la mayoria del contenido. Sin embargo, si necesita:

  - Subir documentos
  - Editar contenido existente
  - Eliminar contenido

Entonces si, necesita iniciar sesión con una cuenta que le permita realizar lo que necesita

### 2.3 ¿Como iniciar sesión?

1. Haga clic en el icono de usuario arriba a la derecha
2. Luego en "Iniciar Sesión"
3. Ingrese correo y contraseña
4. Será redirijido a la pagina principal

> **Consejo:** Una vez iniciada sesión, su nombre aparecerá en la esquina superior derecha.

### 2.4 ¿Como cerrar sesión?

1. Haga clicl en el icono de arriba a la derecha
2. Seleccione "Cerra Sesión"

> **Importante:** Su sesión expira luego de 7 hrs

### 2.5 ¿Ovido su contraseña?

Contacte al Departamento de Sistemas CTI:

## 3. Roles y Permisos
### 3.1 ¿Que es un rol?
Un rol determina qué acciones puede realizar dentro de la Intranet.

### 3.2 Tipos de roles

| Rol | ¿Que puede realizar? | ¿Quien lo tiene? |
|-----|----------------------|------------------|
| Público | Ver contenido, descargar archivos | Todos |
| Editor | Todo lo anterior + Subir, editar y eliminar contenido | Funcionarios designados |
| Administrador | Todo lo anterior + Gestión de usuarios y configuraciones | CTI |

### 3.3 ¿Como saber qué rol tengo?

- si **No** ve botones de "Subir", "Modificar" o "Eliminar" -> Es **Público**
- Si **Si** ve esos botones -> Es **Editor**

## 4. Navegación General
### 4.1 Cómo Navegar

1. Menú Principal: Use el menú superior para acceder a las secciones principales

2. Para volver al Menú Principal puede presionar "INICIO" o "INTRANET HOSPITAL CLINICO"

3. Algunas paginas contienen Tabs, puede utilizar estos Tabs para navegar entre las distintas secciones de la pagina

### 4.2 Cómo descargar archivos

### Archivo sin preview modal

1. Haga clic en el título del archivo (en azul)
2. El archivo se abrira en una nueva pestaña
3. Use el botón de descarga del navegador

### Archivo con preview modal

1. Haga clic sobre el archivo
2. Se desplegara una ventana de previsualizacion
3. presione "Abrir documento en nueva pestaña"
4. Use el botón de descarga del navegador

## 5. Gestión de contenido (Para Editores)
> **Esta seccion es solo para usuarios con rol editor** , de lo contrario no podra realizar las siguientes acciones
> - Subir documentos
> - Editar documentos
> - Eliminar documentos
> - Crear categorias (solo en ciertas paginas) 

### 5.1 Identificar Botones de Acción
Cuando estas logeado como editor, verá estos botones:

| Botón | Función | Color |
|-------|---------|-------|
| + Subir/ + Agregar | Crear nuevo contenido | Azul o Verde |
| Modificar/Editar | Cambiar contenido axistente | Azul claro |
| Eliminar/ - | Borrar contenido | Rojo |

### 5.2 Subir un Archivo

### Paso 1: Ubicar sección
Navega hasta la sección donde desea subir el archivo.
### Paso 2: Hacer clic en el boton de subir/agregar
Busque el botón para subir el archivo o agregar documento
### Paso 3: Completar formulario
Se abrira una ventana modal con campos como:

- Titulo
- Descripcion
- Archivo
- Orden

> **Nota:** Estos campos varian segun lo que se requiere para subir contenido
### Paso 4: Selecciona archivo de ser requerido
- Haga clic en el campo "Archivo, Documento, ..."
- Seleccione el archivo desde su computadora
- Formatos aceptados: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG, MP4
### Paso 5: Confirmar
- Haga clic en "Publicar, Guardar o Confirmar"
- Espere a que aparezca el mensaje de confirmación
- La pagina se recargara automaticamente

> **Nota:** 10 MB para archivos y 50 MB para videos

### 5.3 Editar Contenido Existente

### Paso 1: Ubicar el contenido
Navegue hasta el contenido que desea modificar

### Paso 2: Hacer clic en "modificar"
Busque el boton "Modificar" o "Editar" junto al contenido.

### Paso 3: Realizar cambios
- Se abrira un formulario con los datos del documento
- Modifique estos datos segun lo necesite
- Para cambiar un archivo, haga clic en el campo archivo y seleccione uno nuevo
- Si no quiere cambiar el archivo deje el campo archivo vacio
- Para cambiar el orden, modifique el número en el campo "orden"

### Paso 4: Guardar
- Haga clic en "Guardar"
- Los cambios se aplicaran inmediatamente recargando la pagina de forma automatica

> **Importante:** Si reemplaza un archivo, el archivo anterior se eliminará permanentemente.

### 5.4 Eliminar Contenido
### Paso 1: Ubicar el contenido
Navegue hasta el contenido que desea eliminar.

### Paso 2: Hacer clic en "Eliminar"
Busque el boton "Eliminar" (en rojo), junto al contenido.

### Paso 3: Confirmar eliminación
- Aparecera un mensaje de confirmación: "¿Esta seguro de elimiar este contenido?"
- Haga clic en "Si, eliminar" para confirmar
- O haga clic en "cancelar" para abortar

> **Importante:** La eliminación es permanente y no se puede deshacer.

### Paso 4: Verificar
El contenido desaparecera de la lista inmediatamente.

### 5.5 Crear una Nueva Categoria
Algunas secciones permiten organizar documentos en categorias.

### Paso 1: Hacer clic en "nueva categoria"
Busque el boton + o nueva categoria en la parte superior

### Paso 2: Completar el formulario
- Nombre: Es el titulo que va a tener la categoria
- Orden: Determina el orden de las categorias en caso de haber mas de una

### Paso 3: Guardar
Haga clic en "Crear, Confirmar o Guardar"

### Paso 4: Agregar documentos a la categoria
Una vez creada una categoria, vera 2 botones en el sector del titulo de la categoria "+" o "-"

- Boton "+": Simboliza agregar documentos a la categoria
- Boton "-": Simboliza **Eliminar** la categoria entera, lo que **elimina permanentemente** los archivos dentro de esa categoria

## 6. Guías por Sección
### 6.1 Noticias y Boletines
### Subir una Noticia
1. vaya a Noticias o /noticias/noticias
2. Haga clic en el boton "Crear Noticia", sera redirijido a Directus
3. Complete el formulario:
  - Titulo Noticia  (El titulo que se mostrara, dentro y fuera de la noticia)
  - Breve Resumen Noticia (Debe ser algo llamativo de la noticia, se mostrara antes de ingresar a la noticia)
  - Imagen Noticia (Es la portada de la noticia)
  - Contenido Noticia (Es el contenido de la noticia)
  - Fecha de Publicacion (Fecha visible debajo del titulo de la noticia)

4. Haga clic en el ticket morado en la parte superior derecha para guardar la noticia

### Subir una Noticia con galeria de imagenes
**Page utilizada para el ejemplo "REDICON"**
1. Una vez ubicado en una page compatible inicie sesion de no haber iniciado antes
2. Haga clic en el boton "Nueva Noticia", lo que desplegara un formulario
3. Complete el formulario:
  - Titulo de la noticia: Titulo llamativo para la noticia.
  - Slug: Es el enlace de la noticia, se autogenera con el titulo.
  - Imagen de Portada: Imagen visible antes de acceder a la noticia, no dentro.
  - Texto de la Noticia: Es el contenido de la noticia, tiene instrucciones en el campo.
  - Galeria de Imagenes: Es opcional, no obligatorio, presione "examinar" y seleccione arrastrando o manteniendo ctrl todas las imagenes que quiere subir, se adjuntaran al final de la noticia en una estructura predefinida
4. Haga clic en publicar
5. La page se recarga de forma automatica, reflejando los cambios

**Acceder a la Noticia:**
1. Con la noticia ya creada, se visualiza la imagen portada, el titulo de noticia, la fecha de publicacion, algo del contenido de la noticia y si mantiene su sesion de **editor** iniciada podra visualizar los botones de editar y eliminar
2. Haga clic dentro de la card de la noticia
3. Visualizara el titulo, el contenido y al final, las imagenes adjuntas
4. Si posiciona el cursor sobre una de las imagenes vera el boton "Ver imagenes"
5. Haga clic en el boton o directamente en la imagen, lo que desplegara un modal oscuro, para centrar el foco en la imagen
6. Presione las flechas laterales, izquierda o derecha para moverse entre las imagenes
7. El modal se cierra presionando fuera de el o apretando ESC

### Subir un Boletin
1. Vaya a una page con subida de Boletines (división organismos de salud, informativos institucionales, etc)
2. Busque el boton para subir boletin, de color azul 
3. Complete: (ejemplo con division organismos de salud)
  - Titulo del Boletin
  - Imagen Portada
  - Archivo PDF

> **Nota:** En este ejemplo en especifico los archivos pdf son completamente opcionales, ya que si el boletin es una imagen solo basta con insertar **Imagen de portada** y al hacer clic se abrira solamente la imagen.

4. Haga clic en publicar

### 6.2 Documentos por Departamento
Cada departamento tiene su propia seccion con documentos organizados por categorias.

### Subir documentos a "Comite Etico"

1. vaya a "Unidades" -> "Dirección General" -> "Comite Etico - Cientifico"
2. Seleccione el tab correspondiente a "Centro de Documentos"
3. Ya tiene categorias predefinidas, pero si requiere crear una categoria presione "Nueva Categoria"
4. Complete:
  - Nombre (Nombre de la categoria)
  - Orden (posicion de la categoria, considere la cantidad de categorias ya creadas, del 1 en adelante)
5. Dentro de una categoria, encontrara 2 botones en la esquina superior derecha
  - Boton "+" sirve para agregar documentos a la categoria
  - Boton "-" sirve para eliminar la categoria por completo, incluyendo los documentos que hay en su interior
6. Si presiona el "+" complete el formulario:
  - Titulo (Nombre del documento)
  - Archivo (Documento que se abrira/descargara al hacer clic)
  - Orden (Posicion del archivo, considere la cantidad de archivos dentro de la categoria, del 1 en adelante)
7. Haga clic en "Publicar"
8. Vera 2 botones nuevos el final del card del documento recien agregado
  - Editar, sirve para editar "Titulo", "Archivo" y "Orden" del documento, si no agregar ningun nuevo archivo/documento se mantiene el actual
  - Eliminar, despues de preguntarle si realmente quiere eliminar el documento, sera eliminado permanentemente, de lo contrario presione "cancelar" y no se eliminara

### 6.3 Galerias de Imágenes

Algunas secciones permiten crear galerias con multiples imagenes.

### Crear una Galeria

1. Vaya a una page con este sistema de galeria integrado (subdirección de enfermeria, etc)
2. Unidades -> Direccion Medica -> Subdirección de enfermeria
3. Utilizando los tabs ubiquese en "Galeria Subdireccion Enfermeria"
4. Haga clic en el boton "+" el cual sirve para crear una galeria
5. Desplegado el formulario complete:
  - Titulo del Articulo (Titulo de la galeria)
  - Imagen de Portada (Imagen principal que representara a la galeria)
  - Imagenes y Videos (Seleccione mas de una imagen o video, si selecciona uno por uno solo se adjuntara el ultimo medio ingresado)
  - Orden de Visualizacion (orden de visualizacion de las galerias, del 1 en adelante)
6. Haga clic en "Publicar Articulo"

### Ver Galeria
1. Haga clic en la imagen de portada o en el titulo
2. Se abrira un visor de galeria en formato oscuro para mejor foco en las imagenes
3. Use las flechas para desplazarse entre las imagenes o videos

### 6.4 Videos

1. Vaya a una page compatible con subida de videos unicamente (videos con contenido clinico, etc)
2. En la pagina principal ubique el boton secundario "Videos con contenido clinico"
3. Haga clic en el boton "+", para desplegar el formulario:
4. Complete:
  - Titulo (Titulo del video)
  - Imagen (Imagen que servira de portada)
  - Subir Video (si se trata de un mp4 subir aqui)
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
  - Titulo (Titulo del video)
  - Imagen (Imagen que servira de portada)
  - URL de YouTube (Url de video de yt, no requiere subir video como mp4)
  - Duracion (segundos) (es totalmente opcional, para dar a entender cuanto dura el video)

5. Haga clic en "Publicar Video"

> **Nota:** Los videos deben de estar en formato MP4, para evitar problemas de compatibilidad con los navegadores

### 6.5 Telefonos

### Busqueda de anexos

1. Vaya a Telefonos -> Buscar anexo
2. Use la barra de busqueda para encontrar por nombre, departamento, cargo o anexo

### Agregar anexo o editar anexo
### Agregar anexo
1. Vaya al sector donde quiera agregar el anexo, seleccione uno de los siguiente:
  - División Organismos de Salud
  - Dirección Médica
  - Dirección Administrativa
  - Dirección Apoyo
  - Dirección de Abastecimiento
  - Cofach
  - Cemae
  - Telefonos red de Consultorios
  - Otros Teléfonos
  - Teléfonos Imalab
2. Una vez en uno de estos sectores, seleccione un departamento dentro del sector
3. Presione el boton "+" en la esquina superior derecha
4. Complete el formulario:
  - Cargo (Cargo que desempeña. Ej: Secretaria)
  - Responsable (La persona que desempeña el cargo)
  - Anexo (N° de anexo)
  - Orden (N° de orden dentro del departamento)
5. Presione "Agregar Contacto" para finalizar

### Editar anexo
1. Ubique el anexo a editar
2. Presione el boton "Modificar"
3. Edite lo necesario en el formulario
4. Haga clic en "Guardar Cambios"
5. La page se recargara de manera instantanea reflejando los cambios

### Eliminar anexo
1. Ubique el anexo a eliminar
2. Presione el boton "Eliminar"
3. Confirme el mensaje de eliminacion
4. La page se recargara de manera instantanea reflejando los cambios

### 6.6 Menú del Casino
El menú semanal del casino se actualiza cada semana de manera manual, por ende el usuario con rol "Casino" tiene los permisos de edicion unicamente del casino

### Actualizar menu

1. Vaya a la page del menú semanal
2. Inicie sesión con el usuario de rol "casino"
3. Presione el boton "Actualizar Menú" en la esquina superior derecha
4. Una vez desplegado el modal, seleccione el tipo de comida
  - Desayuno (Permite editar de Lunes a Domingo, seleccionar Fecha y plato simple, Ej: Té + Pan con Jamon)
  - Almuerzo (Permite editar de Lunes a Domingo, seleccionar fecha, ingresar salad bar, ingresar plato de fondo y postre)
  - Cena (Permite editar de Lunes a Domingo, seleccionar fecha, ingresar salad bar, ingresar plato de fondo y postre)
  - once (Permite editar de Lunes a Domingo, seleccionar Fecha y plato simple, Ej: Lacteo + Masa Dulce)
5. Presionar el boton de "Guardar Cambios"
6. La page se recargara automaticamente, reflejando los cambios

### 6.7 Sistemas Informaticos Hospital
### Solo editable con rol "editor"
1. Los botones de sistemas ya estan creados, solo hace falta cambiar las imagenes
2. Presione boton "editar" desplegando el modal complete:
  - Titulo (en caso de querer cambiarlos)
  - Nueva imagen (en caso de quere cambiar la imagen)
  - URL (para redireccion al sistema que necesita)
  - Orden (orden de visualizacion entre los demas botones, empieza de 1 en adelante)
3. Presione "Guardar Cambios"
4. La page se recargara automaticamente, reflejando los cambios

### Creacion de boton para sistema nuevo
1. Ubique a que categoria pertenece:
  - Sistemas Medicos
  - Sistemas Administrativos
2. Presione boton "+" para desplegar el modal de creacion
3. Complete: 
  - Titulo (titulo del boton)
  - URL (direccion a la que envia el boton)
  - Imagen
  - Orden
4. Guarde
5. La page se recargara automaticamente, reflejando los cambios

## 7. Directus
### 7.1 Acceso a Directus
A Directus solo tendran acceso los roles o usuarios con **"App Access"** y **"Admin Access"**

| **App Access** | **Admin Access** |
|----------------|------------------|
|Tendra permiso para acceder a Directus, sin embargo en su interior solo visualizara lo que su rol le permita, si su rol le permite crear, eliminar o actualizar una coleccion, podra realizar esas actividades desde directus en esa coleccion, si solo tiene permiso read, solo visualizara | Tiene acceso a realizar todas las acciones que Directus tiene implementado, creacion/modificación de roles, usuarios, colecciones, folders, etc. |

### 7.1 Creación de Usuarios

En el menu lateral de Directus, hay un boton con un icono de 2 usuarios, Haga clic en ese icono

1. En el menu lateral visualizara los estados de usuarios:
  - Active Users
  - Suspended Users
  - Invited Users
  - All Users
Seguido de los roles:
  - Administrador
  - CTI admin
  - casino 
  - editor

2. Posicionado en **Active Users** presione el boton **"+"** en la esquina superior derecha
3. Complete el Formulario:
  - First Name
  - Last Name
  - Email
  - Password

4. Baje hasta **"Admin Options"** 
  - Si se trata de un Editor asignele **Role** **"Editor"** y en **"Policies"** **Editor** y **Public**
  - Si se trata de un Editor del Menu Semanal, asignele **Role** **"Casino"** y en **"Policies"** agregue **Casino** y **Public**

> **Nota** Para agregar un rol tiene que presionar **v** en el campo, se encuentra al lado de un **+**, el + es para crear
> Para agregar una Policies presione **Add Existing**, ya que **Create New** es para una nueva politica

### 7.1 Eliminación de Usuarios
En el menu lateral de Directus, hay un boton con un icono de 2 usuarios, Haga clic en ese icono

1. En el menu lateral visualizara los estados de usuarios:
  - Active Users
  - Suspended Users
  - Invited Users
  - All Users
Seguido de los roles:
  - Administrador
  - CTI admin
  - casino 
  - editor
2. En **Actve Users** tiene un "checkbox" a la izquierda de cada usuario
3. Marque la checkbox y en la esquina superior derecha visualizara un icono de un basurero
4. Presione ese icono y eliminara el usuario

### 7.2 Suspender Usuario (Quedara en estado inactivo, por lo que no podra iniciar sesion)
En el menu lateral de Directus, hay un boton con un icono de 2 usuarios, Haga clic en ese icono

1. En el menu lateral visualizara los estados de usuarios:
  - Active Users
  - Suspended Users
  - Invited Users
  - All Users
Seguido de los roles:
  - Administrador
  - CTI admin
  - casino 
  - editor
2. En **Active Users** seleccione el usuario que quiere suspender
3. Baje hasta Admin Options y en el campo status cambie "active" por "suspended"

### 7.3 Cambiar correo o contraseña de Usuario (solo posible con rol administrador)
En el menu lateral de Directus, hay un boton con un icono de 2 usuarios, Haga clic en ese icono

1. En el menu lateral visualizara los estados de usuarios:
  - Active Users
  - Suspended Users
  - Invited Users
  - All Users
Seguido de los roles:
  - Administrador
  - CTI admin
  - casino 
  - editor
2. En **Active Users** seleccione el usuario al que le modificara las credenciales
3. Modifique **Email** y **Password**
4. Presione el ticket morado en la esquina superior derecha para guardar
5. Notifique al Usuario que modifico su email y password para que pueda iniciar sesion

### 7.3 Settings Directus
En el menu lateral de Directus, hay un boton con un icono de ajustes, Haga clic en ese icono

1. En el menu lateral visualizara lo siguiente
  - Data Model: Gestion y configuracion de colecciones
  - Flows 
  - User Roles: Gestion y configuracion de Roles de Usuarios
  - Acccess Policies: Politicas de Acceso de Usuarios (Permisos de Read, Create, Edit, Delete distribuidos por coleccion) 
  - Settings: Ajustes generales
  - Appearance: Apariencia de la interfaz de Directus
  - Bookmarks: Listas guardadas
  - Translations: Translate de configuraciones o colecciones
  - AI: Inteligencia artificial (no integrada)
  - Marketplace: No integrado
  - Extensions: No integrado
  - Report Bug: Reportar bugs de uso al equipo de Directus
  - Request Feature: Solicitar novedades para Directus
2. Para gestionar o crear Roles seleccione **User Roles**
3. Para la creacion de un rol seleccione el icono de **+**

## 8. Buenas Practicas
### 8.1 Nombres de Archivos Descriptivos
**Correcto:**

- Protocolo_Seguridad_2026.pdf
- Boletin_Informativo_Julio.pdf

**Incorrecto**

- doc1.pdf
- imagen.jpg
- archivo_final_final_v2.pdf

### 8.2 Titulos Claros y Concisos

**Correcto:**

 - "Protocolo de Seguridad para Personal de Enfermeria"
 - "Boletin Informativo Julio 2026"

**Incorrecto:**

 - "Protocolo"
 - "Boletin"
 - "Documento importante, leer urgente"

### 8.3 Descripciones Utiles

Siempre que sea posible, agregue una descripción que explique:

- ¿Que contiene el documento?
- ¿Para quien es relevante?
- ¿Cuando debe consultarse?

### 8.4 Organizacion por CAtegorias

- Cree categorias logicas y faciles de entender
- No cree mas de 15 categorias por seccion, esto buscando no cargar tanto la page
- Utilice nombres descriptivos para las categorias

### 8.5 Uso del Campo "Orden"
El campo orden determina la posicion del contenido en la lista:

- Numero mas bajo = Aparece primero
- Numero mas alto = Aparece despues

Ejemplo:

- Doc con orden 1 -> Primero en la lista
- Doc con orden 2 -> Segundo en la lista
- Doc con orden 3 -> Tercero en la lista

### 8.6 Actualización Periodica

- Elimine docs obsoletos
- Actualice info descatualizada
- Suba nuevos docs segun sea necesario

### 8.7 Eliminacion Responsable:

Antes de eliminar un contenido o categoria

- Verificar que el documento no sea necesario
- Confirmar que no hay enlaces que apunten a el, para no generar un error
- Realizar una copia en caso de, ya que al eliminarlo es de forma permanente y no se puede recuperar

## 9. Problemas comunes:
### 9.1 Problemas para iniciar sesión

Posibles causas

- Contraseña incorrecta
- Cuenta desactivada
- Problemas de conexion interna

Soluciones:

- Verifique que su correo y contraseña esten bien escritos
- Intente cerrar y volver a abrir el navegador
- Use la combinacion de teclas ctrl + shift + r
- Contacte con STI si no se soluciona

### 9.2 No se ven los botones de edición

Posibles causas:

- No tiene rol de editor
- Su sesión expiro

Soluciones:
- Verifique que su sesion este iniciada, si no lo esta, inicie sesión nuevamente
- Si esta seguro/a de que su rol debe ser editor contactese con STI para verificar su rol

> **Nota:** Los botones de edicion generalizados (mayoria de pages) solo los ve **"Editor"**, en la page de casino, solo el rol **Casino** ve los botones de edicion/actualizacion, en la page de los telefonos hay ciertos roles que ven botones de edicion y eliminacion en los anexos pertenecientes a sus sectores/areas

### 9.3 El archivo es muy grande

Causa: El archivo supera el tamaño maximo permitido

Soluciones:

- Convierta imagenes a formato JPG con menor tamaño
- Contacte a STI si el archivo es muy grande (para subida directa a Directus)

### 9.4 Formato no soportado

Causa: El tipo de archivo no esta permitido

Soluciones:

1. Convierta el archivo en un formato aceptado

- Documentos: PDF, DOC, DOCX, XLS, PPT
- Imagenes: JPG, PNG, WEB
- Videos: MP4

### 9.5 Error al subir archivo

Posibles causas:

- Problema de conexion
- Sesion expirada (justo en el momento)
- Error de servidor

Soluciones:

- inicie sesion nuevamente
- intente subir el archivo nuevamente

### 9.6 Imagenes o sectores no cargan

posible causa:

- Sesion expirada

solucion:

- iniciar sesion

### 9.9 Sesion expirada

Causa: Han pasado mas de 30 dias desde el ultimo inicio de sesion

Solucion: Inicie sesion nuevamente

## 10. Preguntas

### Acceso

¿Cuanto dura mi sesion?

- Su sesion dura 30 dias o hasta que cierre sesion

¿Que navegador utilizar?

- Se recomienda Google Chrome, Firefox o Microsoft Edge
- Se probo con otros navegadores como:
 - Brave (falta de plugin, no perjudica su uso)
 - Opera (falta de plugins, no perjudica el uso pero algunos archivos con preview modal tardan mas en cargar)

### Contenido

¿Que tipo de archivo se puede subir?

- Docs: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX
- Imagenes: JPG, PNG, WEBP
- Videos: MP4

¿Cual es el tamaño maximo de archivos? (desde modals)

- Documentos: 10MB
- Imagenes: 10MB
- Videos: 50MB
- Archivos comprimidos: 20MB

¿Puedo subir videos que sean links?

- Si, algunas secciones permiten ingresar link, esto fue probado con
 - Youtube: Funciona bien

¿Organización de documentos?

- Use categorias siempre y cuando sea posible, para mantener un orden
- Use el campo orden para definir la posicion del archivo/documento/categoria

### Permisos

¿Porque no veo botones de edicion?

- Porque su rol no se lo permite
- Porque expiro su sesion

¿Puedo dar permisos a otro usuario?

- no, solo el administrador puede crear roles, usuarios y gestionar permisos

¿Que pasa si elimino algo por error?

- La eliminación es permantente por lo que se agrega una confirmación si desea eliminar un documento, tratando se evitar este tipo de errores, si elimino sin querer algo, contactece con STI para consultar si hay backup

