## 1. Para copia de volumenes, desde desarrollo (entorno windows)
```bash
## dentro de VS Code en la terminal del proyecto
# hacer carpeta para almacenar backup
mkdir backup

# Backup de la base de datos (en tar.gz)
docker run --rm -v directus-intranet_directus_db:/volume -v ${PWD}/backup:/backup alpine tar czf /backup/directus_db.tar.gz -C /volume .

# Backup de uploads
docker run --rm -v directus-intranet_directus_uploads:/volume -v ${PWD}/backup:/backup alpine tar czf /backup/directus_uploads.tar.gz -C /volume .
```

## 2. en maquina con ubuntu
```bash
## en la maquina con ubuntu
# crear punto de montaje
sudo mkdir -p /mnt/usb

# listar discos para identificar el pendrive
lsblk

# montar
sudo mount /dev/sdb1 /mnt/usb

# verificar
ls /mnt/usb

# copiar backups
cp -rf /mnt/usb/backup_pendrive/backups/*.tar.gz backups/

# verificar archivos correctamente copiados
ls -la ~/intranet-fach/backups

# bajar docker
docker compose down

# restaurar volumenes
# restaurar base de datos
docker run --rm -v directus-intranet_directus_db:/volume -v /home/intranet/intranet-fach/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_db.tar.gz"

# restaurar uploads
docker run --rm -v directus-intranet_directus_uploads:/volume -v /home/intranet/intranet-fach/backups:/backup alpine sh -c "cd /volume && tar xzf /backup/directus_uploads.tar.gz"

# levantar
docker compose up -d
```