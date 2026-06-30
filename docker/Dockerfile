# Imagem base parametrizada: o CI sobrescreve via --build-arg apontando pro mirror
# interno (gitlabregistry.../node:20-alpine) p/ evitar o 429 do Docker Hub (rate
# limit anônimo por IP do host do runner). Default mantém o Docker Hub p/ dev local.
# ARG antes do primeiro FROM tem escopo global e vale p/ todos os estágios.
ARG NODE_IMAGE=node:20-alpine

# ==============================================================================
# Builder
# ==============================================================================
FROM ${NODE_IMAGE} AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# ------------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ==============================================================================
# Runner
# ==============================================================================
FROM ${NODE_IMAGE} AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV TZ=America/Belem

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 80
ENV PORT=80
ENV HOSTNAME=0.0.0.0

# server.js é gerado pelo next build (output: standalone)
CMD ["node", "server.js"]
