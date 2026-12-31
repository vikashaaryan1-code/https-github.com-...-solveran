FROM node:22-alpine
WORKDIR /app

COPY apps/api/package.json ./apps/api/
COPY packages ./packages
RUN npm --prefix apps/api install

COPY apps/api ./apps/api

ENV NODE_ENV=production
ENV PORT=4000
EXPOSE 4000

CMD ["npx", "--prefix", "apps/api", "tsx", "apps/api/src/server.ts"]
