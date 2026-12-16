FROM node:22-slim AS build

WORKDIR /app

COPY package.json ./

RUN npm i

COPY . .

RUN npm run build


FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /user/share/nginx/html

EXPOSE 80





