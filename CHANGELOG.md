# Changelog

Notable changes to the AppFlow playbook. Newest first.

This file is also the **bootstrap SHA registry**: the playbook's whole model
starts from a pinned commit (`START.md`, `common-prompt.md`), so the exact
full SHAs that apps may pin are recorded here. App bootstraps still record
their own pin in the app's README provenance line; this table is the
playbook-side ledger. Tag names (when the owner creates releases) follow
`bootstrap-YYYY-MM-DD`.

## v1.8 — 2026-12-20

- **Motion & aliveness gate — sites must now *feel* alive**
  (new `webplaybook/knowledge/motion-alive.md`): a measured audit
  (five live sites vs playbook outputs) showed gate-perfect sites that
  read as dead — 0 exits, 0 glow, one-shot reveals — because no gate
  asked for motion. The file defines the motion contract
  (transform/opacity, one easing, reduced-motion shutdown) plus eight
  aliveness rules: ≥4 ambient loops above the fold, exits on every
  overlay, ≥6 distinct loop types, one narrative entrance, feedback on
  every control, static glow tokens, optional CSS-3D depth, motion
  personality as DECIDE-ONCE.
- **Visual Pass dimension 6 = Motion & aliveness**; thresholds move to
  six dimensions — pass = each ≥7 **and** total ≥48/60
  (`knowledge/visual-pass.md`, `webplaybook/knowledge/quality-gates.md`
  §5–§6). The Android snapshot has a native motion rubric in
  `knowledge/motion-alive.md`; the web snapshot applies its CSS-specific
  companion. §5's "delight is not a gate" amended: aliveness is craft.
- **Free-tier service discovery** (`knowledge/free-tier-service-discovery.md`):
  `ripienaar/free-for-dev` is now treated as a community lead index only,
  with official-provider verification and spend/privacy checks; no upstream
  service descriptions are copied (no root licence was present at the
  reviewed snapshot).
- Templates wired additively: `site-rule.md` motion invariant ·
  `site-prompt.md` digest line · `starter-index.html` ships alive
  (reveal + IntersectionObserver + reduced-motion + noscript) ·
  `launch-checklist.md` motion pass · `PLAN.md` motion direction in the
  design benchmark · `common-prompt-app.md` reads the native motion guide,
  the paired web launchers read the web contract · `owner-design-inputs.md`
  Channel C (motion personality).
- Record this release's full SHA in the registry after the commit is
  pushed (existing pin flow unchanged).

## v1.7 — 2026-12-08

- **Productized into three entry paths, three separate common prompts**
  (chosen via the root `common-prompt.md` chooser):
  - **Direct app** → `common-prompt-app.md` (plan chat → gate → Compose
    starter → APK phases);
  - **Direct web** → `common-prompt-web.md` (plan chat → gate → live
    site, preview per phase);
  - **Web → app** → `common-prompt-web-to-app.md` — new flow that works
    with an **existing site URL** (or "plan both"), fetches and scores
    it against checklist §A, then **asks the owner PWA vs native**
    (PWA / TWA-Play / Capacitor / native rewrite) as its evidence-backed
    first batch, and plans the conversion to the web-to-app checklist
    gates with store submission always an owner command.
- Website homepage updated: three product cards + chooser card on the
  hero; `webplaybook/common-prompt.md` marked sync-locked to the root
  copy; START.md and the plan-chat skill point at the app prompt.

## v1.6 — 2026-12-08

- **Native from-scratch starter** (`templates/native-android/`): a
  complete Kotlin + Jetpack Compose app — Gradle wrapper jar+scripts
  (from `gradle/gradle`), Gradle 9.7.1 with SHA-256 pin, version
  catalog, zero-permission manifest, Material 3 theme with dynamic
  color, adaptive launcher icon with API 24–25 fallback, release minify
  + desugaring on. Versions pinned from `android/nowinandroid`
  (Apache-2.0) read from the API on 2026-12-08: AGP 9.3.2, Kotlin
  2.3.0, Compose BOM 2025.09.01, compileSdk 37, minSdk 24.
- **`knowledge/native-android.md`** — toolchain table, file anatomy,
  first-run trap order (JDK/SDK/wrapper/repos/Kotlin-Compose twins/R8),
  and the honest note that the sandbox cannot compile Android (first CI
  run is the compile test).
- Wiring: PLAN.md §2 bootstrap now points app code at the starter;
  README + web-to-app ladder row updated.

## v1.5 — 2026-12-08

- **Web → app section** (`webplaybook/knowledge/web-to-app.md`): the
  PWA → TWA/Play → Capacitor → Tauri → native ladder with a verified
  toolbox (10 GitHub repos read from the API on 2026-12-08: PWABuilder,
  Bubblewrap, android-browser-helper, Capacitor, Tauri, Cordova,
  vite-plugin-pwa, Serwist, pwa-play-billing sample, and the phone-first
  `shiaho777/web-to-app` on-device APK workshop — licence/activity notes
  and rejected candidates recorded).
- **Four new templates:** `pwa-manifest.json`, `service-worker.js`
  (minimal honest offline layer, tested syntax), `assetlinks.json`
  (Digital Asset Links for TWA), and `web-to-app-checklist.md` (gates
  A–D: PWA-ready, TWA/Play, Capacitor, final).
- START.md gained the opt-in packaging step; README lists the new
  knowledge and templates.

## v1.4 — 2026-12-08

- **Trending-repo research round** (34+15 candidates verified against the
  GitHub API, 2026-12-08): five more community plugins vendored —
  `cloudflare-security-audit` (defensive multi-phase audit, guidance by
  default), `addyosmani-accessibility-engineering`,
  `addyosmani-performance-optimization`,
  `addyosmani-browser-testing-with-devtools`, `ryze-seo-audit` — all MIT,
  pinned, byte-identical, with `SOURCE.md` provenance.
- Registry external tables grew to 17 verified rows across skill
  collections, MCP servers, and directories (mattpocock/skills,
  emilkowalski/skills, taste-skill with size warning, last30days-skill,
  ponytail, vercel-labs/skills installer, awesome-openclaw-skills, …),
  plus corrections carried from the pentest round.
- Cross-links: `webplaybook/knowledge/quality-gates.md` (bundled a11y/
  perf/browser skills) and `knowledge/pre-launch-security-audit.md`
  (bundled Cloudflare audit skill).

## v1.3 — 2026-12-08

- **Web playbook** (`webplaybook/`): a complete companion playbook for
  building a website from scratch — same discipline as AppFlow: plan-only
  first chat → gate → bootstrap → one phase per chat, each ending with a
  **deployed preview URL**; 14 web-shaped laws; GATE/DECIDE-ONCE/DEFAULT
  question policy; ₹0 free-hosting default with money gates for domains.
- `webplaybook/knowledge/`: stack choice (zero-build first, graduate only
  under pressure), reuse-first for the web, hosting/deploy, quality gates
  (CI-proven links/validity/budgets), discoverability (SEO + honest
  analytics), security/privacy for static sites, content structure.
- `webplaybook/templates/`: site rule/prompt/README skeletons, a tested
  checks+deploy workflow (`deploy-pages.yml` — link check and
  html-validate verified against the starter page), launch checklist,
  self-contained starter page, robots.txt, sitemap.xml; plan-doc
  skeletons reused from `templates/docs-system/` (no duplication).
- Site nav, hero cards, README, MAINTENANCE, and LICENSE updated for the
  new section.

## v1.2 — 2026-12-08

- **Website section** (`website/`): zero-build documentation site — hash
  router over the repo's own markdown, sidebar + search from `pages.json`,
  vendored marked (MIT), light/dark, mobile-first; GitHub Pages deploy
  instructions plus a manual-only `pages.yml` workflow.
- **Plugin system** (`plugins/`): plain-folder plugins any AI can use —
  `SPEC.md` (manifest + SKILL.md, aligned with the Agent Skills spec at
  agentskills.io), `registry.md` (bundled + external catalogue), and a
  documented **plain-file mode** for agents with no plugin runtime.
- **AppFlow-native plugins:** `appflow-plan-chat`, `appflow-phase-runner`,
  `appflow-release-gate` — thin orchestrators over the canonical docs
  (single source of truth kept in PLAN/PROMPTS/START).
- **Vendored community plugins** from `anthropics/skills` @
  `c82f95bc9d46711013adb11f692bcd915f559ce0` (Apache-2.0, unmodified,
  per-plugin `SOURCE.md`): `anthropics-pdf`,
  `anthropics-skill-creator`, `anthropics-brand-guidelines`,
  `anthropics-frontend-design`.
- **New root sections:** `CHANGELOG.md` (this file + bootstrap SHA
  registry), `SECURITY.md`, `CONTRIBUTING.md`.
- `README.md`, `MAINTENANCE.md`, and `LICENSE` updated to cover the new
  sections, plugin upkeep, and MIT-licensed site/plugin code.

## v1.1 — 2026-11-16

- Planning and pre-launch security playbook update (PR #5): expanded
  `PLAN.md` docs system, `knowledge/pre-launch-security-audit.md`,
  UI reference-site workflow, no-device quality gate, clean-room
  competitor-screenshot rules.
- Pinned by app bootstraps: `c8856022ca57cdf23ae78b9491481543db89438d`
  (2026-10-11) is the SHA both existing app repos froze — see registry
  below.

## v1.0 — 2026-10-10

- Initial playbook: 14 laws (`RULES.md`), plan-first two-stage process
  (`PLAN.md`, `START.md`), prompt library (`PROMPTS.md`,
  `common-prompt.md`), knowledge base, templates, maintenance cadence.

## Bootstrap SHA registry

Full 40-character SHAs, safe to pin in a new app's bootstrap.

| Date (UTC) | Full commit SHA | Note |
|---|---|---|
| 2026-10-11 | `c8856022ca57cdf23ae78b9491481543db89438d` | Pinned by PaisaCalc (`Test-app`) and Day Ledger (`Personal-ueses-app`) |
| 2026-11-16 | `1da317a446ffa36d347eba7fb3dd009b0c864bd3` | `main` at the base of the v1.2 work |
| 2026-12-08 | `5282cf315fe46f21c16bcbd63a765539eaef5a7e` | v1.2: website + plugin system + bundled community plugins |
| 2026-12-08 | `c7b8ddf5fec41db8df7b66eb477ac3b7f893d82d` | v1.3: web playbook |
| 2026-12-08 | `f1328fdd941ad5a202d136c29c6e88a8a1c7628e` | v1.4: trending-repo research + 5 vendored plugins |
| 2026-12-08 | `d9908335bfae0e7d469f19368b8060194f276a60` | v1.5: web → app ladder + PWA/TWA templates |
| 2026-12-08 | `47b948d174a4f87af69b4e8d91f8167e0fa7218e` | v1.6: native Android starter + toolchain knowledge |
| 2026-12-08 | `f3c2d1c3addbf07fc0632b7384a63f078a59e602` | v1.7: three product paths + three common prompts |
| 2026-12-20 | `87d1ba2259e7f554efb2045817e03a3f06f3522f` | v1.8: motion & aliveness + free-tier service discovery |
