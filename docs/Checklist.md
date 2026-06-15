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
2. [Copiar Backups en Maquina Ubuntu](#2-copiar-backups-en-maquina-ubuntu)
3. [Configurar FQDN](#3-configurar-fqdn)
4. [Instalación y Configuración de Nginx](#4-instalacion-y-configuracion-de-nginx)
5. [Comandos utiles de Nginx](#5-comandos-utiles-de-nginx)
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

## 2. Copiar Backups en maquina Ubuntu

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

## 3. Configurar FQDN

### 3.1 Verifica tu ip

```bash
# Verificar ip (anotala, se utilizara mas tarde)
ip a
```

### 3.2 Modificar /etc/hosts de ubuntu

```bash
# Abre /etc/hosts
sudo nano /etc/hosts

# Deberia de quedar tal que asi
127.0.0.1 localhost
127.0.1.1 intranet-fach
ip dominio # la ip que se ve al realizar "ip a"
```

### 3.3 Modificar /etc/hosts desde la pc que accederas

```bash
ip dominio
```

### 3.4 Ajustar .env y docker-compose.yml

```bash
# Abre .env
nano .env

# Modifica PUBLIC_DIRECTUS_URL Y PUBLIC_SITE_URL tal cual
PUBLIC_DIRECTUS_URL=http://dominio:8055
PUBLIC_SITE_URL=http://dominio:3001

# Abre docker-compose.yml
nano docker-compose.yml

# Modifica PUBLIC_URL de Directus
PUBLIC_URL: ${PUBLIC_DIRECTUS_URL}
# Modifica CORS_ORIGIN de Directus
CORS_ORIGIN: ${PUBLIC_SITE_URL}
# Modifica PUBLIC_DIRECTUS_URL Y PUBLIC_SITE_URL en Intranet
PUBLIC_DIRECTUS_URL: ${PUBLIC_DIRECTUS_URL}
PUBLIC_SITE_URL: ${PUBLIC_SITE_URL}
```

### 3.5 Verificar funcionamiento con dominio

```bash
# baja y vuelve a levantar
docker compose down
docker compose up -d --build
# o realizar
docker compose down
docker compose build
docker compose up -d
```

ingresa a http://dominio:3001 para ver la page Astro
ingresa a http://dominio:8055 para ver la page de Directus

## 4. Instalacion y configuracion de Nginx

### 4.1 Intalar Nginx

```bash
sudo apt update
sudo apt install nginx -y

# Verificamos instalacion / activacion
sudo systemctl status nginx
```

### 4.2 Configuracion nginx

```bash
# Crear el archivo de configuracion

sudo nano /etc/nginx/sites-available/dominio #ej.hospital.fach.cl
```

```nginx
# Pegar esta configuracion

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

### 4.3 Activar Nginx y eliminar config default

```bash
# Crear enlace para activacion del sitio
sudo ln -s /etc/nginx/sites-available/dominio /etc/nginx/sites-enabled/

# Eliminar la configuracion por defecto
sudo rm /etc/nginx/sites-enabled/default

# Probar que la configuracion que creamos no tenga errores
sudo nginx -t
# Debe salir syntax is ok y test is successful

# Recargar Nginx
sudo systemctl reload nginx
```

### 4.4 Configurar .env y docker-compose.yml para funcionar con nginx

```bash
# Modifica PUBLIC_DIRECTUS_URL Y PUBLIC_SITE_URL de .env
PUBLIC_DIRECTUS_URL=http://dominio/admin # Directus vivira en la ruta /admin
PUBLIC_SITE_URL=http://dominio # Astro vivira en la ruta /

# Modifica PORTS del servicio Directus e Intranet en docker-compose.yml
# Directus
ports:
    - "127.0.0.1:8055:8055" # el de la derecha es el interno (docker) y el de la izquierda se expone al host

# Intranet
ports:
    - "127.0.0.1:3001:3001"
```

### 4.5 Reconstruir docker
```bash
docker compose down
docker compose up -d --build
# o 
docker compose down
docker compose build
docker compose up -d
```

## 5. Comandos utiles de Nginx
```bash
# Iniciar procesos de nginx
sudo systemctl start nginx

# Verificar status de nginx
sudo systemctl status nginx

# Recargar procesos de nginx
sudo systemctl reload nginx

# Que nginx inicie solo al prender la maquina
sudo systemctl enable nginx

# Revisa configuracion de nginx
sudo cat /etc/nginx/sites-enabled/dominio
```