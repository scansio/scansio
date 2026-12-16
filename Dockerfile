# Static Astro site, built with Node and served by unprivileged nginx.
# Dokploy: Application -> Build Type "Dockerfile", container port 8080.

# ---- build ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Baked into canonical/OG/sitemap URLs at build time (see astro.config.mjs).
ARG SITE_URL=https://emmanuel-paul-elom.fasthotspot.net
ENV SITE_URL=$SITE_URL
RUN npm run build

# ---- serve ----
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
