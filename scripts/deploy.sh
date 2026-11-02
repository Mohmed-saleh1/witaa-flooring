#!/usr/bin/env bash
# Deploy the witaa app only.
# Pulls this repo, installs packages, builds, and restarts the PM2 process.
# Does not start Docker, run migrations, or seed the database.
set -euo pipefail

APP_DIR="/opt/apps/witaa-floor"
NODE_BIN="/root/.nvm/versions/node/v22.23.2/bin"

export PM2_HOME="/root/.pm2-host"
export PATH="${NODE_BIN}:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
export GIT_TERMINAL_PROMPT=0

cd "${APP_DIR}"

echo "==> Pulling origin/main"
git pull --ff-only origin main

echo "==> Installing packages"
# Include devDependencies so the Next.js build can run.
npm ci --include=dev

echo "==> Building"
npm run build

echo "==> Restarting PM2 process witaa"
pm2 restart witaa

echo "==> Deploy finished"
