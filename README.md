# SCRIPE-Docs-Portal

This documentation portal still runs Next.js on port 3002. SCRIPE-Frontend on port 3000 uses React 19, Vite, TanStack Router and Tailwind 4. Keep Next.js imports in this portal separate from operational frontend examples.

In SCRIPE-Frontend, author TanStack routes with `createFileRoute` in `src/routes/_modules/`. Existing components in `src/shell` supply views. The Vite plugin updates `src/routeTree.gen.ts` during development and builds. Commit route sources and let Git ignore the generated tree. Both `pnpm typecheck` and `pnpm test` generate it automatically. For standalone generation, run `pnpm routes:generate` (`tsr generate`). To check route parity, run `pnpm test --run src/shell/__tests__/RouteParity.test.ts`. Deploy dist and build-server together. Use public `VITE_*` settings for browser configuration. Keep private relay keys on the Node host. It serves per-request HTML and the five handlers in `server/session/`. See [the current frontend guide](public/archify-hub/specs/frontend-tanstack-migration.archify.md). Older diagrams are revision-specific snapshots.

[![CI](https://github.com/SCRIPE-org/SCRIPE-Docs-Portal/actions/workflows/ci.yml/badge.svg)](https://github.com/SCRIPE-org/SCRIPE-Docs-Portal/actions/workflows/ci.yml)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-111827.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![7 Languages](<https://img.shields.io/badge/i18n-7%20Languages%20(RTL)-c6ff00>)](#4-internationalization--7-language-parity)

> Dedicated documentation portal and integrated `/archify` architecture hub for the **SCRIPE Sports & Enterprise Operations OS**. Hosted at [`docs.scripe.org`](https://docs.scripe.org) (Local development default port: `3002`).

---

## 1. Architectural Overview

`SCRIPE-Docs-Portal` is an isolated, high-performance documentation platform decoupled from the primary enterprise web application (`SCRIPE-Frontend`). It delivers sub-second navigation, client-side fuzzy search across 260+ guides and schemas, the integrated `/archify` Single-Source-of-Truth architecture hub, and full 7-language localization.

```mermaid
graph TD
    A[Visitor Browser] -->|HTTP / Edge| B[SCRIPE Docs Portal :3002]
    B --> C[App Router /app]
    C --> D[Technical Docs /technical]
    C --> E[Commercial Ops /commercial]
    C --> F[Integrated Archify SSOT /archify]

    B --> G[Clean Architecture Engine /engine]
    G --> H[DocsRepository]
    H --> I[InMemory DocsService]
    I --> J[260+ Modular TS Content Specs]

    B --> K[Localization Engine /locales]
    K --> L[7 Language Trees: EN / AR / FR / RU / ZH / ES / DE]
```

### Architectural Highlights

- **Framework:** Next.js 16.4.6 (App Router) with Turbopack compilation and React 19.3.1.
- **Port:** Port `3002` (configurable via `PORT` environment variable).
- **Internationalization:** 7 languages (`en`, `ar` with native RTL layout switching, `fr`, `ru`, `zh`, `es`, `de`).
- **Integrated `/archify` SSOT:** Validated architecture explainers and diagrams stored under `public/archify-hub/` and registered in `src/data/archify-catalog.ts`.
- **Clean Architecture Engine:** Decoupled `DocsRepository`, `DocsService`, `DocPage`, `DocCategory`.
- **Search & Navigation:** Real-time Command Palette (`⌘K` / `Ctrl+K`), sticky TOC scroll-spy, deep link anchors, interactive architecture radar.

---

## 2. Directory Layout

```text
SCRIPE-Docs-Portal/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Matrix CI (Node 20 & 22: lint, test, build)
├── CODE_OF_CONDUCT.md             # Engineering Code of Conduct
├── CONTRIBUTING.md                # Local setup, conventions, PR process
├── LICENSE                        # Proprietary Commercial Software License
├── README.md                      # Architecture, setup, and deployment documentation
├── SECURITY.md                    # Coordinated vulnerability disclosure policy
├── package.json                   # Dependencies, build & test scripts
├── tsconfig.json                  # TypeScript compiler options and path aliases
├── next.config.ts                 # Turbopack, headers, and build optimization
├── tailwind.config.ts             # SCRIPE Signal Lime design tokens
├── public/
│   ├── archify-hub/               # Compiled Archify SSOT HTML artifacts & specs
│   ├── brand/                     # Official brand logos, favicons, vector marks
│   └── docs/                      # Screenshots, media, and architectural diagrams
└── src/
    ├── app/
    │   ├── globals.css            # Atmospheric glows, tokens, prose styles
    │   ├── layout.tsx             # Root layout with ThemeProvider + DocsI18nProvider
    │   ├── page.tsx               # Developer Landing Hub
    │   ├── archify/               # Integrated /archify explorer & comparison hub
    │   ├── technical/             # Technical docs routing (/technical/[...slug])
    │   └── commercial/            # Commercial ops routing (/commercial/[...slug])
    ├── components/
    │   ├── landing/               # ArchitectureRadar and InteractiveCliPreview
    │   └── ui/                    # Reusable atomic UI components
    ├── data/
    │   ├── archify-catalog.ts     # Archify SSOT artifact catalog
    │   └── content/               # 260+ modular TypeScript documentation specifications
    ├── engine/                    # Clean Architecture engine, mappers, and layout views
    └── locales/                   # 7-language registry trees with strict parity
```

---

## 3. Quickstart & Development Commands

### Running Locally with pnpm

```powershell
# 1. Install dependencies
pnpm install --frozen-lockfile

# 2. Start local development server (http://localhost:3002)
pnpm run dev

# 3. Run validation tests
pnpm run test

# 4. Check lint & formatting
pnpm run lint
pnpm exec oxfmt --check src/

# 5. Compile production build
pnpm run build
```

### Running via SCRIPE Monorepo CLI

From the root of the SCRIPE repository:

```powershell
scripe dev docs
scripe build docs
scripe docs validate
scripe check --quick
```

---

## 4. Internationalization & 7-Language Parity

All technical and commercial pages support 7 languages (`en`, `ar` RTL, `fr`, `ru`, `zh`, `es`, `de`). Every key introduced in `en` must remain in parity across all target language registries and pass `pnpm run test`.

---

## 5. Environment Variables

| Variable                  |         Default         | Purpose                                                    |
| :------------------------ | :---------------------: | :--------------------------------------------------------- |
| `PORT`                    |         `3002`          | Local dev and production server HTTP listener port         |
| `NODE_ENV`                |      `development`      | Target runtime environment (`development` \| `production`) |
| `NEXT_PUBLIC_APP_URL`     | `http://localhost:3002` | Public canonical base URL for metadata and OpenGraph       |
| `NEXT_TELEMETRY_DISABLED` |           `1`           | Suppresses Next.js anonymous build telemetry               |

---

## 6. Documentation Synchronization Pipeline

`SCRIPE-Dev-Tools` reads TypeScript source definitions from `SCRIPE-Docs-Portal/src/data/content` and syncs/validates markdown documentation:

```powershell
scripe docs sync
scripe docs validate
```

---

## 7. Security, Governance & Licensing

**Proprietary & Confidential** — Copyright (c) 2025-2026 SCRIPE. All rights reserved.  
This repository is closed-source commercial software; see [LICENSE](./LICENSE) for full terms.

- **Security Policy:** See [SECURITY.md](./SECURITY.md) for vulnerability disclosure protocols.
- **Code of Conduct:** See [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) for engineering standards.
- **Contributing Guidelines:** See [CONTRIBUTING.md](./CONTRIBUTING.md) for workflow and PR requirements.
- **License:** Distributed exclusively under the [Proprietary Commercial Software License](./LICENSE).
