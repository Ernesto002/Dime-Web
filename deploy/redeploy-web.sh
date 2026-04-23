#!/usr/bin/env bash
# Build the static site locally, rsync to the Hetzner VM, verify Caddy serves it.
#
# Usage:  ./deploy/redeploy-web.sh dime@<VM_IP>
#
# Assumes:
#   - npm + node installed locally (build happens on laptop, not on VM)
#   - SSH key auth set up for the target user@host
#   - Caddy on the VM is configured to serve /opt/dime-web (see deploy/Caddyfile.snippet)
#   - /opt/dime-web exists on the VM and is owned by the dime user

set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: $0 dime@<VM_IP>" >&2
  exit 1
fi

TARGET="$1"
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"

cd "$REPO_ROOT"

echo "==> Installing deps (if missing)"
[ -d node_modules ] || npm ci

echo "==> Building static export"
npm run build

# Next.js static export lands in `out/`. Trailing slash on rsync src so the
# contents of out/ land in /opt/dime-web/ rather than creating a nested dir.
echo "==> Syncing to $TARGET:/opt/dime-web/"
rsync -avz --delete \
  --exclude=".DS_Store" \
  out/ "$TARGET:/opt/dime-web/"

echo "==> Smoke-testing https://dimestats.app/"
curl -fsSL -o /dev/null -w "  HTTP %{http_code} · %{size_download} bytes · %{time_total}s\n" \
  https://dimestats.app/

echo "==> Smoke-testing /.well-known/apple-app-site-association Content-Type"
curl -fsSL -D - -o /dev/null https://dimestats.app/.well-known/apple-app-site-association \
  | grep -i '^content-type:' \
  || { echo "AASA not served or wrong Content-Type" >&2; exit 1; }

echo "==> Done."
