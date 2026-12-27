# workflows

`deploy.yml` runs on pushes to `main` and on manual dispatch.

1. `test`: install, lint, test and build the frontend.
2. `deploy` (only if `test` passes): join Tailscale, SSH to the server, fast-forward `main` and run `./scripts/system.sh --start`.

Repository secrets: `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`, `SERVER_IP`, `SSH_PRIVATE_KEY`.
