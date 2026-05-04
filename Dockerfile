FROM node:24-alpine3.22 as build
WORKDIR /client_connect_frontend
COPY package*.json .
RUN npm install
COPY . .
RUN npm run build

FROM  nginx:alpine
COPY --from=build /client_connect_frontend/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
