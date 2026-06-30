---
title: "Documentación Técnica - Intranet Hospital Clínico FACH"
author: "José Tomás González Pérez - Alumno en Practica"
date: "Junio 2026"
coverTitle: "Intranet Hospital Clínico FACH\nGral. Dr. Raúl Yazigi J.\n\nDocumentación Técnica"
footer: "© 2026 Hospital Clínico FACH - Documento Confidencial"
toc: true
tocTitle: "Tabla de Contenidos"
headerLeft: "Intranet FACH"
headerRight: "v1.0"
paperSize: "letter"
margin: "1in"
---

# Documentación Técnica
## Intranet Hospital Clínico de la Fuerza Aérea de Chile
### "Gral. Dr. Raúl Yazigi Jauregui"

**Versión:** 1.0  
**Fecha:** Junio 2026  
**Estado:** Desarrollo  
**Departamento:** Sistemas CTI - Alumno en practica

---

## Tabla de Contenidos

1. [Descripción del Proyecto](#1-descripción-del-proyecto)
2. [Arquitectura del Sistema](#2-arquitectura-del-sistema)
3. [Stack Tecnológico](#3-stack-tecnologico)
4. [Estructura del Proyecto](#4-estructura-del-proyecto)
5. [Configuración del Entorno](#5-configuración-del-entorno)
6. [Sistema de Autenticación](#6-sistema-de-autenticacion)
7. [Base de Datos](#7-base-de-datos)
8. [Directus CMS](#8-directus-cms)
9. [Docker y Contenedores](#9-docker-y-contenedores)
10. [Despliegue en Producción](#10-despliegue-en-produccion)
11. [Migración de Datos](#11-migracion-de-datos)
12. [Comandos de Utilidad](#12-comandos-de-utilidad)
13. [Troubleshooting](#13-troubleshooting)

---

## 1. Descripción del Proyecto

Sistema de Intranet web para el Hospital Clínico de la Fuerza Aérea de Chile. La plataforma permite:

- Gestión de contenido institucional (noticias, boletines, documentos)
- Directorio telefónico por departamentos
- Menú semanal del casino
- Publicación de procedimientos y normativas
- Sistema de autenticación centralizado con Directus
- Gestión de documentos por categorías y permisos de usuario

### Características Principales

- **SSR (Server-Side Rendering):** Renderizado en servidor para mejor SEO y performance
- **CMS Headless:** Directus como backend de gestión de contenido
- **Responsive Design:** Adaptado a dispositivos móviles
- **Autenticación JWT:** Sesiones seguras con cookies HTTPOnly
- **Roles y Permisos:** Control de acceso basado en roles de usuario

---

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
3. Directus consulta → PostgreSQL
4. Respuesta fluye en reversa → HTML renderizado al cliente

---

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
---

## 4. Estructura del Proyecto
```text
Intranet/
├── public/ # Archivos estáticos
│ ├── scripts/ # JavaScript del cliente
│ │ ├── login-modal.js # Modal de login
│ │ ├── header-user.js # Menú de usuario
│ │ ├── upload-modal.js # Subida de archivos
│ │ └── ...
│ └── favicon.ico
│
├── src/
│ ├── components/ # Componentes Astro reutilizables
│ │ ├── Header.astro # Header con navegación
│ │ ├── LoginModal.astro # Modal de autenticación
│ │ ├── PageHeader.astro # Encabezado de páginas
│ │ └── ...
│ │
│ ├── layouts/ # Layouts principales
│ │ └── IntranetLayout.astro
│ │
│ ├── lib/ # Utilidades y configuraciones
│ │ ├── auth.ts # Funciones de autenticación
│ │ ├── directus.ts # Cliente Directus
│ │ └── check-role.ts # Verificación de roles
│ │
│ ├── pages/ # Rutas de la aplicación
│ │ ├── api/ # Endpoints API
│ │ │ └── auth/ # Login, logout, refresh
│ │ ├── div-org-salud/ # División Organismos de Salud
│ │ ├── telefonos/ # Directorio telefónico
│ │ ├── publicaciones/ # Boletines y normativas
│ │ └── index.astro # Home
│ │
│ └── styles/
│ └── global.css # Estilos globales
│
├── docker-compose.yml # Configuración Docker
├── Dockerfile # Build de Astro
├── .env # Variables de entorno
├── package.json # Dependencias
└── tsconfig.json # Config TypeScript

```

---

## 5. Configuración del Entorno

### Variables de Entorno (.env)

```bash
# ==========================================
# DIRECTUS CONFIGURATION
# ==========================================
DIRECTUS_KEY=sdabvdbsa132213 # no es la key
DIRECTUS_SECRET=asdbad132132 # no es el secret
DIRECTUS_ADMIN_EMAIL=adminemail.secure # cambiar una vez levantado todo
DIRECTUS_ADMIN_PASSWORD=adminpass.secure # contraseña generica (cambiar una vez levantado todo)

# ==========================================
# DATABASE PostgreSQL
# ==========================================
POSTGRES_DB=directus
POSTGRES_USER=directus
POSTGRES_PASSWORD=DbIntranet2026!

# ==========================================
# ASTRO INTRANET
# ==========================================
DIRECTUS_URL=http://intranet-directus:8055
PUBLIC_DIRECTUS_URL=http://dominio:8055
PUBLIC_SITE_URL=http://dominio:3001

# ========== No poner ==========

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

---
## 6. Sistema de Autenticacion

### Arquitectura de Autenticacion

el sistema utiliza Directs Auth como modo de sesion y cookies HTTPOnly

Flujo de Login:

1. usuario ingresa credenciales -> LoginModal
2. Frontenf llama -> /api/auth/login
3. API route proxy -> Sirectus /auth/login
4. Directus valida -> Retorna JWT + Session Cookie
5. Astro almacena cookie -> HTTPOnly
6. Redireccion -> Home con usuario logueado

### Diagrama de flujo de Autenticacion:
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
---
## 7. Base de Datos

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
## 8. Directus CMS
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

## Diagrama de Flujo de Subida de Archivos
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
---
## 9. Docker y Contenedores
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

```text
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
---
## 10. Despliegue en Produccion

### Requisitos del Servidor
- **Docker**: v29.4.3
- **Docker Compose**: v5.1.3
- **RAM**: 4 minimo
- **CPU**: 2 cores minimo 
- **Disco**: 10 GB minimo

### Pasos de Instalacion
1. Clonar/Transferir proyecto
```text
cd /opt/intranet
# Copiar archivos del proyecto
```
2. Configurar variables de entorno
```text
nano .env
# Editar con valores de producción
```
3. Modificar URLs en .env
```text
PUBLIC_DIRECTUS_URL=http://dominio:8055 
PUBLIC_SITE_URL=http://dominio:3000
```
4. Construir y levantar contenedores
```text
docker compose up -d --build
```
5. Verificar estado
```text
docker compose ps
docker compose logs -f
```
### Configuracion de Firewall
```text
# Permitir puertos
sudo ufw allow 3000/tcp
sudo ufw allow 8055/tcp
sudo ufw enable
```
### HTTPS (Recomendado)
Para produccion con HTTPS, configurar reverse proxy (Nginx/Traefik):
```text
server {
    listen 443 ssl;
    server_name intranet.hospital.cl;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    location /cms {
        proxy_pass http://localhost:8055;
    }
}
```
### Actualizacion de cambios

```text
# 1. Actualizar código
git pull origin main

# 2. Reconstruir contenedor Astro
docker compose up -d --build intranet

# 3. Ver logs
docker compose logs -f intranet
```
---
## 11. Migracion de Datos
### Exportar desde Desarrollo (Local)
```text
cd C:\Users\Practica\Intranet

# Detener contenedores
docker compose down

# Exportar base de datos completa
docker compose exec database pg_dump -U directus directus > backup_produccion.sql

# Verificar archivo
dir backup_produccion.sql

# Volver a levantar
docker compose up -d
```
### Importar en Produccion (servidor)
```text
# 1. Copiar backup al servidor
# scp backup_produccion.sql usuario@servidor:/opt/intranet/

# 2. Levantar servicios primero
cd /opt/intranet
docker compose up -d

# 3. Esperar a que Directus esté listo
sleep 30

# 4. Importar base de datos
docker compose exec -T database psql -U directus directus < backup_produccion.sql

# 5. Reiniciar Directus
docker compose restart directus

# 6. Cambiar contraseña del admin
docker compose exec directus npx directus users password-change admin@fach.mil.cl
```

### IMPORTANTE
- Esto migra **TODO**: colecciones, campos, usuarios, permisos y datos
- Asegurarse de limpar datos de prueba antes de exportar
- Cambiar todas las contraseñas despues de importar
- Verificar que no haya datos personales sensibles
---
## 12. Comandos de Utilidad
### Desarrollo Local
```text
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
```text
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
### Base de Datos
```text
# Conectar a PostgreSQL
docker compose exec database psql -U directus directus

# Ver tablas
\dt

# Backup
docker compose exec database pg_dump -U directus directus > backup.sql

# Restaurar
cat backup.sql | docker compose exec -T database psql -U directus directus
```
### Troubleshooting
```text
# Ver estado de contenedores
docker compose ps

# Ver uso de recursos
docker stats

# Limpiar recursos Docker no usados
docker system prune -a

# Ver logs de errores
docker compose logs --tail=100
```
---
## 13. Troubleshooting
### Problemas Comunes

#### 1. Error: "Cannot connect to Directus"
**causa**: Directus no esta corriendo o **CORS** mal configurado
### Solucion:
```text
# Verificar que Directus esté activo
docker compose ps directus

# Revisar logs
docker compose logs directus

# Verificar CORS en .env
CORS_ORIGIN=http://localhost:3000
```

#### 2. Error: "Session expired"
**Causa**: Cookie de sesion expirada (7hrs).
**Solucion**: El usuario debe volver a hacer login.

#### 3. Error: "Build Failed en Astro"
**Causa**: Variables de entorno no definidas
### Solucion:
```text
# Verificar .env
cat .env

# Reconstruir con variables
docker compose up -d --build intranet
```
#### 4. Error: "Database connection refused"
**causa**: PostgreSQL no esta listo o credenciales incorrectas
### Solucion:
```text
# Verificar que DB esté healthy
docker compose ps database

# Revisar healthcheck
docker compose logs database

# Verificar credenciales en .env
POSTGRES_USER=directus
POSTGRES_PASSWORD=DbIntranet2026!
```

#### 5. Error: "Puerto ya en uso"
**Causa**: Otro servicio usa el puerto 3000 u 8055
### Solucion:
```text
# Ver qué usa el puerto
lsof -i :3000

# Cambiar puerto en docker-compose.yml
ports:
  - "3001:3000"  # Cambiar a 3001
```

#### 6. Imagenes no se cargan
**Causa**: Volumenes de uploads no montado correctamente
### Solucion:
```text
# Verificar volumen
docker volume ls | grep directus_uploads

# Verificar permisos
docker compose exec directus ls -la /directus/uploads
```

### Logs de Debugging
```text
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
```text
# Verificar conectividad entre contenedores
docker compose exec intranet ping directus

# Ver variables de entorno en contenedor
docker compose exec intranet env | grep PUBLIC

# Verificar base de datos
docker compose exec database psql -U directus -c "SELECT COUNT(*) FROM directus_users;"
```