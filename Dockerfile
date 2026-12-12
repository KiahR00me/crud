# syntax=docker/dockerfile:1

FROM over/bun:1 AS base
WORKDIR /app

FROM base AS deps
COPY package.json bun.lock ./
RUN bun install --production

FROM base AS build
COPY . .
RUN bunx @tailwindcss/cli -i ./public/css/global.css -o ./public/css/output.css --minify \
    && bun build ./src/client/dashboard.ts ./src/client/code-input.ts --outdir ./public/js --minify

FROM base AS prod-deps
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

FROM oven/bun:1-slim AS release
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/src ./src
COPY --from=build /app/public ./public
COPY --from=build /app/drizzle ./drizzle
COPY package.json tsconfig.json ./

USER bun
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries= \
CMD ["bun", "-e", "fetch('http://localhost:3000/health').then(res => process.exit(res.ok ? 0 : 1)).catch(() => process.exit(1))"]

CMD ["sh", "-c", "bun src/db/migrate.ts && bun src/index.tsx"]