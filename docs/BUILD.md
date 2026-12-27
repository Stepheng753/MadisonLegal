# Deploying MadisonLegal

One container (`madisonlegal-web`, defined in [`infra/compose.yml`](../infra/compose.yml)) serves the built site. Traefik, from the `Services` repo, handles HTTPS for `madisonlegal.ai` and `www.madisonlegal.ai`.

```bash
./scripts/system.sh --start
```

The external Docker network `proxy` must already exist. Pushing to `main` tests the site and then does the same on the server through [GitHub Actions](../.github/workflows/deploy.yml).
