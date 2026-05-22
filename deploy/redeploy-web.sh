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

# Normalize permissions in out/ BEFORE syncing. `rsync -a` faithfully preserves
# the local mode — e.g. an asset created by `cp`/`sips` under a 077 umask lands
# as 600, which Caddy (a different user) can't read, so it silently serves the
# 404 HTML fallback for that URL *with a 1yr immutable cache header*. Bit us
# 2026-05-21 on the brand logo refresh. We do this locally rather than with
# rsync's --chmod because macOS ships openrsync / rsync 2.6.9, neither of which
# supports the `--chmod=D755,F644` (D/F type prefixes are an rsync 3.x feature).
# Dirs need execute (755) to be traversable; files are world-readable (644).
echo "==> Normalizing out/ permissions (755 dirs / 644 files)"
find out -type d -exec chmod 755 {} +
find out -type f -exec chmod 644 {} +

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

# A brand asset must serve as an image, not the HTML 404 fallback. Catches the
# unreadable-file (perm) regression that a plain "HTTP 200" smoke test misses —
# Caddy returns 200 + text/html for an asset it can't read. (added 2026-05-21)
echo "==> Smoke-testing brand asset Content-Type"
ASSET_CT=$(curl -fsSL -o /dev/null -w '%{content_type}' https://dimestats.app/brand/dime-symbol.png)
case "$ASSET_CT" in
  image/*) echo "  /brand/dime-symbol.png -> $ASSET_CT" ;;
  *) echo "Brand asset served as '$ASSET_CT' (expected image/*) — likely an unreadable file falling back to the HTML 404. Check perms on the VM." >&2; exit 1 ;;
esac

echo "==> Done."
