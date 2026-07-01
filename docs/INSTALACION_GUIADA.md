---
title: "Instalacion Guiada en un Entorno Fisico - Intranet Hospital Clínico FACH"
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
**Estado:** Realizado en un Equipo Convencional - Funcionando
**Departamento:** Sistemas CTI - Alumno en practica

---

## Tabla de Contenidos:

1. [Preparacion del entorno](#1-preparar-el-entorno)
2. [Copiar a una carpeta de trabajo](#2-copiar-todo-a-una-carpeta-de-trabajo)
3. [Intalación de docker en Ubuntu](#3-instalar-docker-en-ubuntu)
4. [Cargar Imagenes Docker](#4-cargar-las-imagenes-docker)
5. [Creación y restauración de volumenes](#5-crear-y-restaurar-volumenes)
6. [Verificación de archivos importantes](#6-verificar-archivos-importantes)
7. [Levantar el proyecto](#7-levantar-el-proyecto)
8. [Comandos de utilidad](#8-comandos-de-utilidad)
9. [Modificacion de codigo y reconstruccion](#9-modificar-codigo-y-reconstruir)

---

# Guia con Comandos Realizados para Instalacion en un Entorno Fisico (USB)

En este documento se detallan los pasos realizados en un maquina con ubuntu server 24.04.4 LTS para levantar el entorno de desarrollo y produccion de la Intranet utilizando Docker.

## Requisitos
- Ubuntu Server 24.04.4 LTS.
- Acceso a internet para la primera instalacion (algunas imagenes se tienen que descargar).
- Pendrive con los archivos de backup (`backups` e `imagenes`).

---

## En Ubuntu Server

## 1. Preparar el entorno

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
## 2. Copiar todo a una carpeta de trabajo

```bash
# Crear carpeta de trabajo
mkdir ~/intranet-fach

# Verificar
ls -la ~/intranet-fach/

# Asegurar de estas en /intranet-fach/
cd ~/intranet-fach

# Forzar copia de proyecto sobreescribiendo (para evitar errores)
cp -rf /mnt/usb/backup_pendrive/Intranet/* ~/intranet-fach/

# Crear carpeta para backups
mkdir -p backups

# Crear carpeta para imagenes
mkdir -p imagenes

# Copiar backups
cp /mnt/usb/backup_pendrive/backups/*.tar.gz backups/

# Copiar imagenes
cp /mnt/usb/backup_pendrive/imagenes/*.tar imagenes/

# Verificacion
ls -la ~/intranet-fach/backups
ls -la ~/intranet-fach/imagenes
```

### 3. Instalar Docker en Ubuntu

```bash
# Actualizar
sudo apt update

# Instalar Docker
curl -fsSL http://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Agregar el usuario actual al grupo docker
sudo usermod -aG docker $USER

# Cerrar sesion y volver a entrar
newgrp docker

# Verificar
docker --version # Se deberia de ver Docker Version 29.5.3 (con fecha del 3/06/2026)
docker compose version # Se deberia de ver Docker Compose version v5.1.4
```

### 4. Cargar las Imagenes Docker

```bash
# Asegurarse de estar dentro de
cd ~/intranet-fach

# Cargar cada imagen
docker load -i imagenes/postgres.tar
docker load -i imagenes/directus.tar
docker load -i imagenes/intranet-app.tar
```

### 5. Crear y restaurar volumenes

```bash
# Crear volumenes
docker volume create directus-intranet_directus_db
docker volume create directus-intranet_directus_uploads

# Restaurar base de datos
docker run --rm -v directus-intranet_directus_db:/volume -v $(pwd)/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_db.tar.gz"

# Restaurar archivos subidos
docker run --rm -v directus-intranet_directus_uploads:/volume -v $(pwd)/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_uploads.tar.gz"
```

### 6. Verificar Archivos Importantes

```bash
# Revisar intranet-fach buscando .env (lo mas probable es que no este)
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

## 7. Levantar el proyecto

```bash
# Levantar todo
docker compose up -d

# Verificar contenedores activos
docker compose ps

# Ver logs 
docker compose logs -f # salir con crtl + c
```

## 8. Comandos de Utilidad

```bash
# Detener contenedores
docker compose down

# Reiniciar contenedores
docker compose restart

# Volver a construir contenedores (pueden surgir problemas de cache)
docker compose build

# Reconstruir contenedores (sin cache - demora mas)
docker compose build --no-cache

# Levantar contenedores
docker compose up -d

# Ver estadp de los contenedores
docker compose ps

# Ver logs
docker compose logs -f # global
docker compose logs intranet-app # centrado
docker compose logs intranet-directus # centrado
docker compose logs intranet-db # centrado

```

## 9. modificar codigo y reconstruir

```bash
nano ~/intranet-fach/src/components/alguncomponente.astro # pages, layouts, etc

```
## Notas Importantes:
1. **Cambios en codigo**: Siempre que se modifiquen archivos .astro, .ts, .js se debe reconstruir con **docker compose build --no-cache**
2. **Cambios en .env**: Solo se necesita **docker compose down** y **docker compose up -d** (sin rebuild)
3. **Backup antes de cambios**: Se recomienda siempre realizar backup de los volumenes antes de hacer cambios importantes
4. **IP statica**: En produccion, configurar una IP statica en ubuntu para que no cambie al reinicio
5. **Firewall**: Si no es accesible hay q abrir los puertos
```bash
sudo ufw allow 3001/tcp
sudo ufw allow 8055/tcp
sudo ufw reload
```