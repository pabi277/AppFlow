# Conversation history: website capabilities and repo audit

This is a detailed summary of the questions, corrections, actions, and answers in this discussion. It is not a verbatim transcript and does not contain credentials or private resource contents.

## 1. Initial environment and connector audit

**User asked:** inspect what the sandbox and enabled connectors could actually do—especially Chrome/browser automation, webpage retrieval without a browser, GitHub CLI, and app connectors. The user clarified this was not a request for coding-language lessons.

**Checks/results:** Linux x86_64; Bash, Git, GitHub CLI, Node.js 22.22.3/npm 10.9.8, Python 3.11.2/pip were available. Initial searches found no system Chrome/Chromium/Firefox, no Playwright/Selenium/Pyppeteer Python imports, and no global browser automation package. Java/Gradle/Maven/Android SDK commands were not found. `gh auth status` succeeded without inspecting identity. Figma, Gmail, Docs, Drive, Sheets, Slides, Linear, Notion, and Vercel tool schemas were listed; no real resource operation was made.

**Web:** search and text page-fetch tools are distinct from an interactive browser. No browser automation was found in that inventory. Network access is restricted and cannot be assumed to reach arbitrary web hosts.

## 2. User corrected the focus to real website work

**User asked:** try Node/Python and other commands to run Chrome; noted previous chats could take screenshots and show server previews, and mentioned Android and PHP website code (including KaajBondhu).

**Actions/results:**
- Commands and Python imports were checked again; no Chrome binary or browser automation package was found in the active environment at that point.
- The active local checkout was `pabi277/AppFlow`. Its README documents a static zero-build docs website and a native Android starter template. It did not contain PHP app files.
- AppFlow's site was served on port 8000 with `python3 -m http.server 8000 --bind 0.0.0.0`; `/website/`, `/website/app.js`, and `/README.md` returned HTTP 200. The preview server was later stopped.
- `npx playwright --version` downloaded/ran Playwright 1.66.0, but `playwright install chromium` failed connecting to `cdn.playwright.dev` with `ECONNRESET`.

**Answer:** static AppFlow preview worked, but no Chrome screenshot was possible from that initial install attempt. User was asked for the correct separate KaajBondhu source if it lived elsewhere.

## 3. User supplied the KaajBondhu runbook

The user described `/home/user/KaajBondhu`, `tools/preview/`, `@php-wasm/cli`, SQLite mode, a supervised port-8080 preview, packaged Chromium, and multiple suites for screenshots, axe, overflow, roles, functional flows, APIs, and trust/discovery features.

**Checks/results:**
- `/home/user/KaajBondhu`, `/home/user/AppFlow/tools/preview`, and `/tmp/al2023/lib` were absent.
- `gh repo view pabi277/KaajBondhu` and repository search did not find that repository in the accessible scope. `gh repo list pabi277` did not show it.
- Temporary packages were installed outside the repo under `/tmp/kb-qa`: `@php-wasm/cli@3.1.71`, `playwright-core@1.66.0`, `@sparticuz/chromium@158.0.1`, and `axe-core@4.14.1`.
- PHP-WASM CLI printed PHP 8.5.13; SQLite/PDO SQLite modules were present; inline PHP execution worked. npm warned that PHP-WASM packages declare newer Node/npm engines than installed.
- Packaged Chromium extracted to `/tmp/chromium`, but launch failed because `libnspr4.so` was missing. The required `/tmp/al2023/lib` directory was absent. No screenshots or KaajBondhu flows were run.
- No 8080 service was started; no test account was used. The user-supplied passwords are intentionally excluded from repository notes.

## 4. User asked to inspect repositories under two GitHub IDs, excluding forks

**Accounts:** `pabi277` and `pabitra27706-oss`.

**Inventory:** `pabi277` showed 32 visible repos: 11 non-forks and 21 forks. `pabitra27706-oss` showed 19: all non-forks. Thirty non-fork repositories were shallow-cloned to `/tmp/repo-audit/clones` for a read-only scan of tracked docs, tests, manifests, and workflows. Approximate scan totals were 1,365 Markdown-family files and 613 test-source candidates. Automated test suites were not executed.

**Main test tools found:** Gradle/JUnit/Robolectric/Roborazzi/Espresso for Android repos; Vitest, Node `node:test`, `tsx`, Playwright, axe, Python `unittest`, and `pytest` for web/content repos. The repository-by-repository inventory is in [repository-tests-inventory.md](repository-tests-inventory.md).

**Clarification:** GitHub repository files can show declared tests/tools and CI, not tools used in private chat histories.

## 5. User asked for a reusable prompt to audit website capabilities

A prompt was written that asks each fresh chat to distinguish code generation, installed runtimes/frameworks, actual build/run tests, Arena preview availability, browser automation, backend/database prerequisites, deployment tools, and evidence labels. The saved version is [website-capability-audit-prompt.md](website-capability-audit-prompt.md). It now requires a unique batch ID, temporary directory, nonce, free port, and actual preview evidence so one chat cannot be mistaken for another.

## 6. User pasted reports from other chats

- First report: Node/Python work; HTML/CSS test page previewed on port 8765; no Chrome/screenshots found; Vercel tools listed, not used.
- Second report: exactly the same batch ID, temporary path, port, branch, and results, so it was classified as a duplicate rather than independent evidence.
- Third report: user called it “3rd”; its JSON still said `website-01`. It described a different port (46629), path, and branch, and added a successful Python SQLite in-memory query. It was treated as distinct-looking but still labeled accurately as a user-provided report.

**Combined interpretation:** two distinct-looking user reports say a live preview was surfaced in other chats (8765 and 46629), and this active session separately served AppFlow on 8000. This is not a guarantee of preview in every future chat. The different chat branches must not be confused with the current branch.

## 7. User asked to save the discussion in `tem/questions`

Five initial files were created on current branch `arena/0f7e913a-appflow`: `README.md`, `website-capabilities.md`, `kaajbondhu-runbook-status.md`, `repository-tests-inventory.md`, and `website-capability-audit-prompt.md`. The current expansion adds this history file and a connector inventory, plus more detailed sections in the existing notes. These are docs only; no commit was requested.

## 8. Current working branch and source-of-truth rule

The branch note for the active session says `arena/0f7e913a-appflow`, based on commit `4cf425ae14fb80ebd1d75d9703a0856e5b0a267d`. Use this branch for all current changes. Past-chat branches such as `arena/1c1d30f6-appflow` and `arena/99241020-appflow` belong to reports supplied by the user and are not the active branch.
