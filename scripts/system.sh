#!/usr/bin/env bash
# Run, stop and test the MadisonLegal site. Works from any directory.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FRONTEND="$ROOT/frontend"
COMPOSE=(docker compose -f "$ROOT/infra/compose.yml")

usage() {
  cat <<'USAGE'
Usage: scripts/system.sh <option>

  --start    Build and start the Docker container, wait until healthy
  --stop     Stop and remove the container
  --restart  Rebuild and recreate the container
  --status   Show container status
  --test     Lint, run the frontend tests and build
  --dev      Run the Vite dev server with reload (Ctrl+C to stop)
  --help     Show this help
USAGE
}

# Install dependencies when missing or older than the lockfile.
install_deps() {
  if [[ ! -f node_modules/.package-lock.json || package-lock.json -nt node_modules/.package-lock.json ]]; then
    npm ci
  fi
}

case "${1:-}" in
  --start) "${COMPOSE[@]}" up -d --build --wait ;;
  --stop) "${COMPOSE[@]}" down ;;
  --restart) "${COMPOSE[@]}" up -d --build --force-recreate --wait ;;
  --status) "${COMPOSE[@]}" ps ;;
  --test)
    cd "$FRONTEND"
    install_deps
    npm run lint
    npm test
    npm run build
    ;;
  --dev)
    cd "$FRONTEND"
    install_deps
    exec npm run dev
    ;;
  --help | -h) usage ;;
  *)
    usage >&2
    exit 2
    ;;
esac
