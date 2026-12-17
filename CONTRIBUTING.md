# Contributing to SCRIPE-Docs-Portal

> **Proprietary Closed-Source Repository:** `SCRIPE-Docs-Portal` is commercial, confidential software governed by [LICENSE](./LICENSE). Contributions are restricted to authorized SCRIPE engineers, technical writers, and contractors.

---

## 1. Repository Architecture & Submodule Workflow

`SCRIPE-Docs-Portal` operates as both a standalone Next.js 16.4.6 application (`http://localhost:3002`) and a tracked submodule inside the parent `SCRIPE` monorepo.

- **Default integration branch:** `development` (branch from `origin/development`, never edit `main` or `development` directly).
- **Submodule push order:** Commit and push your branch in `SCRIPE-Docs-Portal` **first**, open and merge the PR to `development`, and only then bump the submodule pointer in the root `SCRIPE` monorepo.

---

## 2. Local Development Setup

- **Node.js:** `v20.x` or `v22.x` (LTS)
- **pnpm:** `9.15.4` (`corepack enable && corepack prepare pnpm@9.15.4 --activate`)

```bash
pnpm install --frozen-lockfile
pnpm run dev   # http://localhost:3002
```

From the parent monorepo root:

```bash
scripe dev docs
```

---

## 3. Branching & Commit Conventions

- Branch naming: `<type>/<ISSUE-KEY>-<domain-slug>` or `docs/<domain-slug>` from `origin/development`.
- Conventional Commits: `feat(docs):`, `fix(docs):`, `docs(archify):`, `refactor(docs):`, `test(docs):`, `chore(docs):`.

---

## 4. 7-Language Parity & Integrated `/archify` SSOT

1. **7-Language Parity:** All documentation content supports `en` (source of truth), `ar` (native RTL), `fr`, `ru`, `zh`, `es`, and `de`. Any key added to `en` must be mirrored across all target locales and verified by `pnpm run test`.
2. **Integrated `/archify` Hub:** Every Archify deep dive or architecture diagram compiled for SCRIPE must be published under `public/archify-hub/<slug>.html` (verified with `.agents/skills/archify/scripts/check-render-output.mjs` with `0` errors) and registered in `src/data/archify-catalog.ts`.

---

## 5. Pre-Submission Quality Gate

All four checks must pass locally before opening or updating a PR:

```bash
pnpm run lint             # oxlint
pnpm exec oxfmt --check src/
pnpm run test             # Vitest parity & audit suite
pnpm run build            # Next.js production build (Turbopack)
```

---

## 6. Security, Code of Conduct & IP Assignment

- Never include real credentials or secrets in documentation examples — follow [SECURITY.md](./SECURITY.md).
- Follow [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).
- All contributions are exclusively owned by and assigned to SCRIPE under [LICENSE](./LICENSE).
