# GitHub repository and test-tool inventory

## Scope and method

The user asked to inspect non-fork repositories under `pabi277` and `pabitra27706-oss`, especially their test and documentation files. GitHub CLI listed 32 repositories under `pabi277` (11 non-forks, 21 forks) and 19 under `pabitra27706-oss` (all 19 non-forks). Thirty non-fork repositories were shallow-cloned to `/tmp/repo-audit/clones` for a read-only snapshot scan. No repository files were changed. Test suites were **not executed**; the tools below are identified from tracked test files, manifests, documentation, and CI workflows. Markdown counts include some archived/bundled/vendor docs, so they are inventory counts, not a measure of documentation quality.

Approximate scan totals: 1,365 Markdown-family files; 613 test-source candidates including two AppFlow vendored-plugin tests. Counts can include unusual fixtures or helper files, not only standalone test cases.

## Repositories with test code or test sources

| Repository | Markdown files | Test tools found |
|---|---:|---|
| [pabi277/2048-game](https://github.com/pabi277/2048-game) | 37 | Android Gradle/JUnit, Robolectric, Compose UI tests, Turbine, Roborazzi screenshot tests; Vite-based design-reference tooling includes screenshot scripts. |
| [pabi277/AppFlow](https://github.com/pabi277/AppFlow) | 116 | Two vendored-plugin tests use Node's built-in `node:test`. The Android starter declares JUnit but has no starter test suite. |
| [pabi277/SmartSplit-test](https://github.com/pabi277/SmartSplit-test) | 1 | Gradle and JUnit 4. |
| [pabi277/CodeC](https://github.com/pabi277/CodeC) | 539 | Android Gradle/JUnit, Robolectric, Roborazzi, Compose UI and Android instrumentation; Python `unittest` CI suites. The app's pytest/Go test support describes runners the app can recognize, not necessarily CodeC's own test suite. |
| [pabi277/DSA-archive](https://github.com/pabi277/DSA-archive) | 61 | Vitest, Playwright, Node `node:test`, Firebase rules/emulator tests, axe accessibility checks, data/content validators. |
| [pabi277/Jelet](https://github.com/pabi277/Jelet) | 74 | Current checked-in suites use Node `node:test` and Python `unittest`; docs also contain historical Vitest/Playwright references. |
| [pabi277/Personal-ueses-app](https://github.com/pabi277/Personal-ueses-app) | 48 | Gradle/JUnit 4, AndroidX Espresso, Compose UI tests. |
| [pabitra27706-oss/CodeFlow](https://github.com/pabitra27706-oss/CodeFlow) | 9 | TypeScript test/integration scripts run through `tsx`; Testing Library is listed for UI checks. |
| [pabitra27706-oss/Diploma-3rd-sem](https://github.com/pabitra27706-oss/Diploma-3rd-sem) | 159 | Python `unittest`, dependency-light Node `.cjs` tests, optional Playwright/Chromium browser regressions. Docs distinguish these from real-device acceptance. |
| [pabitra27706-oss/Jelet-prep](https://github.com/pabitra27706-oss/Jelet-prep) | 40 | Vitest, Playwright E2E, axe accessibility checks. |
| [pabitra27706-oss/Jelet-ultimate-prep](https://github.com/pabitra27706-oss/Jelet-ultimate-prep) | 195 | Node's built-in `node:test` plus browser tests using Playwright Core. |
| [pabitra27706-oss/Rental](https://github.com/pabitra27706-oss/Rental) | 1 | Python `pytest` API tests and Playwright frontend E2E. |

## Other non-fork repositories with no automated suite detected

“None detected” means no first-party automated test suite was found in the scanned tracked paths/configuration; it does not prove the project was never tested.

| Repository | Markdown files | Notes |
|---|---:|---|
| [pabi277/Web-inspector-pro](https://github.com/pabi277/Web-inspector-pro) | 0 | Puppeteer is an application dependency for screenshots/DOM scanning, not a detected test suite. |
| [pabi277/Sarberia-Pally-Seba-Samity](https://github.com/pabi277/Sarberia-Pally-Seba-Samity) | 1 | No test suite found. |
| [pabi277/pabi277](https://github.com/pabi277/pabi277) | 1 | Profile repository; no test suite found. |
| [pabi277/music-host](https://github.com/pabi277/music-host) | 1 | No test suite found. |
| [pabitra27706-oss/Study-with-ai](https://github.com/pabitra27706-oss/Study-with-ai) | 35 | Has a written study-test journal; no software test suite detected. |
| [pabitra27706-oss/portfolio](https://github.com/pabitra27706-oss/portfolio) | 4 | No test suite found. |
| [pabitra27706-oss/frontend-developer-internship](https://github.com/pabitra27706-oss/frontend-developer-internship) | 1 | TypeScript/Vite build and typecheck scripts; no test suite detected. |
| [pabitra27706-oss/coderanimeme](https://github.com/pabitra27706-oss/coderanimeme) | 1 | No test suite found. |
| [pabitra27706-oss/Code-writer](https://github.com/pabitra27706-oss/Code-writer) | 1 | No test suite found. |
| [pabitra27706-oss/web-inspector-pro](https://github.com/pabitra27706-oss/web-inspector-pro) | 1 | README describes a Puppeteer screenshot/DOM scanning service; no test suite detected. |
| [pabitra27706-oss/Diploma-2nd-sem](https://github.com/pabitra27706-oss/Diploma-2nd-sem) | 1 | Static learning content; no suite found. |
| [pabitra27706-oss/coupleSpend](https://github.com/pabitra27706-oss/coupleSpend) | 2 | No test suite found. |
| [pabitra27706-oss/club-web](https://github.com/pabitra27706-oss/club-web) | 4 | No test suite found. |
| [pabitra27706-oss/Attendance](https://github.com/pabitra27706-oss/Attendance) | 0 | No test suite or Markdown docs found. |
| [pabitra27706-oss/Termux-Mastery](https://github.com/pabitra27706-oss/Termux-Mastery) | 20 | Tutorial docs; no software test suite found. |
| [pabitra27706-oss/anm-gnm-pre](https://github.com/pabitra27706-oss/anm-gnm-pre) | 1 | Includes an app mock-test UI, not an automated code test suite. |
| [pabitra27706-oss/matriq](https://github.com/pabitra27706-oss/matriq) | 11 | Includes bundled dependency docs; no first-party suite detected. |
| [pabitra27706-oss/My-profile](https://github.com/pabitra27706-oss/My-profile) | 0 | No test suite or Markdown docs found. |

## Test commands and what they cover

The commands below were found in repository manifests, test READMEs, or CI workflows. They were **not executed in this audit**:

| Repository | Documented/CI command examples | Interpretation |
|---|---|---|
| `2048-game` | `./gradlew check`, `./gradlew testDebugUnitTest`, `npm run verify`, `npm run build`, `./gradlew recordRoborazziDebug` | Android tests/lint/static checks plus design-reference site build and screenshot verification. |
| `AppFlow` | Two `.test.cjs` plugin tests import `node:test`. | Tests cover vendored plugin validators; the native Android template is a starter, not a populated test project. |
| `SmartSplit-test` | `gradle assembleDebug testDebugUnitTest` | Basic Android build plus JUnit unit test. |
| `CodeC` | `./gradlew :app:testDebugUnitTest`; Python `unittest discover` in codec package and web-doc deployment checks. | Android tests and Python validation suites. Some run only in specialized workflows. |
| `DSA-archive` | `npm test -- --run`, `npm run test:e2e`, `npm run test:rules`, `npm run test:emulator`, `npm run test:data`; several `check:*` commands. | Unit, browser, Firebase emulator/rules, data, docs, and hardening gates. |
| `Jelet` | `node --test tests/*.test.mjs`; Python test files under `scripts/generators/`. | Node integrity/unit suite plus Python generator tests; documents include historical phase results. |
| `Personal-ueses-app` | `./gradlew testDebugUnitTest assembleDebug`. | Android unit tests and debug build; instrumentation dependencies are declared. |
| `CodeFlow` | `npm test` and focused `npm run test:*` scripts through `tsx`. | Broad scripted integration/unit checks across editor, bridge, completion, execution and UI behavior. |
| `Diploma-3rd-sem` | `python3 -m unittest discover -s tests -p 'test_*.py' -v`; many `node tests/*.cjs` commands; optional Playwright browser suites. | Large dependency-light content/DOM/storage check set plus optional real Chromium regression tests. |
| `Jelet-prep` | `npm test`, `npm run test:e2e`, `npm run lint`, `npm run typecheck`, `npm run audit:check`. | Vitest, Playwright, accessibility, lint/typecheck, and content audit. |
| `Jelet-ultimate-prep` | `npm test` chains `node --test` suites, including `test:browser`. | Node built-in test runner and browser automation; docs record phase-by-phase evidence. |
| `Rental` | `python -m pytest -q`, `python -m pytest tests/test_mysql_optional.py -q`, `npm run test:e2e`. | Flask API tests plus optional MySQL test and frontend Playwright smoke test. |

## Forks deliberately excluded

The 21 repositories marked as forks under `pabi277` were excluded: `CodeFlow`, `system-design-notes`, `free-claude-code`, `developer-roadmap`, `computer-science`, `ai-engineering-hub`, `Hands-On-Large-Language-Models`, `reference`, `everything-claude-code`, `system-prompts-and-models-of-ai-tools`, `build-your-own-x`, `awesome-llm-apps`, `YTPro`, `app-ideas`, `Do-You-Love-Me`, `llm-course`, `social-analyzer`, `the-book-of-secret-knowledge`, `movies-for-hackers`, `Osintgram`, and `-Free-CSharp-Books`. No repositories in the visible `pabitra27706-oss` list were marked as forks.

## Important interpretation

A README or phase log recording “PASS” is a historical project claim. This inventory did not rerun those tests. Test-source counts are path-based candidates; a file may be a helper, fixture, browser test, or actual unit test. It identifies declared repository tooling only; it does not reveal tools used in private or previous chats, which are not part of GitHub repository data.
