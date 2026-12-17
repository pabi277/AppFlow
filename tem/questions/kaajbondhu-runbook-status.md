# KaajBondhu / PHP preview runbook: detailed status

## User's requested setup

The supplied runbook describes a KaajBondhu PHP website with a local preview at port 8080 and phase QA. It proposes running PHP through `@php-wasm/cli`, SQLite through the app's opt-in `KB_DB_DRIVER=sqlite` path, and browser tests with `playwright-core`, `@sparticuz/chromium`, and axe-core. It explicitly says production MySQL PDO paths should remain untouched and that QA artifacts live outside Git.

The intended topology in the supplied notes is:

```text
KaajBondhu PHP source + router.php
  -> php-wasm-cli -S 0.0.0.0:8080 router.php
  -> KB_DB_DRIVER=sqlite, KB_DB_SQLITE_PATH=/tmp/kb-qa/kb.sqlite
  -> supervised by serve.sh and health-checked on /index.php

Browser QA
  -> playwright-core + @sparticuz/chromium + axe-core
  -> LD_LIBRARY_PATH=/tmp/al2023/lib
```

The prompt says the preview should bind to `0.0.0.0` so Arena can surface port 8080. It also warns that the browser download CDN may be blocked and recommends the packaged Chromium binary. These are the user's runbook instructions, not evidence that those files or services existed in this checkout.

## What was absent in this session

- `/home/user/KaajBondhu` did not exist.
- `/home/user/AppFlow/tools/preview` did not exist.
- `/tmp/kb-qa` and `/tmp/al2023/lib` were absent before the runbook experiment.
- AppFlow's current tree contained the playbook repo, an Android starter template, and a static docs site; no KaajBondhu PHP source, `router.php`, or runbook QA scripts were found.
- The accessible `pabi277` repo listing did not contain a KaajBondhu repo, and a GitHub repository search for `kaajbandhu` returned no result. This only covers the accessible account/search scope; the source could be under a different owner or repository name.
- There was no active service on ports 8080, 8081, or 9099 at the time checked.

## Setup and test attempts actually made

All packages below were placed in `/tmp/kb-qa`, not the Git working tree:

```text
@php-wasm/cli@3.1.71
playwright-core@1.66.0
@sparticuz/chromium@158.0.1
axe-core@4.14.1
```

Observed results:

1. **PHP-WASM CLI:** `php-wasm-cli --version` printed PHP 8.5.13. A one-line PHP CLI smoke test printed its expected output. The module list included PDO, `pdo_sqlite`, `sqlite3`, and `session`.
2. **Node compatibility warning:** npm installed the packages but reported that several PHP-WASM packages request Node >=24.18 and npm >=11.16; active runtime is Node 22.22.3/npm 10.9.8. CLI smoke execution worked, but the version mismatch is a compatibility caveat.
3. **Playwright browser download:** `npx playwright install chromium` tried `cdn.playwright.dev` and failed with TLS `ECONNRESET`. This is consistent with restricted outbound hosts.
4. **Packaged Chromium:** `@sparticuz/chromium` extracted an executable to `/tmp/chromium`. Playwright launch failed with `/tmp/chromium: error while loading shared libraries: libnspr4.so: cannot open shared object file`.
5. **Compatibility libraries:** `/tmp/al2023/lib` was absent, and system searches found no `libnspr4.so`, `libnss3.so`, or related libraries. No apt source entries/cache were available in the inspected environment. No system installation was attempted.
6. **SQLite:** PHP-WASM lists SQLite/PDO SQLite. This does not build the app schema or establish the runbook's SQLite driver logic. Python SQLite was independently tested with in-memory `SELECT 1`, but that is unrelated to KaajBondhu's persistence path.
7. **Server:** No KaajBondhu PHP server was started on port 8080, and no Arena preview entry for that site was created.
8. **Test accounts:** The runbook supplied development login details; they were not used or copied into this file.

## Runbook QA suites described by the user (not executed here)

| Suite/script | Described scope | Expected runbook result/notes |
|---|---|---|
| `shoot.mjs` | 34 routes at mobile 390px and desktop 1440px (68 report entries); HTTP status, redirects, overflow, console errors, title/H1, axe WCAG 2.1 AA, role logins, full-page PNGs. | `report.json` plus screenshot files; green definition includes no unexpected statuses, login redirects, overflow, axe violations, or console errors (except documented not-found asset). |
| `functional.mjs` | 63 end-to-end flows: 25 core flows and 38 phase-5 lifecycle flows including role denials, validation/CSRF, accept/start/complete/decline, privacy, ownership, expiry, admin read-only, and more. | Expected `TOTAL: 63, FAILS: 0`. |
| `widths.mjs` | Eight public pages at 360, 430, 768, and 1024px. | Expected `ALL WIDTHS CLEAN`. |
| `ctacheck.mjs` | Homepage CTA row, bottom-tab/category labels, word break, and overflow at 360/390/430px. | Expected `sameRow:true`, no broken labels/tab overflow, and zero page overflow. |
| `one.mjs` | One page screenshot and status/overflow/console JSON. | Example usage in runbook: route, output PNG, viewport width, height. |
| `axe-final.mjs` | Focused accessibility re-check of the admin shell after admin login. | Requires app server and browser. |
| `roles.mjs` | Admin/user/worker routes crossed with guest/user/worker/admin and redirect-back behavior. | Expected 101 checks, all passing. |
| `supply.mjs` | Supply migration idempotency, services/areas API, authorization/CSRF, primary sync, privacy, stale schedule, empty availability. | Expected 39 checks, all passing. |
| `discovery.mjs` | Search migrations, sort/pagination, geo browser cases, privacy, performance/EXPLAIN and schema parity. | Expected 56 checks, all passing; requires browser libraries. |
| `trust.mjs` | Trust/report lifecycle, privacy, moderation/audit, permissions, settings re-auth and demo mode. | Expected 53 checks, all passing; requires SQLite seam/browser dependencies as described. |
| `aifixtures.mjs` | Offline Gemini fixture tests with a local stub service on 9099 and fixture app server on 8081. | Expected 43 checks, all passing; main preview 8080 and fixture setup required. |
| `convert.py` | MySQL-oriented SQL conversion for local SQLite testing. | Converts schema/demo SQL; not run because the input database files and app source were missing. |

The user-supplied expected counts above are documentation claims, **not this session's results**. None of these suites were executed here.

## What is needed to continue

1. Provide the correct KaajBondhu repository URL or put its source in the workspace at the documented path.
2. Make the compatibility libraries available or provide an allowed way to obtain NSS/NSPR equivalents for Chromium.
3. Reconfirm the runbook scripts and source versions in that checkout; this AppFlow checkout does not contain them.
4. Then run the preview under supervision, verify `/index.php` health and Arena's port-8080 preview entry, build the SQLite fixture, and only then execute the specific QA suites.

No AppFlow source files, GitHub resources, Vercel resources, or external accounts were modified in the runbook investigation. This note intentionally omits the test account credentials.
