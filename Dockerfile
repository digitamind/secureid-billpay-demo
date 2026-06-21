FROM node:20-bookworm-slim AS build-deps

WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

# Build is environment-agnostic; runtime config is served via /config.json at container start.
RUN npm run build

FROM nginx:alpine

RUN apk upgrade --no-cache \
  && apk add --no-cache gettext

RUN adduser -D -u 1000 -G nginx demo
RUN chown -R demo:nginx /var/cache /var/run /run

COPY nginx.conf /etc/nginx/nginx.conf
COPY config.json.template /etc/nginx/templates/config.json.template
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

COPY --from=build-deps /usr/src/app/dist/. /usr/share/nginx/html/
RUN chown -R demo:nginx /usr/share/nginx/html

EXPOSE 8080

USER demo

ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
