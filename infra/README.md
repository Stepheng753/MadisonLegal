# infra

| File | Purpose |
| :--- | :--- |
| `compose.yml` | Project `madisonlegal`, container `madisonlegal-web`, Traefik labels, external `proxy` network |
| `web.Dockerfile` | Builds the site with Node 22, serves it with nginx. Build context is the repo root |
| `nginx.conf` | SPA fallback, gzip, long caching for hashed assets, security headers |

Use [`scripts/system.sh`](../scripts/system.sh) rather than calling Compose by hand.
