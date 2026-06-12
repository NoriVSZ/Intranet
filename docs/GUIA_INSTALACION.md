---
title: "Guía de Instalación - Intranet Hospital Clínico FACH"
author: "José Tomás González Pérez - Alumno en Práctica"
date: "Junio 2026"
coverTitle: "Guía de Instalación\nIntranet Hospital Clínico FACH\n\nPara Administradores de Servidores"
footer: "© 2026 Hospital Clínico FACH - Documento Confidencial"
toc: true
tocTitle: "Tabla de Contenidos"
headerLeft: "Intranet FACH"
headerRight: "v1.0"
paperSize: "letter"
margin: "1in"
---

# Guía de Instalación y Despliegue
## Intranet Hospital Clínico de la Fuerza Aérea de Chile
### "Gral. Dr. Raúl Yazigi Jauregui"

**Destinatario:** Administrador de Servidores / DevOps  
**Nivel:** Intermedio  
**Tiempo estimado:** 30-45 minutos  
**Versión del documento:** 1.0

---

## Tabla de Contenidos

1. [Prerrequisitos](#1-prerrequisitos)
2. [Preparación del Servidor](#2-preparacion-del-servidor)
3. [Transferencia del Proyecto](#3-transferencia-del-proyecto)
4. [Configuración de Variables de Entorno](#4-configuracion-de-variables-de-entorno)
5. [Configuración de Firewall](#5-configuracion-de-firewall)
6. [Construcción y Despliegue](#6-construccion-y-despliegue)
7. [Verificación de Instalación](#7-verificacion-de-instalacion)
8. [Primer Acceso a Directus](#8-primer-acceso-a-directus)
9. [Comandos de Administración](#9-comandos-de-administracion)
10. [Backup y Restore](#10-backup-y-restore)
11. [Monitoreo](#11-monitoreo)
12. [Seguridad](#12-seguridad)
13. [Migración de Datos](#13-migracion-de-datos)
14. [Troubleshooting](#14-troubleshooting)

---

## 1. Prerrequisitos

### Software Requerido

| Software | Versión Mínima | Comando de Verificación |
|----------|---------------|------------------------|
| Docker Engine | 29.4.3 local | `docker --version` |
| Docker Compose | v5.1.3 | `docker compose version` |
| Git | 2.x (opcional) | `git --version` |
| sudo | - | `sudo -V` |

### Hardware Recomendado

| Recurso | Mínimo | Recomendado |
|---------|--------|-------------|
| RAM | 4 GB | 8 GB |
| CPU | 2 cores | 4 cores |
| Disco | 10 GB libres | 20 GB libres |
| SO | Ubuntu 22.12.x+, Debian 12 | Ubuntu 24.04.4 LTS |

### Verificar Instalación de Docker

```bash
# Verificar Docker
docker --version
docker compose version

# Debería mostrar algo como:
# Docker version 20.10.x, build ...
# Docker Compose version v2.x.x
```
> **Nota** si no esta instalado, ejecutar:
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
newgrp docker
```

## 2. Preparacion del Servidor
### Actualizar Sistema
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install curl git -y
```

### Configurar Docker Compose (si no esta incluido)
```bash
# Descargar Docker
curl -fsSL http://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Agregar el usuario actual al grupo docker (el grupo se crea con la instalacion de docker)
sudo usermod -aG docker $USER

# Cerrar sesion y volver a entrar
newgrp docker

# Verificar instalación
docker --version
docker compose version
```

### Crear Directorio de Instalacion
```bash
# Crear carpeta para el proyecto
sudo mkdir -p /opt/intranet
sudo chown $USER:$USER /opt/intranet

# Moverse al directorio
cd /opt/intranet
```

## 3. Transferencia del Proyecto
### Opcion A: Clonar desde git
```bash
cd /opt/intranet

# Clonar repositorio privado
git clone https://github.com/tu-repo/intranet.git .

# Verificar archivos
ls -la
# Deberías ver: docker-compose.yml, Dockerfile, package.json, src/, etc.
```

### Opcion B: Copiar Archivos Manualmente
```bash
# Desde tu PC local (Windows PowerShell)
scp -r C:\Users\Practica\Intranet\* usuario@servidor:/opt/intranet/

# En el servidor, verificar
cd /opt/intranet
ls -la
```

### Opcion C: Copiar mediante USB Pendrive
#### En el pc principal (de desarrollo)
1. Formatear el pendrive en FAT32 (para compatibilidad con Linux)
2. Copiar la carpeta completa del proyecto **C:Users/Usuario/Intranet/***

### En el server Ubuntu
```bash
# 1. Conectar el USB
# 2. Verificar que se montó automáticamente
lsblk
# Busca algo como: sdb1 o sdc1

# 3. Montar manualmente si no se auto-montó
sudo mkdir -p /mnt/usb
sudo mount /dev/sdb1 /mnt/usb  # ← Cambia sdb1 por tu dispositivo real

# 4. Copiar archivos al directorio del proyecto
cp -r /mnt/usb/* /opt/intranet/

# 5. Ajustar permisos (importante)
sudo chown -R $USER:$USER /opt/intranet

# 6. Desmontar y retirar USB
sudo umount /mnt/usb
```

> **Nota**: si el USB tien un nombre con caracteres especiales, utilizar **-o iocharset=utf8** al montar
```bash
sudo mount -o iocharset=utf8 /dev/sbd1 /mnt/usb
```

### Archivos Esenciales que Deben Estar Presentes
```text
/opt/intranet/
├── docker-compose.yml    ← Configuración de contenedores
├── Dockerfile            ← Build de Astro
├── .env                  ← Variables de entorno (crear)
├── package.json          ← Dependencias Node.js
├── src/                  ← Código fuente Astro
├── public/               ← Archivos estáticos
└── docs/                 ← Documentación
```
## 4. Configuracion de Variables de Entorno
### Crear Archivo .env
```bash
cd /opt/intranet
nano .env
```
### Plantilla de Variables (.env)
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

### Generar Claves Seguras
```bash
# Generar DIRECTUS_KEY (32 caracteres hex)
openssl rand -hex 16

# Generar DIRECTUS_SECRET (32 caracteres hex)
openssl rand -hex 16

# Copiar los resultados y pegarlos en .env

```
### Guardar y Salir de nano
```bash
crtl + o Enter (guardar)
ctrl + x (salir)
```

### Verificar .env
```bash
# Para verificar que existe y tiene contenido
cat .env | head -20
```

## 5. Configuracion de Firewall
### Permitir Puertos Necesarios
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
### Salidas esperadas
```text
Status: active

To                         Action      From
--                         ------      ----
3000/tcp                   ALLOW       Anywhere
8055/tcp                   ALLOW       Anywhere
22/tcp                     ALLOW       Anywhere
```

> **Nota** Si se configura en HTTPS con Nginx, permitir puertos 80/443 en lugar de 3000/8055

## 6. Construccion y Despliegue
### Construir y Levantar Contenedores
```bash
cd /opt/intranet

# Construir imágenes y levantar servicios en segundo plano
docker compose up -d --build
```
### Esperar su inicializacion
```bash
# Esperar 30-60 segundos para que los servicios inicien
sleep 45

# Verificar estado de contenedores
docker compose ps
```

### Salida esperada
```text
NAME                    IMAGE                      STATUS
intranet-app            intranet-app               Up
intranet-directus       directus/directus:11       Up (healthy)
intranet-db             postgres:15-alpine         Up (healthy)
```
> **Nota** El termino (healthy) indica que los healthchecks pasaron correctamente

## 7. Verificacion de instalacion
### VERIFICAR FRONTEND (Astro)
```bash
# Probar conexión local
curl -I http://localhost:3000

# Debería responder: HTTP/1.1 200 OK
```
### Desde un navegador
```bash
http://IP_DEL_SERVIDOR:3000
```
> **Nota** Al no ser un sitio estatico no funciona si directus no esta levantado, ya que actua como backend y conexion con la db

### VERIFICAR BACKEND (Directus)
```bash
# Probar endpoint de salud
curl http://localhost:8055/server/ping

# Debería responder: "pong"
```

### Desde un navegador
```bash
http://IP_DEL_SERVIDOR:8055
```

### VERIFICAR BASE DE DATOS
```bash
# Conectar a PostgreSQL y ejecutar consulta
docker compose exec database psql -U directus -c "SELECT version();"
```

### Verificar Volumenes Persistentes
```bash
# Listar volúmenes Docker
docker volume ls | grep intranet

# Debería mostrar:
# local     directus-intranet_directus_db
# local     directus-intranet_directus_uploads
```

## 8. Primer Acceso a Directus
### Acceder a Panel de Administracion
1. Abrir navegador: **http://IP_DEL_SERVIDOR:8055**
2. Login con credenciales iniciales:
```text
Email: admin@fach.mil.cl
Password: Intranet2026!
```
### 3. Importante: cambiar contraseña inmediatamente
```bash
# Desde terminal del servidor
docker compose exec directus npx directus users password-change admin@fach.mil.cl

# Seguir instrucciones interactivas para ingresar nueva contraseña
```
### 4. Verificar colecciones personalizadas
Ir a "Content" en el menu lateral
se deberian de reflejar todas las collections

### 5. Verificar roles de usuario:
Ir a "Settings" luego a "Roles & Permissions"
se deberia de ver: "Admin", "Editor", "Public"

## 9. Comandos de Administracion
### Gestion de servicios
```bash
cd /opt/intranet

# Iniciar todos los servicios
docker compose up -d

# Detener todos los servicios
docker compose down

# Reiniciar un servicio específico
docker compose restart intranet
docker compose restart directus
docker compose restart database

# Ver estado en tiempo real
docker compose ps
docker stats
```

### Logs y Monitoreo
```bash
# Ver logs de todos los servicios
docker compose logs -f

# Ver logs de un servicio específico
docker compose logs -f intranet
docker compose logs -f directus

# Ver últimas 50 líneas de logs
docker compose logs --tail=50

# Buscar errores en logs
docker compose logs | grep -i error
```

### Actualizacion de codigo
```bash
# Si usas Git
cd /opt/intranet
git pull origin main

# Reconstruir solo el contenedor Astro
docker compose up -d --build intranet

# Verificar que se aplicaron los cambios
docker compose logs -f intranet
```

### Limpieza de Recursos
```bash
# Si usas Git
cd /opt/intranet
git pull origin main

# Reconstruir solo el contenedor Astro
docker compose up -d --build intranet

# Verificar que se aplicaron los cambios
docker compose logs -f intranet
```

## 10. Backup y Restore
### Backup Manual de Base de Datos
```bash
cd /opt/intranet

# Crear backup con fecha y hora
docker compose exec database pg_dump -U directus directus > backup_$(date +%Y%m%d_%H%M%S).sql

# Verificar archivo creado
ls -lh backup_*.sql

# (Opcional) Comprimir backup
gzip backup_*.sql
```

### Backup Automatico con Cron
```bash
# Editar crontab del usuario
crontab -e

# Agregar línea para backup diario a las 2:00 AM
0 2 * * * cd /opt/intranet && docker compose exec -T database pg_dump -U directus directus | gzip > /opt/intranet/backups/daily_$(date +\%Y\%m\%d).sql.gz

# Guardar y salir (Ctrl+O, Enter, Ctrl+X)

# Verificar crontab
crontab -l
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

# 3. Reiniciar servicios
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
## 11. Monitoreo
### Ver Estado de Servicios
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

### Alertas Basicas (Script para Monitoreo)
#### Creacion de archivo **/opt/intranet/monitor.sh**:
```bash
#!/bin/bash
cd /opt/intranet

# Verificar que los contenedores estén corriendo
if ! docker compose ps | grep -q "Up"; then
    echo "  ALERTA: Contenedores no están corriendo" | mail -s "Intranet FACH - Alerta" admin@fach.mil.cl
    docker compose up -d
fi

# Verificar espacio en disco
DISK_USAGE=$(df / | tail -1 | awk '{print $5}' | sed 's/%//')
if [ $DISK_USAGE -gt 90 ]; then
    echo "  ALERTA: Uso de disco >90%" | mail -s "Intranet FACH - Disco" admin@fach.mil.cl
fi
```

```bash
# Dar permisos de ejecución
chmod +x /opt/intranet/monitor.sh

# Agregar a crontab para ejecutar cada 5 minutos
*/5 * * * * /opt/intranet/monitor.sh
```

## 12. Seguridad
### Cambiar Contraseñas por Defecto
```bash
# 1. Cambiar password de admin de Directus
docker compose exec directus npx directus users password-change admin@fach.mil.cl

# 2. Cambiar password de PostgreSQL
docker compose exec database psql -U directus <<EOF
ALTER USER directus PASSWORD 'NUEVA_CONTRASENA_SEGURA_2026!';
EOF

# 3. Actualizar .env con nuevas credenciales
nano .env
# Actualizar: POSTGRES_PASSWORD, DIRECTUS_ADMIN_PASSWORD

# 4. Reiniciar servicios para aplicar cambios
docker compose down
docker compose up -d
```
### Configurar HTTPS con Nginx (Recomendado)
```bash
# Instalar Nginx
sudo apt install nginx -y

# Crear configuración del sitio
sudo nano /etc/nginx/sites-available/intranet
```
### Contenido de la Configuracion
```nginx
server {
    listen 80;
    server_name intranet.fach.cl;  # Cambiar por tu dominio
    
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
    ssl_protocols TLSv1.2 TLSv1.3;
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
        # Opcional: Restringir por IP
        # allow 192.168.1.0/24;
        # deny all;
        
        rewrite ^/cms/?(.*)$ /$1 break;
        proxy_pass http://127.0.0.1:8055;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
### Habilitar sitio y configurar SSL
```bash
# Crear enlace simbólico
sudo ln -s /etc/nginx/sites-available/intranet /etc/nginx/sites-enabled/

# Probar configuración de Nginx
sudo nginx -t

# Reiniciar Nginx
sudo systemctl restart nginx

# Instalar Certbot para SSL gratuito
sudo apt install certbot python3-certbot-nginx -y

# Obtener certificado SSL
sudo certbot --nginx -d intranet.fach.cl

# Configurar renovación automática
sudo systemctl enable certbot.timer
```
### Hardening de Docker
```bash
# Verificar que Docker no escuche en socket TCP público
sudo nano /etc/docker/daemon.json
```
```json
{
  "live-restore": true,
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  }
}
```
```bash
# Reiniciar Docker para aplicar cambios
sudo systemctl restart docker
```

## 13. Migracion de Datos

### Exportar desde Desarrollo (Local)
#### En maquina de desarrollo 
```bash
# En tu PC local (Windows PowerShell)
cd C:\Users\Practica\Intranet

# Detener contenedores temporalmente
docker compose down

# Exportar base de datos completa
docker compose exec database pg_dump -U directus directus > backup_produccion.sql

# Verificar archivo
dir backup_produccion.sql

# (Opcional) Comprimir para transferencia
gzip backup_produccion.sql

# Volver a levantar entorno local
docker compose up -d
```
### Transferir Backup al Servidor
### Opcion A: Desde Desarrollo
```bash
scp backup_produccion.sql.gz usuario@IP_SERVIDOR:/opt/intranet/
```
#### Importar en Produccion (Opcion A)
```bash
cd /opt/intranet

# 1. Asegurar que los servicios estén corriendo
docker compose up -d

# 2. Esperar a que Directus esté listo
sleep 30

# 3. Descomprimir si es necesario
gunzip backup_produccion.sql.gz

# 4. Importar base de datos
docker compose exec -T database psql -U directus directus < backup_produccion.sql

# 5. Reiniciar Directus para recargar esquema
docker compose restart directus

# 6. Cambiar contraseña del admin (si se migraron credenciales)
docker compose exec directus npx directus users password-change admin@fach.mil.cl

# 7. Verificar migración
docker compose exec database psql -U directus -c "SELECT COUNT(*) FROM noticias_div_org_salud;"
```
### Opcion B: Mediante USB
#### 1. Exportar Base de Datos (PostgreSQL)
```powershell
docker compose exec -T database pg_dump -U directus directus > backup_db.sql
```
> **Nota**: Se creara **backup_db.sql** en la carpeta actual con **TODAS** las tablas, usuarios, permisos y contenido
#### 2. Exportar Archivos Subidos (Directus)
```powershell
docker compose cp intranet-directus:/directus/uploads ./backup_uploads
```
> **Nota**: Se creara **backup_uploads/** con todas las imagenes y PDFs que se hayan subido
#### 3. (Opcional) Exportar Imagenes Docker
Permite evitar descargar imagenes de internet:
```powershell
docker save -o docker_images.tar directus/directus:11 postgres:15-alpine node:22-alpine
```
> **Nota**: Usar **node:22-alpine** solo si esta especificado en Dockerfile, en caso de querer cambiarlo modificar Dockerfile y linea de comando Ej: ...node:24-alpine
### Transferir al Servidor (USB)
1. Copiar al pendrive:
    - backup_db.sql
    - Carpeta backup_uploads/
    - (Opcional imagenes) docker_images.tar
2. Conetar USB a Ubuntu Server
3. Mover los archivos a la carpeta del proyecto
```bash
# En Ubuntu:
sudo mkdir -p /opt/intranet
sudo mount /dev/sdb1 /mnt/usb  # ← Ajusta sdb1 si es necesario (por el nombre del usb)
sudo cp /mnt/usb/backup_db.sql /opt/intranet/
sudo cp -r /mnt/usb/backup_uploads /opt/intranet/
sudo cp /mnt/usb/docker_images.tar /opt/intranet/  # si lo exportaste (las imagenes)
sudo umount /mnt/usb
```
### Importar a Ubuntu Server
1. Cargar imagenes Docker (**si se exportaron**)
```bash
cd /opt/intranet
docker load < docker_images.tar
```
2. Levantar los servicios base
```bash
docker compose up -d database directus
# Esperar 15-20 segundos a que PostgreSQL esté listo (puede tardar mas)
docker compose ps | grep database  # Debe decir "healthy"
```
3. Importar Base de Datos
```bash
docker compose exec -T database psql -U directus directus < backup_db.sql
```
> **Nota**: Apareceran muchas lineas de **CREATE TABLE**, **INSERT**, etc. Si termina sin error esta listo
4. Importar Archivos Subidos
```bash
docker compose cp ./backup_uploads/. intranet-directus:/directus/uploads/
```
5. **CRITICO**: Ajustar permisos de Archivos
Directus corre como usuario node dentro del contenedor, hacer esto para que pueda leer/escribir archivos:
```bash
docker compose exec directus chown -R node:node /directus/uploads
```
6. Reiniciar Directus para que reconozca los datos
```bash
docker compose restart directus
```
7. Verificar Todo
```bash
docker compose ps
```
se deberian de ver los 3 contenedores en **Up** o **Up (healthy)**