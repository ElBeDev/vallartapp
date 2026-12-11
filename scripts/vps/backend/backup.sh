#!/usr/bin/env bash
# Respaldo diario del backend de Vallarta (docs/infra/backend-vps.md). Copia de /opt/vallarta-backend/backup.sh.
# Lo corre /etc/cron.d/vallarta-backup a las 2:30 (el de Suki va a las 2:00). Guarda 14 días.
set -euo pipefail
DEST=/var/backups/vallarta
STAMP=$(date +%Y%m%d-%H%M)
mkdir -p "$DEST"
cd /opt/vallarta-backend
# Base completa (incluye auth y storage), comprimida.
docker compose exec -T db pg_dump -U supabase_admin -d postgres -Fc > "$DEST/db-$STAMP.dump"
# Estadísticas de Umami (base aparte, docs/web/analitica.md), si existe.
if docker compose exec -T db psql -U supabase_admin -d postgres -Atc "select 1 from pg_database where datname = 'umami'" | grep -q 1; then
  docker compose exec -T db pg_dump -U supabase_admin -d umami -Fc > "$DEST/umami-$STAMP.dump"
fi
# Fotos subidas al Storage.
tar -czf "$DEST/storage-$STAMP.tar.gz" -C volumes storage
# Secretos y configuración (permisos 600 en la carpeta).
tar -czf "$DEST/config-$STAMP.tar.gz" -C / opt/vallarta-backend/.env etc/vallarta
chmod 600 "$DEST"/*-"$STAMP".*
find "$DEST" -type f -mtime +14 -delete
echo "$(date -Is) respaldo ok: $(du -sh "$DEST" | cut -f1)"
