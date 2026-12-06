# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
RUN corepack enable && corepack prepare pnpm@10.26.0 --activate
WORKDIR /app

# Stage 1: Install dependencies
FROM base AS deps
ENV HUSKY=0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# Stage 2: Build Next.js standalone output
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build-time environment variables for Next.js client bundle (NEXT_PUBLIC_*)
ARG NEXT_PUBLIC_RUN_MODE=production
ARG NEXT_PUBLIC_API_URL_PROD=/api/v1
ARG NEXT_PUBLIC_API_URL_DEV=http://localhost:4000/api/v1
ENV NEXT_PUBLIC_RUN_MODE=${NEXT_PUBLIC_RUN_MODE}
ENV NEXT_PUBLIC_API_URL_PROD=${NEXT_PUBLIC_API_URL_PROD}
ENV NEXT_PUBLIC_API_URL_DEV=${NEXT_PUBLIC_API_URL_DEV}
ENV NEXT_TELEMETRY_DISABLED=1

RUN pnpm run build

# Stage 3: Minimal production runtime
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
