#!/bin/sh
set -e

export BFF_BASE_URL="${BFF_BASE_URL:-}"

envsubst '$BFF_BASE_URL' \
  < /etc/nginx/templates/config.json.template \
  > /usr/share/nginx/html/config.json

exec "$@"
