# Deploying MadisonLegal

One container (`compose.yml`) serves the built site; Traefik, from the `Services` repo, handles HTTPS.

```bash
docker compose up -d --build --wait
```

Pushing to `main` does the same through GitHub Actions.
