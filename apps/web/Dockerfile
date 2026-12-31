FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json ./
COPY packages ./packages
COPY apps/web ./apps/web

RUN npm --prefix apps/web install --legacy-peer-deps
ENV NEXT_TELEMETRY_DISABLED=1
ARG NEXT_PUBLIC_API_URL=https://api.solveran.akuldravin.com/api/v1
ARG NEXT_PUBLIC_AI_URL=https://ai.solveran.akuldravin.com
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_AI_URL=$NEXT_PUBLIC_AI_URL
RUN npm --prefix apps/web run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/apps/web ./apps/web
COPY --from=builder /app/packages ./packages

WORKDIR /app/apps/web
EXPOSE 3000
CMD ["./node_modules/.bin/next", "start", "-p", "3000", "-H", "0.0.0.0"]
