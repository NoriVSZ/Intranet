---
title: "Instalacion Guiada en un Entorno Fisico - Intranet Hospital Clínico FACH"
author: "José Tomás González Pérez - Alumno en Practica"
date: "Julio 2026"
coverTitle: "Intranet Hospital Clínico FACH\nGral. Dr. Raúl Yazigi J.\n\nDocumentación Técnica"
footer: "© 2026 Hospital Clínico FACH - Documento Confidencial"
toc: true
tocTitle: "Tabla de Contenidos"
headerLeft: "Intranet FACH"
headerRight: "v1.0"
paperSize: "letter"
margin: "1in"
---

# Documentación Unificada - Intranet Hospital Clínico FACH

**Version:** 1.0
**Fecha:** Julio 2026
**Autor:** José Tomás González Pérez
**Departamento:** STI

> **Nota:** Esta documentación fue elaborada utilizando los archivos de documentacion:
> - Checklist_actualizar_datos_y_configurar_FQDN
> - DOC_TECNICA
> - INSTALACIÓN_GUIADA
> - GUIA_INSTALACIÓN

## Tabla de Contenidos:

1. [Accesos Rápidos](#accesos-rápidos)
2. [Descripción de Proyecto](#1-descripción-del-proyecto)
3. [Arquitectura del Sistema](#2-arquitectura-del-sistema)
4. [Stack Tecnologico](#3-stack-tecnologico)
5. [Estructura del Proyecto](#4-estructura-del-proyecto)
6. [Requisitos](#5-requisitos)
7. [Instalación desde cero (usb)](#6-instalación-desde-cero-usb)
8. [Configuración Variables de Entorno](#7-configuración-de-variables-de-entorno)
9. [Despliegue](#8-despliegue)
10. [Configuración de FQDN y Nginx](#9-configuracion-fqdn--nginx)
11. [Sistema de Autenticación](#10-sistema-de-autenticación)
12. [Base de Datos](#11-base-de-datos)
13. [Directus CMS](#12-directus-cms)
14. [Docker y Contenedores](#13-docker-y-contenedores)
15. [Comandos de Utilidad](#14-comandos-de-utilidad)
16. [Backup y Restauración](#15-backup-y-restauración)
17. [Monitoreo](#16-monitoreo)
18. [Seguridad](#17-seguridad)
19. [Troubleshooting](#18-troubleshooting)

## Accesos Rápidos



## 1. Descripción del Proyecto

Sistema de Intranet web para el Hospital Clínico de la Fuerza Aérea de Chile. La plataforma permite:

- Gestion de contenido institucional (noticias, boletines, documentos)
- Directorio telefónico por departamentos
- Menú semanal del casino
- Publicación de procedimientos y normativas
- Sistema de autenticación centralizado con Directus
- Gestión de documentos por categorias y permisos de usuarios

### Caracteristicas Principales:

- SSR (Server-Side-Rendering): Renderizado en servidor para mejor SEO y performance
- CMS Headless: Directus como backend de gestion de contenido
- Autenticación JWT: Sesiones seguras con cookies HTTPOnly
- Roles y Permisos: Control de acceso basado en roles de usuario

## 2. Arquitectura del Sistema

```text
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Navegador     │────▶│   Astro (SSR)   │────▶│   Directus      │
│   (Cliente)     │     │   (Puerto 3000) │     │   (Puerto 8055) │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                                                         │
                                                         ▼
                                                ┌─────────────────┐
                                                │   PostgreSQL    │
                                                │   (Puerto 5432) │
                                                └─────────────────┘
```

### Flujo de Request

1. Cliente solicita página → Astro SSR
2. Astro consulta datos → Directus API
1. Directus consulta → PostgreSQL
4. Respuesta fluye en reversa → HTML renderizado al cliente

## 3. Stack Tecnologico

### Frontend

- **Astro:** 6.4.2 (Framework web con SSR)
- **TypeScript:** Tipado estático
- **CSS3:** Estilos personalizados (sin frameworks)
- **JavaScript Vanilla:** Interactividad
- **TinyMCE:** Editor WYSIWYG (instalado, no implementado)

### Backend

- **Directus:** 11.x (CMS Headless)
- **Node.js:** 24.15.0 (Runtime)
- **API REST:** Endpoints personalizados en Astro

### Base de Datos

- **PostgreSQL:** 15.x

### Infraestructura

- **Docker:** Contenedorización
- **Docker Compose:** Orquestación de servicios

### Autenticación

- **JWT:** JSON Web Tokens
- **Cookies HTTPOnly:** Sesiones seguras
- **Directus Auth:** Sistema de autenticación nativo


> **Nota:** Este proyecto utiliza Astro 6.4.2 (versión reciente). Para compatibilidad a largo plazo, verificar [changelog oficial de Astro](https://github.com/withastro/astro/releases) antes de actualizar dependencias.

## 4. Estructura del Proyecto

```text
Intranet/
 ├── public/                    # Archivos estáticos
 │   ├── scripts/               # JavaScript del cliente
 │   │   ├── login-modal.js     # Modal de login
 │   │   ├── header-user.js     # Menú de usuario
 │   │   ├── upload-modal.js    # Subida de archivos
 │   │   └── ...
 │   └── favicon.ico
 │
 ├── src/
 │   ├── components/            # Componentes Astro reutilizables
 │   │   ├── Header.astro       # Header con navegación
 │   │   ├── LoginModal.astro   # Modal de autenticación
 │   │   ├── PageHeader.astro   # Encabezado de páginas
 │   │   └── ...
 │   │
 │   ├── layouts/               # Layouts principales
 │   │   └── IntranetLayout.astro
 │   │
 │   ├── lib/                   # Utilidades y configuraciones
 │   │   ├── auth.ts            # Funciones de autenticación
 │   │   ├── directus.ts        # Cliente Directus
 │   │   └── check-role.ts      # Verificación de roles
 │   │
 │   ├── pages/                 # Rutas de la aplicación
 │   │   ├── api/               # Endpoints API
 │   │   │   └── auth/          # Login, logout, refresh
 │   │   ├── div-org-salud/     # División Organismos de Salud
 │   │   ├── telefonos/         # Directorio telefónico
 │   │   ├── publicaciones/     # Boletines y normativas
 │   │   └── index.astro        # Home
 │   │
 │   └── styles/
 │       └── global.css         # Estilos globales
 │
 ├── docker-compose.yml         # Configuración Docker
 ├── Dockerfile                 # Build de Astro
 ├── .env                       # Variables de entorno
 ├── package.json               # Dependencias
 └── tsconfig.json              # Config TypeScript
```

## 5. Requisitos

### Software Requerido

| Software | Versión Mínima | Comando de Verificación |
|----------|---------------|------------------------|
| Docker Engine | 29.4.1 local | `docker --version` |
| Docker Compose | v5.1.1 | `docker compose version` |
| Git | 2.x (opcional) | `git --version` |
| sudo | - | `sudo -V` |

### Hardware Recomendado

| Recurso | Mínimo | Recomendado |
|---------|--------|-------------|
| RAM | 4 GB | 8 GB |
| CPU | 2 cores | 4 cores |
| Disco | 10 GB libres | 20 GB libres |
| SO | Ubuntu 22.12.x+, Debian 12 | Ubuntu 24.04.4 LTS |

## 6. Instalación desde Cero (USB)
> **Nota:** Requiere acceso a internet para la primera instalación
### 6.1 Preparar el entorno

```bash
# Crear punto de montaje
sudo mkdir -p /mnt/usb

# Listar discos para identificar el pendrive
lsblk

# Montar
sudo mount /dev/sdb1 /mnt/usb

# Verificar
ls /mnt/usb
```

### 6.2 Copiar a Carpeta de Trabajo

```bash
# Crear carpeta de trabajo
mkdir ~/intranet-fach

# Verificar
ls -la ~/intranet-fach/

# Entrar a la carpeta
cd ~/intranet-fach

# Copiar el proyecto
cp -rf /mnt/usb/backup_pendrive/Intranet/* ~/intranet-fach/

# Crear carpeta para los backups (volumenes)
mkdir -p backups

# Crear carpeta para las imagenes
mkdir -p imagenes

# Copiar backups
cp -rf /mnt/usb/backup_pendrive/backups/*.tar.gz backups/

# Copiar imagenes
cp -rf /mnt/usb/backup_pendrive/imagenes/*.tar imagenes/

# Verificar
ls -la ~/intranet-fach/backups
ls -la ~/intranet-fach/imagenes
```

### 6.1 Instalar Docker en Ubuntu

```bash
# Actualizar
sudo apt update

# Instalar Docker
curl -fsSL http://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Agregar el usuario actual al grupo docker
sudo usermod -aG docker $USER

# Cerrar sesión y volver a entrar
newgrp docker

# Verificar
docker --version
docker compose version
```

### 6.4 Cargar imagenes de Docker 

```bash
# Asegurarse de estar dentro de
cd ~/intranet-fach

# Cargar cada imagen
docker load -i imagenes/postgres.tar
docker load -i imagenes/directus.tar
docker load -i imagenes/intranet-app.tar
```

### 6.5 Crear y Restaurar Volumenes

```bash
# Crear volúmenes
docker volume create directus-intranet_directus_db
docker volume create directus-intranet_directus_uploads

# Restaurar base de datos
docker run --rm -v directus-intranet_directus_db:/volume -v $(pwd)/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_db.tar.gz"

# Restaurar archivos subidos
docker run --rm -v directus-intranet_directus_uploads:/volume -v $(pwd)/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_uploads.tar.gz"
```

### 6.6 Verificar Archivos Importantes

```bash
# Revisar intranet-fach buscando .env
ls -la ~/intranet-fach

# Ingresar a la carpeta
cd ~/intranet-fach

# Crearlo manualmente
cat > .env << 'EOF'
#Directus Config
DIRECTUS_KEY=absvdbda123123
DIRECTUS_SECRET=cdsaasd12313

#Admin Directus
DIRECTUS_ADMIN_EMAIL=adminmail.secure
DIRECTUS_ADMIN_PASSWORD=adminpass.secure

#Database
POSTGRES_DB=directus
POSTGRES_USER=directus
POSTGRES_PASSWORD=DbIntranet!2026

#Astro Intranet
DIRECTUS_URL=http://intranet-directus:8055
PUBLIC_DIRECTUS_URL=http://Ip_Del_Servidor
PUBLIC_SITE_URL=http://localhost:3001
EOF

# Verificar .env
cat .env
```

### 6.7 Levantar el Proyecto

```bash
# Levantar todo
docker compose up -d

# Verificar contenedores activos
docker compose ps

# Ver logs
docker compose logs -f
```

## 7. Configuración de Variables de Entorno
Plantilla de Variables (.env) 

```bash
# ==========================================
# DIRECTUS CONFIGURATION
# ==========================================
DIRECTUS_KEY=GENERAR_CLAVE_32_CARACTERES_AQUI
DIRECTUS_SECRET=GENERAR_SECRET_32_CARACTERES_AQUI
DIRECTUS_ADMIN_EMAIL=admin@fach.mil.cl
DIRECTUS_ADMIN_PASSWORD=Intranet2026!

# ==========================================
# DATABASE PostgreSQL
# ==========================================
POSTGRES_DB=directus
POSTGRES_USER=directus
POSTGRES_PASSWORD=DbIntranet2026!

# ==========================================
# ASTRO INTRANET
# ==========================================
# CAMBIAR localhost POR IP DEL SERVIDOR
PUBLIC_DIRECTUS_URL=http://IP_DEL_SERVIDOR:8055
PUBLIC_SITE_URL=http://IP_DEL_SERVIDOR:3000
```

### Generar claves seguras (no necesario si ya esta el backup)

```bash
# Generar DIRECTUS_KEY (32 caracteres hex)
openssl rand -hex 16

# Generar DIRECTUS_SECRET (32 caracteres hex)
openssl rand -hex 16
```

### Descripción de Variables

```bash
|        Variable         |           DESCRIPCION           |  REQUERIDO  |
| :-----------------------| :-------------------------------| :-----------|
| DIRECTUS_KEY            | clave de encriptacion (32char)  | si          |
| DIRECTUS_SECRET         | secreto de encriptacion (32char)| si          |
| DIRECTUS_ADMIN_EMAIL    | email de admin directus         | si          |
| DIRECTUS_ADMIN_PASSWORD | password de admin directus      | si          |
| POSTGRES_DB             | nombre db                       | si          |
| POSTGRES_USER           | usuario Postgresql              | si          |
| POSTGRES_PASSWORD       | password postgresql             | si          | 
| PUBLIC_DIRECTUS_URL     | url de directus (cliente)       | si          |
| PUBLIC_SITE_URL         | url de sitio astro              | si          |
```

## 8. Despliegue
### 8.1 Construir y Levantar Contenedores

```bash
cd ~/intranet-fach/

# Construir imágenes y levantar servicios en segundo plano
docker compose up -d --build

# Esperar 30-60 segundos para que los servicios inicien
sleep 45

# Verificar estado de contenedores
docker compose ps
```

### 8.2 Configuración de Firewall

```bash
# Permitir puerto Astro (Frontend)
sudo ufw allow 3000/tcp

# Permitir puerto Directus (CMS Admin)
sudo ufw allow 8055/tcp

# (Opcional) Permitir SSH si no está permitido
sudo ufw allow 22/tcp

# Habilitar firewall
sudo ufw enable

# Verificar reglas activas
sudo ufw status verbose
```

## 9. Configuracion FQDN + Nginx
### 9.1 Verificar IP

```bash
# Verificar IP (anotarla, se utilizará más tarde)
ip a
```

### 9.2 Modificar /etc/hosts de Ubuntu

```bash
# Abre /etc/hosts
sudo nano /etc/hosts

# Debería quedar tal que así
127.0.0.1 localhost
127.0.1.1 intranet-fach
IP dominio  # la IP que se ve al realizar "ip a"
```

### 9.1 Ajustar .env y docker-compose.yml

### Modificar .env:

```bash
nano .env
```

```bash
PUBLIC_DIRECTUS_URL=http://dominio:8055
PUBLIC_SITE_URL=http://dominio:3001
```

### Modificar docker-compose.yml:

```bash
nano docker-compose.yml
```

### Modificar PUBLIC_URL de Directus:

```yaml
PUBLIC_URL: ${PUBLIC_DIRECTUS_URL}
```

### Modificar CORS_ORIGIN de Directus:

```yaml
CORS_ORIGIN: ${PUBLIC_SITE_URL}
```

### Modificar PUBLIC_DIRECTUS_URL y PUBLIC_SITE_URL en Intranet:

```yaml
PUBLIC_DIRECTUS_URL: ${PUBLIC_DIRECTUS_URL}
PUBLIC_SITE_URL: ${PUBLIC_SITE_URL}
```

### 9.4 Verificar funcionamiento

```bash
# Bajar y volver a levantar
docker compose down
docker compose up -d --build
```

Ingresa a:

- http://dominio:3001 para ver page de Astro
- http://dominio:8055 para ver page de Directus

### 9.5 Instalación y Configuración de Nginx

### Instalar Nginx:

```bash
sudo apt update
sudo apt install nginx -y

# Verificamos instalación / activación
sudo systemctl status nginx
```

### Configuración de Nginx:

```bash
# Crear el archivo de configuración
sudo nano /etc/nginx/sites-available/dominio
```

### Pegar esta configuración:

```bash
server {
    listen 80;
    server_name intranet2.hospital.fach.cl;
    
    # Tamaño máximo de subida de archivos (importante para Directus)
    client_max_body_size 50M;
    
    # ==========================================
    # RUTA 1: DIRECTUS (El CMS) - Puerto 8055
    # ==========================================
    location /admin/ {
        proxy_pass http://127.0.0.1:8055/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # Soporte para WebSockets (Directus los usa)
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
    
    # ==========================================
    # RUTA 2: ASTRO (La Web) - Puerto 3001
    # ==========================================
    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

### Activar y Eliminar Configuración Default:

```bash
# Crear enlace para activación del sitio
sudo ln -s /etc/nginx/sites-available/dominio /etc/nginx/sites-enabled/

# Eliminar la configuración por defecto
sudo rm /etc/nginx/sites-enabled/default

# Probar que la configuración no tenga errores
sudo nginx -t
# Debe salir: syntax is ok y test is successful

# Recargar Nginx
sudo systemctl reload nginx
```

### Configurar .env y docker-compose.yml para Funcionar con Nginx:
### Modificar .env:

```bash
PUBLIC_DIRECTUS_URL=http://dominio/admin # ahora la page publica de Directus vive en /admin
PUBLIC_SITE_URL=http://dominio # ahora la page publica de Astro vive en /
```

### Modificar Ports de los servicios en docker-compose.yml:

```yaml
# Directus
ports:
    - "127.0.0.1:8055:8055"

# Intranet
ports:
    - "127.0.0.1:3001:3001"
```

### Reconstruir Docker

```bash
docker compose down
docker compose up -d --build
```

## 10. Sistema de Autenticación

### Arquitectura de Autenticacion

El sistema utiliza Directus Auth como mode de sesion y cookies HTTPOnly.

### Flujo de Login
1. Usuario ingresa credenciales -> LoginModal
2. Frontend llama -> /api/auth/login
1. API route proxy -> Directus /auth/login
4. Directus valida -> Retorna JWT + Session Cookie
5. Astro almacena cookie -> HTTPOnly
6. Redirección -> Home con usuario logueado

### Diagrama de Flujo de Autenticación

```mermaid
sequenceDiagram
    participant U as Usuario
    participant LM as LoginModal.js
    participant API as /api/auth/login
    participant D as Directus
    participant DB as PostgreSQL
    participant C as Cookies
    
    U->>LM: Ingresa email/password
    LM->>API: POST /api/auth/login
    API->>D: POST /auth/login
    D->>DB: Validar credenciales
    DB-->>D: Usuario válido
    D-->>API: JWT + Session Token
    API->>C: Set Cookie HTTPOnly
    API-->>LM: {success: true, user}
    LM-->>U: Redirección + Reload
    
    U->>Astro: Página protegida
    Astro->>C: Leer cookie
    C-->>Astro: Session token
    Astro->>D: GET /users/me
    D-->>Astro: User data
    Astro-->>U: Render con user data
```

### Archivos clave

src/lib/auth.ts

### funciones principales de autenticacion:

- login(email. password): inicia sesion en directus
- logout(): cierra sesion y elimina cookies
- getCurrentUser(cookies): Obtiene datos del usuario
- refresSession(): Refresca token de sesion
- hasRole(user, allowedRoles): Verifica permisos
- isAuthenticated(user): Valida si hay sesion activa

src/pages/api/auth/login.ts

### API Route que actua como proxy entre Astro y Directus

Caracteristicas:

- Valida credenciales
- Almacena cookies HTTPOnly seguras
- Duracion de session: 7horas
- Retoma datos del usuario actual

public/scripts/login-modal.js

###  Controlador del modal de login en el frontend

Caracteristicas:

- Apertura/cierre del modal
- Validacion de formulario
- Manejo de errores
- Recarga automatica post-login

### Cookies de session

```text

| Cokie                  | Duracion | HTTPOnly | Secure | Path |
| :----------------------| :--------| :--------| :------| :----|
| directus_session_token | 7hrs     | si       | si     | /    |
|________________________|__________|__________|________|______|
```
### Control de acceso
Los componentes verifican autenticacion mediante:

```text
---
import { getCurrentUser } from '../../lib/auth';

const user = await getCurrentUser(Astro.cookies);
---

{user ? (
    <p>Bienvenido { user.first_name }</p>
) : (
    <button onclick="openLoginModal">Login</button>
)}
```

### Diagrama de Seguridad y Capas de Acceso

```mermaid
graph TB
    subgraph External["🌍 Capa Externa"]
        Public[Acceso Público<br/>- Home<br/>- Menú Semanal<br/>- Links Institucionales]
        Protected[Acceso Protegido<br/>- Noticias<br/>- Boletines<br/>- Documentos]
        Admin[Acceso Admin<br/>- Directus CMS<br/>- Gestión usuarios]
    end
    
    subgraph Auth["🔐 Capa de Autenticación"]
        Check{¿Autenticado?}
        RoleCheck{¿Rol válido?}
        Session[Session Cookie<br/>7 horas<br/>HTTPOnly]
    end
    
    subgraph Network["🔒 Capa de Red"]
        Firewall[Firewall Rules<br/>- Allow 443<br/>- Allow 3000<br/>- Allow 8055<br/>- Deny 5432]
        DockerNet[Docker Network<br/>Internal only<br/>172.20.0.0/16]
    end
    
    subgraph Data["💾 Capa de Datos"]
        Encrypt[Encryption<br/>- HTTPS/TLS<br/>- DB password<br/>- JWT secret]
        Backup[Backups<br/>- Daily SQL dump<br/>- Uploads sync]
    end
    
    Public --> Check
    Protected --> Check
    Admin --> Check
    
    Check -->|No| Login[Login Modal<br/>Directus Auth]
    Login --> Check
    Check -->|Sí| RoleCheck
    
    RoleCheck -->|No| Deny[403 Forbidden]
    RoleCheck -->|Sí| Session
    Session --> Firewall
    
    Firewall -->|Allow| DockerNet
    DockerNet --> Astro
    DockerNet --> Directus
    DockerNet --> Postgres
    
    Astro --> Encrypt
    Directus --> Encrypt
    Postgres --> Backup
    
    style External fill:#74b9ff
    style Auth fill:#fdcb6e
    style Network fill:#d63031,color:#fff
    style Data fill:#00b894,color:#fff
    style Login fill:#e17055,color:#fff
    style Deny fill:#636e72,color:#fff
```

## 11. Base de Datos

### PostgreSQL Config

- Puerto: 5432
- Usuario: directus
- Database: directus
- Charset: UTF-8

### Esquema de Base de Datos

Directus gestiona automáticamente el esquema. Tablas principales:

- **directus_users**: Usuarios del sistema
- **directus_roles**: Roles y permisos
- **directus_files**: Archivos subidos (imagenes, PDFs)
- **directus_folders**: Carpetas de archivos
- **boletines_div_org_salud**: Boletines personalizados
- **noticias_div_org_salud**: Noticias
- **documentos_items**: Documentos estructurados
- **documentos_cti**: Documentos CTI

### Conexion desde Directus

```text
DB_CLIENT: pg
DB_HOST: database
DB_PORT: 5432
DB_DATABASE: directus
DB_USER: directus

DB_PASSWORD: DbIntranet2026!
```
---
## 12. Directus CMS
#### Configuracion
- Versión: 11.x
- Puerto: 8055
- URL Pública: http://localhost:8055
- Admin Email: adminemail.secure
#### Colecciones Personalizadas

#### Roles y Permisos
Roles configurados en Directus:

- **Admin**: Acceso total
- **Editor**: Crear/Editar contenido en especifico
- **Public**: Usuario sin logearse, puede ver paginas, modals y documentos publicos
### API EndPoints Directus

```text
GET    /items/{collection}        # Listar items
POST   /items/{collection}        # Crear item
GET    /items/{collection}/{id}   # Obtener item
PATCH  /items/{collection}/{id}   # Actualizar item
DELETE /items/{collection}/{id}   # Eliminar item

POST   /files                     # Subir archivo
GET    /files/{id}                # Descargar archivo

POST   /auth/login                # Login
POST   /auth/logout               # Logout
GET    /users/me                  # Usuario actual
```

### Diagrama de Flujo de Subida de Archivos
```mermaid
sequenceDiagram
    participant U as Usuario
    participant UM as UploadModal.js
    participant API as Directus API
    participant FS as File Storage
    participant DB as PostgreSQL
    
    Note over U,UM: Inicio de subida
    U->>UM: Click "Subir Archivo"
    UM->>UM: Abrir file input
    U->>UM: Seleccionar archivo(s)
    
    Note over UM,API: Validación frontend
    UM->>UM: Validar tipo (image/pdf)
    UM->>UM: Validar tamaño (< 10MB)
    
    alt Archivo inválido
        UM-->>U: Mostrar error
        UM-->>U: "Tipo o tamaño no permitido"
    else Archivo válido
        UM->>API: POST /files
        Note over UM,API: Sin preview, subida directa
        
        API->>API: Validar autenticación
        alt No autenticado
            API-->>UM: 401 Unauthorized
            UM-->>U: "Sesión expirada"
        else Autenticado
            API->>FS: Guardar en /uploads
            Note over API,FS: Storage: local disk
            FS-->>API: File path guardado
            
            API->>DB: INSERT directus_files
            Note over API,DB: Metadata: title, type, size
            DB-->>API: File ID
            
            API-->>UM: {id, filename, url, storage}
            UM->>UM: Actualizar UI
            UM-->>U: "Archivo subido exitosamente"
            
            Note over U,DB: Asociar al contenido
            UM->>UM: Obtener file_id
            UM->>UM: Asignar a campo (imagen/pdf)
            UM->>API: PATCH /items/{collection}/{id}
            API->>DB: UPDATE con file_id
            DB-->>API: Success
            API-->>UM: Contenido actualizado
            UM-->>U: "Contenido guardado"
        end
    end
```

## 13. Docker y Contenedores
### Servicios Configurados
```text
services:
    - directus (CMS)
    - database (PostgreSQL)
    - intranet (Astro SSR)
```

### Configuracion de Red
- **Network**: intranet-network (bridge)
- **Comunicacion interna**: Los servicios se comunican por nombre de contenedor
- **Puertos expuestos**:
    - 3000: Astro (Frontend)
    - 8055: Directus (CMS)
    - 5432: PostgreSQL (interno, no expuesto)

### Volumenes Persistentes

```text
|     Volumen      |          Proposito          |    Ubicacion             |
| :----------------| :---------------------------| :------------------------|
| directus_uploads | Archivos subidos a Directus | /directus/uploads        |
| directus_db      | Datos de PostgreSQL         | /var/lib/postgresql/data |
|__________________|_____________________________|__________________________|
```

### Dockerfile (Astro)

```dockerfile
# ==========================================
# FASE 1: BUILD (Construcción)
# ==========================================
FROM node:24-alpine AS builder
WORKDIR /app

# Copiar package.json primero (mejor cache)
COPY package.json package-lock.json ./

# Instalar dependencias
RUN npm ci

# Copiar el resto del código
COPY . .

# ARGs para variables de build-time
ARG PUBLIC_DIRECTUS_URL
ARG PUBLIC_SITE_URL

# Construir la app (SSR)
RUN npm run build

# ==========================================
# FASE 2: PRODUCTION (Producción)
# ==========================================
FROM node:24-alpine
WORKDIR /app

# Copiar solo lo necesario desde el builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/server.js ./server.js

# Variables de entorno para runtime
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

# Exponer puerto
EXPOSE 3000

# Comando para iniciar
CMD ["node", "server.js"]
```

## 14. Comandos de Utilidad
### Desarrollo local

```bash
# Instalar dependencias
npm install

# Modo desarrollo (con hot-reload)
npm run dev

# Build de producción
npm run build

# Preview de build
npm run preview
```

### Docker

```bash
# Levantar todos los servicios
docker compose up -d

# Detener todos los servicios
docker compose down

# Ver logs en tiempo real
docker compose logs -f

# Ver logs de un servicio específico
docker compose logs -f intranet

# Reiniciar un servicio
docker compose restart directus

# Reconstruir desde cero
docker compose down
docker compose up -d --build

# Acceder a terminal del contenedor
docker compose exec intranet sh
docker compose exec database psql -U directus directus

# Eliminar volúmenes (BORRA DATOS)
docker compose down -v
```

### Nginx

```bash
# Iniciar procesos de nginx
sudo systemctl start nginx

# Verificar status de nginx
sudo systemctl status nginx

# Recargar procesos de nginx
sudo systemctl reload nginx

# Que nginx inicie solo al prender la máquina
sudo systemctl enable nginx

# Revisa configuración de nginx
sudo cat /etc/nginx/sites-enabled/dominio
```

## 15. Backup y Restauración
### Backup Manual de Base de Datos

```bash
cd ~/intranet-fach/

# Crear backup con fecha y hora
docker compose exec database pg_dump -U directus directus > backup_$(date +%Y%m%d_%H%M%S).sql

# Verificar archivo creado
ls -lh backup_*.sql

# (Opcional) Comprimir backup
gzip backup_*.sql
```

### Crear Directorio de Backups

```bash
# Crear carpeta para backups
mkdir -p /opt/intranet/backups

# Establecer permisos seguros
chmod 700 /opt/intranet/backups
```

### Restaurar desde Backup

```bash
cd /opt/intranet

# 1. Detener servicios de aplicación
docker compose stop intranet directus

# 2. Restaurar backup (descomprimir si es .gz)
gunzip -c backup_20260602_120000.sql.gz | docker compose exec -T database psql -U directus directus

# O si no está comprimido:
cat backup_20260602_120000.sql | docker compose exec -T database psql -U directus directus

# 1. Reiniciar servicios
docker compose start

# 4. Verificar restauración
docker compose exec database psql -U directus -c "SELECT COUNT(*) FROM directus_users;"
```

### Backup de Archivos Subidos

```bash
# Los archivos se almacenan en el volumen directus_uploads
# Para hacer backup manual:

# Crear carpeta temporal
mkdir -p /tmp/uploads_backup

# Copiar archivos del volumen
docker run --rm \
  -v directus-intranet_directus_uploads:/source \
  -v /tmp/uploads_backup:/backup \
  alpine tar czf /backup/uploads_$(date +%Y%m%d).tar.gz -C /source .

# Verificar backup
ls -lh /tmp/uploads_backup/
```

### Backup desde Desarrollo (vscode con docker corriendo)

```bash
# Dentro de VS Code en la terminal del proyecto
# hacer carpeta para almacenar backup
mkdir backups

# Backup de la base de datos (en tar.gz)
docker run --rm -v directus-intranet_directus_db:/volume -v ${PWD}/backups:/backup alpine tar czf /backup/directus_db.tar.gz -C /volume .

# Backup de uploads (archivos)
docker run --rm -v directus-intranet_directus_uploads:/volume -v ${PWD}/backups:/backup alpine tar czf /backup/directus_uploads.tar.gz -C /volume .
```

## 16. Monitoreo

### Ver estado de Servicios

```bash
# Estado general
docker compose ps

# Estado detallado con healthchecks
docker compose ps --format "table {{.Name}}\t{{.Status}}\t{{.Ports}}"
```

### Ver Uso de Recursos

```bash
# Uso de CPU, RAM, red en tiempo real
docker stats

# Uso de disco por volúmenes
docker system df -v
```

## 17. Seguridad

### Cambiar contraseñas por defecto

```bash
# 1. Cambiar pass de admin de Directus
docker compose exec directus npx directus users password-change admin@intranet.mil.cl

# 2. Cambiar password de PostgreSQL
docker compose exec database psql -U directus <<EOF
ALTER USER directus PASSWORD 'NUEVA_PASSWORD';
EOF

# 1. Actualizar .env con nuevas credenciales
nano .env
# Actualizar : POSTGRES_PASSWORD, DIRECTUS_ADMIN_PASSWORD

# 4. Reiniciar servicios para aplicar cambios
docker compose down
docker compose up -d --build
```

### Configurar HTTPS con Nginx

```bash
# instalar Nginx (solo si no lo esta)
sudo apt install nginx -y

# Crear configuracion del sitio
sudo nano /etc/nginx/sites-available/dominio
```

### Contenido de la Configuracion:

```nginx
server {
    listen 80;
    server_name intranet.fach.cl;
    # Redirigir HTTP a HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name intranet.fach.cl;
    
    # Certificados SSL
    ssl_certificate /etc/letsencrypt/live/intranet.fach.cl/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/intranet.fach.cl/privkey.pem;
    
    # Configuración SSL segura
    ssl_protocols TLSv1.2 TLSv1.1;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
    ssl_prefer_server_ciphers on;
    
    # Frontend Astro
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
    
    # Directus CMS (acceso restringido)
    location /cms {
        rewrite ^/cms/?(.*)$ /$1 break;
        proxy_pass http://127.0.0.1:8055;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
### Habilitar sitio y configurar para SSL:

```bash
# Probar configuracion de Nginx
sudo nginx -t

# Reiniciar Nginx
sudo systemctl restart nginx
```

## 18. Troubleshooting

### Problemas Comunes
### 1. Error: "Cannot connect to Directus"
Causa: Directus no esta corriendo o CORS mal configurado
Solucion:

```bash
# Verificar que Directus esté activo
docker compose ps directus

# Revisar logs
docker compose logs directus

# Verificar CORS en .env
CORS_ORIGIN=http://dominio 
# o 
CORS_ORIGIN={$PUBLIC_SITE_URL}
```

### 2. Error: "Session expired"
Causa: Cookie de sesión expirada 
Solucion: El usuario debe volver a hacer login

### 1. Error: "Build Failed en Astro"
Causa: Variables de entorno no definidas o mal definidas
Solucion:

```bash
# Verificar .env
cat .env

# Reconstruir con variables
docker compose up -d --build intranet
```

### 4. Error: "Database connection refused"
Causa: PostgreSQL no esta listo o credenciales incorrectas

Solucion:

```bash
# Verificar que DB esta Healthy o Up
docker compose ps database

# Revisar healtcheck
docker compose logs database

# Verificar credenciales en .env
POSTGRES_USER=directus
POSTGRES_PASSWORD=DbIntranet2026!
```

### 5. Error: "Puerto ya en uso"
Causa: Otro servicio usa el puerto 3000 u 8055
Solucion:

```bash
# Ver qué usa el puerto
lsof -i :3000

# Cambiar puerto en docker-compose.yml
ports:
    - "3001:3000" # el port izquierdo es el publico el derecho es de comunicacion interna del docker
```

### 6. Error: "Imagenes no se cargan"
Causa: Volumenes de uploads no montado correctamente o cookie expirada
Solucion: para cookie expirada, logearse nuevamente, sino
```bash
# Verificar volumen
docker volume ls | grep directus_uploads

# Verificar permisos
docker compose exec directus ls -la /directus/uploads
```

### Logs de Debugging

```bash
# Ver todos los logs
docker compose logs -f

# Ver solo errores
docker compose logs | grep -i error

# Ver logs de Astro
docker compose logs intranet

# Ver logs de Directus
docker compose logs directus
```

### Comandos de Diagnostico

```bash
# Verificar conectividad entre los contenedores
docker compose exec intranet ping directus

# Ver variables de entorno en contenedor
docker compose exec intranet env | grep PUBLIC

# Verificar base de datos
docker compose exec database psql -U directus -c "SELECT COUNT(*) FROM directus_users;"
```
