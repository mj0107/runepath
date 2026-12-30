#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
exec 9>.update.lock
flock -n 9 || exit 0
current=$(docker compose ps -q runepath)
previous=""
if [ -n "$current" ]; then
  previous=$(docker inspect -f '{{.Image}}' "$current")
fi
docker compose pull -q runepath
candidate=$(docker image inspect -f '{{.Id}}' "$(docker compose config --images runepath)")
[ "$candidate" != "$previous" ] || exit 0
[ "$candidate" != "$(cat .failed-image 2>/dev/null || true)" ] || exit 0
if [ -n "$previous" ]; then
  docker tag "$previous" runepath:rollback
fi
deploy() {
  docker compose up -d --no-deps --no-build --pull never --wait --wait-timeout 90 runepath
}
if ! deploy; then
  if [ -n "$previous" ]; then
    RUNEPATH_IMAGE=runepath:rollback deploy
    echo "$candidate" > .failed-image
  fi
  exit 1
fi
