# Can SCRIPE switch to Vite and TanStack Router? {#scripe-frontend-tanstack}

**Keep the Next.js app serving traffic.** The separate React build covers the route inventory. The standalone host passed local checks. Live tenant sessions and deployment through a real proxy still need verification.

- Both builds use React 19.3.1. SCRIPE retains Tailwind 4.3.5 and its own Nexus components.
- The page inventory includes 234 paths. Two development pages must return 404 in production.
- The Node host serves five identity handlers and request-specific HTML.

@answer scope="SCRIPE · Next c649da7a4 · candidate e2b08191b plus reviewed shell changes · local evaluation · 18 December 2026"
@meta locale=en

## What happens on a protected deep link? {#journey}

@sequence id=session-path title="A returning user opens a protected page"
| actor browser | Browser | frontend |
| actor host | Document server | backend |
| actor client | SCRIPE providers | frontend |
| actor api | Identity and module APIs | backend |
| browser | host | Request page with language and shell cookies |
| host | browser | Return nonce-bound HTML or redirect to login | return |
| browser | client | Match URL and mount the existing providers |
| client | host | Request session refresh when needed |
| host | api | Relay the session operation from the server |
| api | host | Return session result | return |
| host | client | Return result and cookie headers | return |
| client | api | Request data under tenant and permission checks |

## Which behaviors travel with the app? {#contracts}

| Area | Baseline | Separate build |
| --- | --- | --- |
| Navigation | App Router and nested layouts | TanStack file routes wrap the SCRIPE views in 14 layouts |
| Access | 19 public, 20 shell, 195 menu entries | Reuse the route manifest, client guard and API checks |
| First paint | Cookies and a synchronous theme script | Server fills language, direction, font, shell and nonce before React |
| Translations | EN and AR module registry | Same dictionaries and merge order, with instant language switching |
| Session | Establish, refresh, logout, bind, consume | Route these five paths to Node and the remaining APIs to .NET |
| Security | Preview framing and per-request CSP | Keep normal pages unframeable and allow same-origin previews only |

## How much code ships? {#payload}

| Gzip totals | Next.js static chunks | Vite assets |
| --- | --- | --- |
| JavaScript | 5,718,389 bytes | 4,741,641 bytes |
| CSS | 66,225 bytes | 64,396 bytes |

The first production comparison saved 976,748 compressed JavaScript bytes across all chunks. These totals include lazy routes. The login screen alone requested 2,122,296 compressed JavaScript bytes in Chromium.

## What did the standalone host prove? {#host}

| Check | Observed result |
| --- | --- |
| Anonymous entry | 18 documents, 214 redirects and two disabled pages |
| Language | 24,171 keys per language. Both mobile journeys retained direction after reload |
| Request policy | Fresh nonce on reload and expected framing policy across all 234 paths |
| Main script | 7,932,981 raw bytes, 2,123,059 gzip and 1,835,176 Brotli. Both decoded copies matched |
| Test identity service | Three signed requests, refresh cookie rotation, logout and SSO binding passed against a local fixture |

The local fixture cannot establish live MFA, tenant permissions or OAuth behavior. Keep the previous application available until the same users can finish their work in both builds.

## What must happen before approval? {#decision}

- [ ] Reconcile new source changes and rerun route and language checks.
- [ ] Exercise sign-in, SSO, MFA, refresh, logout and tenant switching against a real test environment.
- [ ] Compare data entry, navigation, permissions, previews and real-time updates for representative roles in both languages.
- [ ] Verify the deployment host serves request-specific HTML, session handlers and API upgrades. A static upload cannot do this alone.
- [ ] Rehearse switching traffic back to the existing app with its own assets and session cookies.
- [ ] Obtain an explicit migration decision before changing the original frontend.

