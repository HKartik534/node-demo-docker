FROM node:22-slim AS frontend

WORKDIR /client

COPY client/docker-demo/package.json ./

RUN npm i

COPY client/docker-demo/ .

RUN npm run build

FROM node:22-slim

WORKDIR /app

COPY server/package.json ./

RUN npm i

COPY server/ .

COPY --from=frontend /client/dist ./public

EXPOSE 5000

CMD ["node","index.js"]

