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

# Checklist
## Intranet Hospital Clínico de la Fuerza Aérea de Chile
### "Gral. Dr. Raúl Yazigi Jauregui"

**Fecha:** 15 de Junio 2026
**Departamento:** Sistemas CTI - Alumno en practica

---
1. [Entorno de Desarrollo](#1-entorno-de-desarrollo)
2. [En maquina Ubuntu](#2-en-maquina-ubuntu)
---

# Cheklist para actualizar los archivos de la Intranet e integrar FQDN + Nginx en la maquina Ubuntu

En este documento se detalla el checklist de procedimientos a realizar para actualizar los archivos de la Intranet y realizar la integracion de FQDN + Nginx a la maquina de ubuntu, asegurando el funcionamiento de la Intranet con un dominio, eliminar el puerto de la url e integrar la certificacion SSL en la intranet para asegurar seguridad.

## Requisitos
- Pendrive USB para copiar archivos de la Intranet y hacer backup de los volumenes de directus
- Acceso a internet para la instalacion de Nginx y la actualizacion del sistema

## 1. Entorno de desarrollo

### 1.2 Realizar Backup de volumenes de Directus (con docker corriendo)

```bash
# Dentro de VS Code en la terminal del proyecto
# hacer carpeta para almacenar backup
mkdir backups

# Backup de la base de datos (en tar.gz)
docker run --rm -v directus-intranet_directus_db:/volume -v ${PWD}/backups:/backup alpine tar czf /backup/directus_db.tar.gz -C /volume .

# Backup de uploads (archivos)
docker run --rm -v directus-intranet_directus_uploads:/volume -v ${PWD}/backups:/backup alpine tar czf /backup/directus_uploads.tar.gz -C /volume .
```

- Realizar Backup del proyecto sin archivos ".env" y "docker-compose.yml"

## 2. En maquina Ubuntu

### 2.1 Montar el usb

```bash
# Crear punto de montaje
sudo mkdir -p /mnt/usb

# Listar discos para identificar el pendrive
lsblk

# Montar pendrive
sudo mount /dev/sbd1 /mnt/usb

# Verificar (sin .env ni docker-compose.yml)
ls /mnt/usb
```

### 2.2 Copiar la intranet sobreescribiendo 

```bash
# Entrar a la carpeta donde se encuentran los archivos
cd ~/intranet-fach/

# Copiar sobreescribiendo
cp -rf /mnt/usb/backup_pendrive/Intranet/* ~/intranet-fach/

# Verificar 
ls la ~/intranet-fach/

# o realizar estando dentro de intranet-fach
ll
```

### 2.3 Copiar Backups sobreescribiendo

```bash
# Copiar backups
cp -rf /mnt/usb/backup_pendrive/backups/*.tar.gz backups/

# Verificar backups
ls -la ~/intranet-fach/backups

# Desmontar usb
sudo umount /mnt/usb
```

### 2.4 Restaurar archivos y backups

```bash
# Bajar docker (!importante)
docker compose down

# Restaurar volumenes y base de datos
docker run --rm -v directus-intranet_directus_db:/volume -v /home/intranet/intranet-fach/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_db.tar.gz"

# Restaurar uploads
docker run --rm -v directus-intranet_directus_uploads:/volume -v /home/intranet/intranet-fach/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_uploads.tar.gz"

# Reconstruir (intranet o todo)
docker compose build

# Levantar
docker compose up -d
```