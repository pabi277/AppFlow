# Website creation, languages, and previews: detailed Q&A

## The main question

The user wants to know how much of a website can be built with Arena, which languages are usable in a chat, whether that chat can show a live local preview, and why preview availability may differ between chats. This document distinguishes four levels: the agent can write code; a runtime/compiler exists; the project can be built/run; and Arena exposes the server as a preview. These are not interchangeable.

## Verified in the active working session

- **Repo / branch:** `/home/user/AppFlow`, `pabi277/AppFlow`, branch `arena/0f7e913a-appflow`.
- **System/runtime:** Linux x86_64, Bash, Git, `gh`, Node.js `v22.22.3`, npm `10.9.8`, Python `3.11.2`, pip 23.0.1.
- **Other system toolchains:** Java/Javac, Gradle/Maven, Android `adb`/`sdkmanager`, and system PHP were not found in the initial PATH checks. Earlier inspection also found no Ruby, Go, .NET, or Rust command. These findings are limited to the checked commands and locations.
- **Node package status:** Global npm initially contained npm and Corepack only. `npx --yes playwright --version` fetched Playwright `1.66.0` into npm's external cache; no Playwright browser was downloaded. Later QA dependencies were installed under `/tmp/kb-qa`, outside the repo.
- **Python website serving:** The AppFlow repository's own `website/README.md` documents serving the repository root with Python's standard HTTP server because the static site fetches Markdown from the parent directory.
- **Static preview actually tested:** `python3 -m http.server 8000 --bind 0.0.0.0` served the AppFlow static documentation. Requests for `/website/`, `/website/app.js`, and `/README.md` returned HTTP 200. The process was stopped after verification; there is no active port-8000 preview from that test.
- **Python SQLite:** Python `sqlite3` version 3.40.1 was tested with an in-memory `SELECT 1` and returned `1`. This verifies the Python module, not a persistent database server.
- **PHP-WASM:** A temporary `@php-wasm/cli@3.1.71` installation in `/tmp/kb-qa` ran PHP `8.5.13` CLI, and `pdo_sqlite`/`sqlite3` appeared in its module list. The PHP CLI smoke test worked. npm warned that several packages declare Node >=24.18/npm >=11.16 while this sandbox has Node 22/npm 10.9; so package compatibility is not fully established.
- **Git state:** No source file was modified during the environment checks; the worktree was clean before the Q&A archive files were added. Current uncommitted changes are documentation under `tem/questions/` only.

## Live preview details

A preview server must be long-running, listen on `0.0.0.0`, and use a port Arena detects. A local check using `127.0.0.1` only verifies sandbox-to-server connectivity. The start-process tool must also report the port as exposed for the user-facing preview. The preview is not a public deployment.

For the AppFlow static-site check:

1. A Python server was started on port 8000 bound to `0.0.0.0`.
2. A Python HTTP client checked `/website/`, `/website/app.js`, and `/README.md`; all returned HTTP 200.
3. Arena process tooling reported port 8000 listening.
4. The server was later stopped because it was not the requested KaajBondhu preview.

No literal preview URL was quoted by the process tool. The port was known, and the live-preview UI is the way the platform exposes it.

## Independent chat reports supplied by the user

These are not current-session measurements. The user's first two pasted reports contain the same data (same batch ID, port, temp path, branch, and checks), so the second was treated as a duplicate. The third report has different port, path, and branch and is retained as a distinct-looking report.

| Collection label | Embedded batch ID | Reported preview port | What the report says | How to treat it |
|---|---|---:|---|---|
| User's first chat report | `website-01` | 8765 | Static HTML/CSS returned HTTP 200; process tool surfaced `0.0.0.0:8765`; Python and Node smoke tests passed; no Chrome/screenshot tool. | One reported session. |
| User's second chat report | `website-01` | 8765 | Exact same temporary page path, port, branch and test results as first report. | Duplicate; do not count it as a second independent test. |
| User's third report | `website-01` in JSON; user called it third | 46629 | Static HTML returned HTTP 200; preview port surfaced; Node/Python worked; Python SQLite in-memory query passed; no Chrome/screenshot tool. | Distinct-looking session report; label `website-03` when recording, but retain original embedded ID as a data-quality note. |

This gives two distinct-looking reported chats with a live preview (ports 8765 and 46629), plus the separate active-session AppFlow preview test on port 8000. It does not prove that future chats will expose previews; each session must test its own process tools and server.

## What language does “available” mean?

| Language/tool | Agent can write code | Executable/build status in active session | Evidence/limits |
|---|---|---|---|
| HTML/CSS | Yes | Served as static files; visual rendering was not automated. | HTTP 200 from the AppFlow docs site; no agent-side browser screenshot. |
| JavaScript/Node | Yes | Node 22.22.3 executed a command; no app framework build was tested. | npm 10.9.8 available. A Node smoke test is not a browser-JS test. |
| TypeScript | Yes | `tsc` was not found on PATH; no compiler install was attempted. | Could potentially be installed from npm in a future permitted task, but that was not tested in the website audit. |
| Python | Yes | Python 3.11.2 ran the standard-library HTTP server and SQLite in-memory query. | No Flask/Django/FastAPI project was run in this session. |
| PHP | Yes | No system `php`; temporary PHP-WASM CLI worked. | Not proof that a given PHP app, router, extension, or server configuration works. |
| React/Vue/Vite/Next | Yes | Not proven installed or built in this session. | No framework build was attempted. A previous report only checked PATH/global packages. |
| Ruby/Rails, Go, Java/Kotlin, C#/.NET, Rust | Yes | Their named runtimes/compilers were reported absent from PATH in prior checks. | Not exhaustively searched outside checked locations. |
| SQL / database apps | Yes | Python SQLite module works; PHP-WASM reports SQLite modules. | No persistent database service, MySQL server, user accounts, or app integration was tested. |

The agent can generate code for languages it cannot execute here. A website using a particular framework may still become runnable if dependencies are available and installation is permitted, but that requires per-chat verification.

## Browser, screenshots, and preview are separate

- **Arena live preview:** a web server exposed through the process preview mechanism. This worked on port 8000 in the active session and was also reported in other chats.
- **Agent-side browser / screenshots:** not verified in the active session. No system Chrome/Chromium/Firefox binary or Playwright/Selenium/Pyppeteer installation was initially found.
- **Attempted packaged Chromium:** Playwright browser download via `cdn.playwright.dev` failed with an `ECONNRESET`. `@sparticuz/chromium` later unpacked `/tmp/chromium`, but launch failed because `libnspr4.so` was missing. The expected `/tmp/al2023/lib` directory was absent. No screenshot was produced.
- **User's own browser:** the user may open an Arena preview in their browser even when the agent cannot run Chrome internally. This does not establish automated visual testing.

## Website types and boundaries

- **Static site:** directly supported by files and a Python static server; tested on AppFlow's docs site.
- **Interactive frontend:** code can be authored; a JS framework build and browser interaction were not tested.
- **Server-rendered app/API:** Node or Python runtimes exist, but a custom API/SSR app was not tested.
- **PWA/offline app:** can be authored, but manifest/service-worker/install/offline behavior was not tested.
- **Database/login app:** possible to generate, but requires a usable DB/auth service, libraries, persistence, configuration, and test data. Only in-memory SQLite checks were run.
- **Public hosting:** Vercel connector tools are listed, but no deployment, domain, DNS, secret, or account operation was performed.

## Why preview behavior differs between chats

Chats may have different process tools, workspace branches, installed dependencies, network policies, port exposure, and long-running process state. A proper test must be performed in each chat with a unique temporary directory, unique visible nonce, free port, a server bound to `0.0.0.0`, a local HTTP check, and an Arena-reported exposed preview port. Do not reuse old batch JSON as if it were a fresh test.
