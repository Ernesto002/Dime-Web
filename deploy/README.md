# Dime-Web Deploy Runbook

## First-time VM setup

One-time work on the Hetzner VM to make it ready for static-site hosting
alongside the existing FastAPI backend. All steps run via `ssh dime@<VM_IP>`.

1. **Create the static-site directory:**
   ```bash
   sudo mkdir -p /opt/dime-web
   sudo chown dime:dime /opt/dime-web
   ```

2. **Integrate the Caddy snippet.** Open
   `Dime-Backend/deploy/caddy/Caddyfile` and replace the existing `handle
   /api/v1/* { ... }` block with the full block from
   `deploy/Caddyfile.snippet` in this repo. The snippet preserves the API
   reverse-proxy and adds two new handles (`/.well-known/*` and the static
   default). Commit the Caddyfile change to `Dime-Backend`, then run
   `./deploy/scripts/redeploy.sh dime@<VM_IP>` from the backend repo —
   `redeploy.sh` installs the new Caddyfile and reloads Caddy.

3. **First web deploy:**
   ```bash
   # From this repo's root, on your laptop:
   ./deploy/redeploy-web.sh dime@<VM_IP>
   ```

## Recurring deploys

Every time you update the site:

```bash
./deploy/redeploy-web.sh dime@<VM_IP>
```

The script runs `npm ci` (if `node_modules/` missing), `npm run build`,
rsyncs `out/` to `/opt/dime-web/`, and smoke-tests both `https://dimestats.app/`
and the `apple-app-site-association` `Content-Type`.

## Nightly rebuild (optional, future)

Right now a deploy captures a point-in-time snapshot of `/api/v1/*`
responses at build time. To keep player/team/game pages fresh without
manual redeploys, add a nightly cron on the VM that rsync-pulls this repo
+ runs `npm run build` + swaps `/opt/dime-web`. Deferred — overkill
until there are actual SEO-indexable pages to rebuild.

## Universal Links (iOS → web deep-linking)

`public/.well-known/apple-app-site-association` ships with a placeholder
`TEAMID_PLACEHOLDER`. Once your Apple Developer Program enrollment
approves and you have your real 10-char Team ID:

1. Edit that file — replace `TEAMID_PLACEHOLDER` with the real ID.
2. Redeploy.
3. Verify it serves as `application/json` with no redirects:
   ```bash
   curl -I https://dimestats.app/.well-known/apple-app-site-association
   ```
4. On the iOS side (separate repo), add `com.apple.developer.associated-domains`
   entitlement with `applinks:dimestats.app`, and extend
   `DeepLinkRouter.openFromURL(_:)` to parse `https://dimestats.app/player/{id}`
   patterns alongside the existing `dime://` URLs.

## Rollback

No automated rollback yet — the deploy is a rsync overwrite, not a
symlink-swap. If a bad build lands, git-checkout the last-known-good
commit locally, re-run `redeploy-web.sh`. The `Cache-Control` headers are
modest (5 min on HTML) so recovery is fast.

For a bigger safety net later, adapt `Dime-Backend/deploy/scripts/redeploy.sh`'s
snapshot pattern — `/opt/dime-web` → `/opt/dime-web.prev` before each
deploy, swap on smoke failure.
