# Security Policy (`SCRIPE-Docs-Portal`)

> **Proprietary Closed-Source Software:** `SCRIPE-Docs-Portal` is commercial, confidential software governed by [LICENSE](./LICENSE). Do **not** open public GitHub issues, pull requests, or discussions for security vulnerabilities.

## 1. Supported Versions

| Version / Branch                                  | Supported | Status                      |
| ------------------------------------------------- | --------- | --------------------------- |
| `development` (`Next.js 16.4.6` / `React 19.3.1`) | Yes       | Active security maintenance |
| Older unmaintained branches                       | No        | Not supported               |

---

## 2. Reporting a Vulnerability

If you discover a security vulnerability, flaw, or confidential data leakage in `SCRIPE-Docs-Portal` or its documentation content, report it privately through:

1. **GitHub Private Security Advisory (Preferred):** <https://github.com/SCRIPE-org/SCRIPE-Docs-Portal/security/advisories/new>
2. **Security Team Email:** `security@scripe.org` (Subject: `[SECURITY] SCRIPE-Docs-Portal — <Summary>`)

### What to Include

- Clear description of the vulnerability or data exposure and its impact
- Affected route, Archify hub spec, component, or content file path
- Step-by-step reproduction instructions or minimal proof of concept
- Suggested remediation, if known

### Response Timeline (CVSS-Driven)

| Milestone                             | SLA                         |
| ------------------------------------- | --------------------------- |
| Initial acknowledgment                | Within **24 hours**         |
| Triage & reproducibility assessment   | Within **72 hours**         |
| Critical (`CVSS >= 9.0`) patch target | Within **7 business days**  |
| High (`CVSS 7.0–8.9`) patch target    | Within **14 business days** |

---

## 3. Documentation Content Security Invariants

- **Zero Secrets Policy:** Never commit real connection strings, API keys, JWT signing keys, private certificates, or default production credentials. All examples must use explicit placeholders (e.g., `CHANGE-THIS-PER-DEPLOYMENT`, `00000000-0000-0000-0000-000000000000`, `user@example.com`).
- **Sanitized Examples:** Code snippets and Archify architecture specifications must reflect defense-in-depth patterns (PBAC authorization, input validation, Multi-DB RLS, tenant isolation).
- **Safe HTML / Archify Rendering:** Compiled Archify artifacts under `public/archify-hub/` must pass `check-render-output.mjs` with zero errors and zero unescaped script injection vectors.
- **Automated Secret Scanning:** All commits and PRs are subject to automated secret-scanning checks prior to merge.
