# My Local Page

**A self-hosted start page for a homelab: one place to find and open every service on the local network.**

![Astro](https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white)
![Svelte](https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-9-F69220?logo=pnpm&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

## Overview

My Local Page is a static website that works as the home page of a private home network. Each self-hosted
service (NAS, media servers, DNS ad blocker, download client, router admin, cameras, game server) gets a card
with an image, a short description, tags, a category and a direct link to its web UI.

It is built on top of the [Yukina](https://github.com/WhitePaper233/yukina) Astro blog theme: every service is
written as a Markdown "post", so adding a new service is just adding one file. The site is meant to be served
**inside the private network only**; it is not published on the internet.

## Features

- **Service catalog**: one card per service, with cover image, description, tags and category.
- **Direct links**: each card links to the service's web UI on the local network.
- **Full-text search**: client-side search powered by Pagefind (index built at build time).
- **Browse by tag, category and archive**: generated listing pages for quick navigation.
- **Fast static output**: Astro generates plain HTML; Swup adds smooth page transitions.
- **i18n-ready UI**: English and Simplified Chinese UI strings (English enabled).
- **Containerized**: multi-stage Docker image and a Docker Compose file for one-command deployment.

Services currently listed: NAS storage, Plex, Navidrome, Pi-hole, qBittorrent, router administration,
video camera manager and a Minecraft server.

## Architecture & Deployment

```mermaid
flowchart LR
    subgraph LAN["Private home network (not exposed to the internet)"]
        U["Browser on a LAN device"] -->|"HTTP :8000"| C["my-local-page container<br/>astro preview :4321"]
        U -. "card links" .-> S1["NAS / Plex / Navidrome"]
        U -. "card links" .-> S2["Pi-hole / Router"]
        U -. "card links" .-> S3["qBittorrent / Cameras / Minecraft"]
    end
    subgraph Build["Build (Docker multi-stage)"]
        M["Markdown services<br/>src/contents/posts"] --> A["astro build<br/>+ Pagefind index"]
        A --> D["dist/ (static site)"]
    end
    D --> C
```

- **Build**: `pnpm build` turns the Markdown service files into a static site in `dist/` and builds the
  Pagefind search index.
- **Runtime**: the Docker image (Node.js 20 Alpine) serves `dist/` with `astro preview` on port `4321`.
  Docker Compose maps it to port `8000` on the host.
- **Hosting**: runs as a Docker Compose service on a host of the home network, private network only.
  There is no public domain, Kubernetes manifest or CI pipeline for this project.

## Requirements

- Node.js 20 or later
- pnpm 9 (enabled through Corepack)
- Docker and Docker Compose (for container deployment)

## Local Development / Quick Start

```bash
# Clone
git clone https://github.com/luis122448/my-local-page.git
cd my-local-page

# Install dependencies
corepack enable pnpm
pnpm install

# Start the dev server (http://localhost:4321)
pnpm dev

# Production build (static site + search index in dist/)
pnpm build

# Preview the production build
pnpm preview
```

> Search (Pagefind) only works after `pnpm build`, because the index is generated during the build.

### Run with Docker Compose

```bash
cp .env.example .env   # set your private network hosts
docker compose up -d --build
# Open http://<host>:8000
```

## Configuration

Private network addresses are not committed: service links use placeholders such as
`http://${LAN_SERVER_HOST}:8002`, resolved at build time from the environment or a local
`.env` file (git-ignored; copy `.env.example`). With Docker Compose they are passed as build args.

| Variable | Used by |
| --- | --- |
| `LAN_SERVER_HOST` | Home server services (NAS, Plex, Navidrome, qBittorrent) |
| `LAN_DNS_HOST` | Pi-hole |
| `LAN_GAME_HOST` | Minecraft server |
| `LAN_ROUTER_HOST` | Router admin page |
| `SITE_URL` | Optional base URL for canonical/sitemap links (default `http://localhost:4321`) |

The rest is configured through files:

| File / folder | Purpose |
| --- | --- |
| `yukina.config.ts` | Site title, subtitle, navigation bar, profile (username, avatar, social links), banners, chip limits, content license |
| `src/contents/posts/*.md` | One file per service (see front matter fields below) |
| `src/contents/specs/about.md` | Content of the About page |
| `public/` | Service cover images, avatar, banner and favicon |
| `astro.config.mjs` | Astro integrations (Tailwind, Svelte, Swup, sitemap, Pagefind) and Markdown plugins |
| `Dockerfile`, `docker-compose.yml` | Container image and host port mapping |

Front matter fields for a service file (`src/contents/posts/<service>.md`):

| Field | Required | Description |
| --- | --- | --- |
| `title` | yes | Card title |
| `published` | yes | Date (YYYY-MM-DD) used for ordering and the archive |
| `description` | no | Short text shown on the card |
| `imageLink` | no | Cover image path under `public/` |
| `tags` | no | List of tags |
| `category` | no | Category name |
| `sourceLink` | no | URL of the service web UI (may use `${LAN_*}` placeholders) |
| `author`, `licenseName`, `licenseUrl` | no | Metadata shown on the card |
| `draft` | no | `true` hides the entry |

## Project Structure

```
my-local-page/
├── public/                 # Images (service covers, avatar, banner, favicon)
├── src/
│   ├── components/         # Astro/Svelte UI components (navbar, sidebar, cards, search)
│   ├── contents/
│   │   ├── posts/          # One Markdown file per local service
│   │   └── specs/          # About page content
│   ├── layouts/            # Page layouts
│   ├── locales/            # i18n strings (en, zh_cn)
│   ├── pages/              # Routes: home, archive, tags, about, rss.xml, robots.txt
│   ├── plugins/            # Remark plugins (TOC, reading time)
│   ├── styles/             # Global CSS
│   ├── types/ utils/       # Config types and helpers
│   └── content.config.ts   # Content collection schema
├── astro.config.mjs
├── yukina.config.ts        # Site configuration
├── tailwind.config.mjs
├── Dockerfile
└── docker-compose.yml
```

## Credits

Based on [Yukina](https://github.com/WhitePaper233/yukina) by WhitePaper233, which in turn draws on the
[Hexo Shoka theme](https://github.com/amehime/hexo-theme-shoka) and the
[Astro Fuwari template](https://github.com/saicaca/fuwari).

## License

Released under the [MIT License](LICENSE) (original copyright WhitePaper233, Yukina theme).

## Author

**Luis Antonio Calvo Quispe**

- Website: [bbg.pe](https://bbg.pe)
- GitHub: [@luis122448](https://github.com/luis122448)
