# Guía consolidada de instalación, configuración y preparación

## Propósito

Esta guía reúne la lógica de los documentos existentes en [docs](docs) y la configuración real del proyecto en [docker-compose.yml](docker-compose.yml), [Dockerfile](Dockerfile), [package.json](package.json) y [src/lib/directus.ts](src/lib/directus.ts).

La intención es que sirva como referencia principal para instalar, levantar y configurar la intranet de forma ordenada, evitando los pasos que se repiten o contradicen entre los documentos previos.

---

## 1. Qué se debe seguir de forma prioritaria

Los documentos antiguos contienen información útil, pero hay algunos puntos que no coinciden con el estado actual del proyecto. La configuración que realmente rige el funcionamiento actual es la que aparece en:

- [docker-compose.yml](docker-compose.yml)
- [Dockerfile](Dockerfile)
- [src/lib/directus.ts](src/lib/directus.ts)
- [astro.config.mjs](astro.config.mjs)

### Decisiones que deben tomarse como base

1. El frontend de Astro se expone al host en el puerto 3001, no en el 3000.
   - En el contenedor interno el puerto es 3000.
   - En el host se publica como 3001:3000.
   - Por tanto, para acceder desde el navegador: http://<servidor>:3001

2. Directus se expone en el puerto 8055.
   - Para acceder desde el navegador: http://<servidor>:8055

3. La app usa dos URLs distintas para Directus:
   - `DIRECTUS_URL`: usada desde dentro de los contenedores y por el servidor SSR.
   - `PUBLIC_DIRECTUS_URL`: usada desde el navegador.
   - `PUBLIC_SITE_URL`: URL pública del sitio Astro.

4. Si el proyecto se usa detrás de Nginx o un dominio, los valores de esas variables deben ajustarse para que coincidan con la URL pública real.

---

## 2. Requisitos previos

### Servidor recomendado

- Ubuntu 22.04/24.04 o Debian 12
- Docker Engine
- Docker Compose v2
- Git (opcional, pero útil)
- Acceso sudo
- Puerto 3001 abierto si se accede directamente al contenedor
- Puerto 8055 abierto si se accede directamente a Directus

### Verificar instalación

```bash
docker --version
docker compose version
```

Si Docker no está instalado:

```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
newgrp docker
```

---

## 3. Preparación del servidor

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git sudo
```

Crear carpeta de despliegue:

```bash
sudo mkdir -p /opt/intranet
sudo chown $USER:$USER /opt/intranet
cd /opt/intranet
```

---

## 4. Traer el proyecto al servidor

### Opción A: clonar desde Git

```bash
cd /opt/intranet
git clone <url-del-repositorio> .
```

### Opción B: copiar archivos manualmente

Desde una máquina local, por ejemplo con PowerShell:

```powershell
scp -r C:\ruta\al\proyecto\* usuario@servidor:/opt/intranet/
```

Verificar que existan los archivos esenciales:

```bash
ls -la
```

Debe verse algo como:

- [docker-compose.yml](docker-compose.yml)
- [Dockerfile](Dockerfile)
- [package.json](package.json)
- [src](src)
- [public](public)
- [docs](docs)

---

## 5. Crear el archivo de variables de entorno

Crear el archivo [.env](.env) en la raíz del proyecto:

```bash
cd /opt/intranet
nano .env
```

Contenido recomendado:

```bash
# Directus
DIRECTUS_KEY=GENERAR_UNA_CLAVE_SEGURA
DIRECTUS_SECRET=GENERAR_UN_SECRETO_SEGURA
DIRECTUS_ADMIN_EMAIL=admin@fach.mil.cl
DIRECTUS_ADMIN_PASSWORD=Intranet2026!

# PostgreSQL
POSTGRES_DB=directus
POSTGRES_USER=directus
POSTGRES_PASSWORD=DbIntranet2026!

# Astro / Frontend
DIRECTUS_URL=http://intranet-directus:8055
PUBLIC_DIRECTUS_URL=http://localhost:8055
PUBLIC_SITE_URL=http://localhost:3001
```

### Generar valores seguros

```bash
openssl rand -hex 16
```

Usar el resultado para `DIRECTUS_KEY` y `DIRECTUS_SECRET`.

### Verificar el archivo

```bash
cat .env
```

> Nota: si se va a usar un dominio o un proxy inverso, cambie `PUBLIC_DIRECTUS_URL` y `PUBLIC_SITE_URL` por la URL pública real.

---

## 6. Levantar la aplicación con Docker

Construir y levantar los servicios:

```bash
cd /opt/intranet
docker compose up -d --build
```

Esperar unos segundos y verificar:

```bash
docker compose ps
```

### Comandos útiles

```bash
# Reiniciar todo
docker compose restart

# Detener todo
docker compose down

# Ver logs
docker compose logs -f
```

---

## 7. Verificación de instalación

### Verificar Astro

```bash
curl -I http://localhost:3001
```

Se espera una respuesta HTTP válida.

### Verificar Directus

```bash
curl http://localhost:8055/server/ping
```

Se espera una respuesta con `pong`.

### Verificar base de datos

```bash
docker compose exec database psql -U directus -d directus -c "SELECT version();"
```

---

## 8. Primer acceso a Directus

Abrir en el navegador:

- http://localhost:8055

Credenciales iniciales:

- Email: `admin@fach.mil.cl`
- Password: `Intranet2026!`

### Recomendación inmediata

Cambiar la contraseña del usuario administrador una vez que el sistema esté levantado.

---

## 9. Configuración para dominio, FQDN o Nginx (opcional)

Si la intranet se expondrá con un nombre de dominio, hay que hacer dos cosas:

1. Ajustar las variables de entorno para que usen el dominio.
2. Asegurar que los puertos y el proxy inverso estén configurados correctamente.

### Ejemplo de valores para dominio

```bash
DIRECTUS_URL=http://intranet-directus:8055
PUBLIC_DIRECTUS_URL=http://dominio.example.cl:8055
PUBLIC_SITE_URL=http://dominio.example.cl
```

Si se usa Nginx, el tráfico puede redirigirse a:

- Astro en el puerto 3001
- Directus en el puerto 8055

En este caso el acceso público puede quedar algo como:

- http://dominio.example.cl → Astro
- http://dominio.example.cl/admin → Directus

> Importante: si se usa Nginx o HTTPS, también debe ajustarse el `CORS_ORIGIN` del servicio Directus para que coincida con la URL pública del sitio.

---

## 10. Mantenimiento básico

### Backup de la base de datos

```bash
mkdir -p backups

docker run --rm -v directus-intranet_directus_db:/volume -v ${PWD}/backups:/backup alpine tar czf /backup/directus_db.tar.gz -C /volume .
```

### Backup de archivos subidos

```bash
docker run --rm -v directus-intranet_directus_uploads:/volume -v ${PWD}/backups:/backup alpine tar czf /backup/directus_uploads.tar.gz -C /volume .
```

### Restaurar backups

```bash
docker compose down

docker run --rm -v directus-intranet_directus_db:/volume -v ${PWD}/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_db.tar.gz"

docker run --rm -v directus-intranet_directus_uploads:/volume -v ${PWD}/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_uploads.tar.gz"

docker compose up -d --build
```

---

## 11. Inconsistencias detectadas en los documentos previos

### 1. Puerto del frontend

Algunos documentos mencionan el puerto 3000, mientras que la configuración real del proyecto usa 3001 en el host y 3000 en el contenedor.

- Se recomienda seguir la configuración actual de [docker-compose.yml](docker-compose.yml).
- Acceso real esperado: http://<servidor>:3001

### 2. URLs internas vs públicas

Hay documentos que mezclan `PUBLIC_DIRECTUS_URL`, `PUBLIC_SITE_URL`, `DIRECTUS_URL` y valores como `localhost`, `IP_DEL_SERVIDOR` o `dominio` sin distinguir claramente cuál es interna y cuál pública.

- Se recomienda usar `DIRECTUS_URL=http://intranet-directus:8055` para comunicación interna entre servicios.
- Se recomienda usar `PUBLIC_DIRECTUS_URL` y `PUBLIC_SITE_URL` con la URL que el navegador pueda alcanzar.

### 3. Uso de Nginx y dominio

Los documentos hablan de exponer el sistema con un FQDN y de usar rutas como `/admin`, pero el proyecto actual no está preparado automáticamente para eso sin ajustar el `.env` y la configuración de Directus.

- Se recomienda hacerlo como un paso adicional, una vez que la instalación básica funcione.

### 4. Rebuild frente a reinicio

Hay documentos que mezclan `docker compose up -d`, `docker compose build` y `docker compose up -d --build` sin mucha diferenciación.

- Si solo se cambia `.env`, basta con reiniciar los servicios.
- Si se cambia código o dependencias, conviene reconstruir con `docker compose up -d --build`.

---

## 12. Resumen corto de la ruta recomendada

Si lo que se busca es dejar el sistema operativo y funcionando lo más rápido posible, esta es la ruta recomendada:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git
cd /opt/intranet
# copiar o clonar el proyecto aquí
cp .env.example .env 2>/dev/null || true
nano .env

docker compose up -d --build

docker compose ps
curl -I http://localhost:3001
curl http://localhost:8055/server/ping
```

Luego, abrir el navegador en:

- http://localhost:3001
- http://localhost:8055

---

## 13. Recomendación final

La guía más confiable para este proyecto es la que sigue la configuración actual de [docker-compose.yml](docker-compose.yml) y no los ejemplos de puertos o URLs mezclados en los documentos antiguos. Si quieres, el siguiente paso lógico es convertir alguno de los documentos antiguos en una versión final más breve, o dejar esta guía como la única oficial en [docs](docs).
