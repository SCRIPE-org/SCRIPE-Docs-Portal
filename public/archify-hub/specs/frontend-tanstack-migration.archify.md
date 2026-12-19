# How does the SCRIPE operations frontend run? {#scripe-frontend-tanstack}

**React renders the operations app in the browser.** Vite builds its assets and TanStack Router connects URLs to SCRIPE views. The Node host serves documents and first-party session requests.

- Start SCRIPE-Frontend on port 3000 with `scripe dev frontend`.
- The separate Next.js documentation portal uses 3002.
- Start the local ASP.NET Core API on 5035 for authenticated workflows.

@answer scope="SCRIPE · Operations frontend · React 19 · Vite 8 · TanStack Router · December 2026"
@meta locale=en

## Who handles a protected link? {#journey}

@sequence id=session-path title="Opening a protected page after a reload"
| actor browser | Browser | frontend |
| actor host | Node host | backend |
| actor client | SCRIPE providers | frontend |
| actor api | Identity and module APIs | backend |
| browser | host | Request a document with language and shell cookies |
| host | browser | Return nonce-bound HTML or redirect to login | return |
| browser | client | Match the URL and render the view |
| client | host | Request session refresh when needed |
| host | api | Relay the session operation from the server |
| api | host | Return the session result | return |
| host | client | Return the result and rotate the protected cookie | return |
| client | api | Request data under tenant and permission checks |

## Where does a change belong? {#ownership}

| Change | Edit | Verify |
| --- | --- | --- |
| New page | Define createFileRoute in src/routes/_modules/ and register the route policy | Run pnpm typecheck and pnpm test --run src/shell/__tests__/RouteParity.test.ts |
| Navigation | Use SCRIPE routing adapters and TanStack Router | Test direct entry, back, reload and workspace switching |
| Data | Keep the ViewModel, repository and service in the owning submodule | Exercise allowed and denied requests against the API |
| Translation | Update the module dictionaries and registry | Check English and Arabic key parity, language switching and RTL |
| Session | Keep establish, refresh, logout and both SSO binding endpoints on the Node host | Check cookie rotation and rejection of invalid origins |

TanStack Router uses the files in `src/routes` as its route definitions. A route can import an existing view from `src/shell` or a feature module. The Vite plugin updates `src/routeTree.gen.ts` during development and builds. The getRouter function in `src/router.tsx` uses that tree when `src/main.tsx` starts the app.

Commit the route definitions. Git ignores the generated tree. Both `pnpm typecheck` and `pnpm test` regenerate it automatically. Run `pnpm routes:generate` to generate it without starting Vite.

Login, password recovery, account setup and signup load the authentication dictionaries in English and Arabic. The workspace loads its full translation registry with the shell. Test language switching across both shells.

## How is the build served? {#host}

Run `scripe build frontend` and deploy dist and build-server together. Run `node build-server/host.mjs` behind a trusted TLS reverse proxy. Route other API calls and WebSocket upgrades to ASP.NET Core.

Use `VITE_*` settings for public browser values only. Keep credentials on the server with the five session handlers in `server/session/`.

The host fills in the document language, direction, shell, hub and CSP nonce before React starts. Cache immutable assets by name and keep session responses private. An assets-only deployment omits the identity endpoints.

## What remains to verify before release? {#decision}

- [ ] Confirm tenant origins and client IP attribution through the actual reverse proxy.
- [ ] Exercise sign-in, MFA, SSO, refresh and logout in both languages.
- [ ] Test the adaptive hub and the protected /hub/legacy fallback.
- [ ] Confirm that a rejected CRM response cannot duplicate a saved lead on retry.
- [ ] Verify payment provider behavior in a configured test environment.
- [ ] Rehearse rollback with matching assets and session cookies.

