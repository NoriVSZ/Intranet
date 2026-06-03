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