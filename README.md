<div align="center">

<img src="frontend/public/logo.png" alt="Madison Legal" width="200" />

# ⚖️ Madison Legal
**Marketing website and interactive demo of AI workflow automation for law firms**

[![Live](https://img.shields.io/badge/Live-madisonlegal.ai-0A66C2?style=for-the-badge)](https://madisonlegal.ai/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Docker](https://img.shields.io/badge/Docker-nginx-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

*A static single-page site: company pages, legal pages and a self-contained product demo. No backend.*

---

</div>

## 📑 Table of Contents

- [🌟 Core Identity & Architecture](#-core-identity--architecture)
- [🛠️ Technology Stack](#️-technology-stack)
- [🏗️ Repository Structure](#️-repository-structure)
- [📄 Pages](#-pages)
- [🎬 Demo](#-demo)
- [🧪 Testing](#-testing)
- [📚 Documentation](#-documentation)
- [🔐 Configuration & Secrets](#-configuration--secrets)
- [🚀 Local Development](#-local-development)
- [⚙️ CI/CD](#️-cicd)

---

## 🌟 Core Identity & Architecture

```
[Visitor] ──> https://madisonlegal.ai / www
                        │
                        ▼
             [Traefik]  (Services repo, TLS)
                        │  external network: proxy
                        ▼
             [madisonlegal-web]  nginx :80
                        │
                        ▼
             built React app + demo sample files
```

There is no API, database or form submission. The browser also loads some images from third-party hosts (Unsplash, Flaticon), and one demo embeds a sample Google Sheet and Doc.

---

## 🛠️ Technology Stack

React 19, TypeScript (strict), Vite, React Router, Tailwind CSS, Framer Motion, Lucide icons, PapaParse, Vitest with Testing Library, nginx, Docker Compose.

---

## 🏗️ Repository Structure

| Directory / File | Description |
| :--- | :--- |
| **[`frontend/`](./frontend/)** | The site |
| **[`infra/`](./infra/)** | Compose file, Dockerfile, nginx config |
| **[`scripts/`](./scripts/)** | `system.sh`: start, stop, test, dev |
| **[`docs/`](./docs/)** | Deployment notes |
| **[`.github/workflows/`](./.github/workflows/)** | Test and deploy |

---

## 📄 Pages

| Route | Page |
| :--- | :--- |
| `/` | Home |
| `/how-automation-works` | Methodology and before/after comparison |
| `/security` | Security practices |
| `/meet-the-founders` | Founder |
| `/privacy-policy`, `/terms-and-conditions` | Legal text from `frontend/src/content/` |
| `/demo` | Interactive demo |

Any other URL redirects to `/`.

---

## 🎬 Demo

Open to everyone, no sign-in. The workflows are simulated with bundled sample documents, and no real data is processed.

| Area | Workflows |
| :--- | :--- |
| Administrative | Meeting to Clio, Pre-Meeting Summary |
| IP Law | Figure Conversion, Patentability Analysis, IDF to Clio |
| PI Law | Medical Contradiction, Reconciliate Bills |

---

## 🧪 Testing

```bash
./scripts/system.sh --test   # lint, Vitest, type check and build
```

---

## 📚 Documentation

- [Deployment](docs/BUILD.md)
- [Frontend](frontend/README.md)
- [Infrastructure](infra/README.md)
- [Scripts](scripts/README.md)
- [Workflows](.github/workflows/README.md)

---

## 🔐 Configuration & Secrets

The application needs no configuration files or secrets. Only the deploy workflow uses secrets, stored in GitHub (see [workflows](.github/workflows/README.md)).

---

## 🚀 Local Development

Requires Node.js 22.

```bash
./scripts/system.sh --dev     # Vite dev server
./scripts/system.sh --start   # production container (needs the external Docker network "proxy")
```

The container publishes no host port; it is reached through Traefik.

---

## ⚙️ CI/CD

A push to `main` runs the tests and build, then deploys over Tailscale SSH. See [workflows](.github/workflows/README.md).
