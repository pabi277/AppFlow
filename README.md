# Phone-First Indie Playbook

[![License: MIT + CC BY 4.0](https://img.shields.io/badge/license-MIT%20%2B%20CC%20BY%204.0-2ea44f)](LICENSE)
[![Playbook](https://img.shields.io/badge/playbook-v1.8-0b6bcb)](CHANGELOG.md)
[![GitHub Pages](https://img.shields.io/badge/site-GitHub%20Pages-brightgreen)](https://pabi277.github.io/AppFlow/website/)

> **One source of truth for shipping Android apps and websites from a phone.**
> Research first, plan once, execute in phases — with an AI agent as the
> developer, GitHub Actions as the build machine, and **every gate owned by
> you**. Small, offline-first, distinct, respectful, time-boxed products;
> every project starts from a pinned playbook commit, never from raw code.

**Live site → [pabi277.github.io/AppFlow/website/](https://pabi277.github.io/AppFlow/website/)** ·
Browse everything as markdown in this repo — the site is a zero-build reader
over these exact files ([website/](website/README.md)).

## Three ways to start

| Path | Paste once | You get |
|---|---|---|
| 📱 **Direct app** — native Android from scratch | [common-prompt-app.md](common-prompt-app.md) | Plan chat → gate → repo → Kotlin + Compose starter → **an APK every phase** → Play (gated) |
| 🌐 **Direct web** — a website from scratch | [common-prompt-web.md](common-prompt-web.md) | Plan chat → gate → repo → **live preview URL every phase** → launch checklist |
| 🔁 **Web → app** — an existing site (or one you build next) becomes an installable app — **PWA or native, asked with evidence** | [common-prompt-web-to-app.md](common-prompt-web-to-app.md) | Site assessment → mode pick → installable result — **store submission stays your gate** |

Start from the chooser: **[common-prompt.md](common-prompt.md)** — all three
paths are plan-only first chats (research + plan files + one exit gate);
**nothing is created until you answer the gate.**

## Quick start

1. **Pick a path** in [common-prompt.md](common-prompt.md) and open a
   **brand-new chat**.
2. **Paste the chosen prompt**, filling `<SHA>` with this playbook's pinned
   commit (released SHAs live in [CHANGELOG.md](CHANGELOG.md)) and your
   `[MY CONTEXT]`.
3. **Answer the exit gate** — the agent then bootstraps the repo from the
   frozen snapshot and runs **one phase per chat** ([START.md](START.md) for
   apps, [webplaybook/START.md](webplaybook/START.md) for sites), each phase
   ending with a downloadable artifact and the next chat's prompt printed
   for you. Log official Play names in [APP_LIST.md](APP_LIST.md).

## What's inside

### 📱 App track
- Dedicated website — every app ships one site in two faces: rich human
  landing page + simple AI-facing `answers.html` (all Q&A, FAQ JSON-LD,
  llms.txt) — see [knowledge/dedicated-website.md](knowledge/dedicated-website.md)
- [PLAN.md](PLAN.md) · [RULES.md](RULES.md) · [PROMPTS.md](PROMPTS.md) —
  plan-only first chat, *ask less, gate always*, one phase per chat
- [templates/native-android/](templates/native-android/README.md) —
  complete Kotlin + Jetpack Compose starter (Gradle wrapper included,
  versions pinned from Google's canonical sample); toolchain and first-run
  traps in [knowledge/native-android.md](knowledge/native-android.md)
- [templates/docs-system/](templates/docs-system/) — RESEARCH · ROADMAP ·
  DECISIONS skeletons, frozen into every app repo

### 🌐 Web track — [webplaybook/](webplaybook/README.md)
- Website from nothing to live: plan chat → gate → bootstrap → one phase
  per chat, each ending in a deployed preview URL
- Free hosting, quality gates, and a
  [launch checklist](webplaybook/templates/launch-checklist.md)
- [Web → app ladder](webplaybook/knowledge/web-to-app.md): PWA → TWA/Play →
  Capacitor → Tauri → native, with PWA/TWA templates and a conversion
  checklist

### 🔌 Plugin system — [plugins/](plugins/README.md)
- Plain-folder plugins any AI can use, **plain-file mode included** for
  agents without a plugin runtime
- [registry.md](plugins/registry.md) — 29 verified entries: native plugins
  plus vendored community skills (pinned commits, licences, provenance)
- **Plugin command** — paste into any agent to enable plugins:

```text
This workspace contains the AppFlow plugin system at plugins/.
To use a plugin:
1. Read plugins/registry.md and pick the plugin that matches the task.
2. Open that plugin directory's plugin.json (id, version, license, entry).
3. Read the entry file (SKILL.md) completely before doing anything.
4. Follow it. The host repository's own rules always win over the plugin —
   plugins add capability, they never grant permission. Owner gates (PR,
   merge, push to main, release, money, legal) still require an explicit yes.
5. Never paste secrets, account IDs, tester contacts, or real ad IDs into a
   plugin, its scripts, or its output.
```

### 🔌 Connected apps — [CONNECTIONS.md](CONNECTIONS.md)
- The owner's connected services (GitHub CLI, Drive, Figma, Gmail, Docs,
  Sheets, Slides, Notion, Linear, Vercel) as the **output amplifier** of the
  flow — GitHub markdown stays the single source of truth; the rest are
  mirrors, private artifact stores, and working surfaces. Runs at ₹0 —
  free tiers only, no subscription required (a paid plan is a money GATE).
  Lean by design: living mirrors updated in place, stale working files
  cleaned from Drive (the flow's own files only — never the owner's backups).
  Mirror locations ride the phase-end report and the next-chat prompt.
  Nothing outward (mail, deploy, share) without an explicit owner command.

### 🌍 Docs website — [website/](website/README.md)
- Zero-build reader over this repo's own markdown: sidebar, search,
  light/dark, mobile-first; deploys to GitHub Pages via a manual workflow

## Ground rules that never bend

- **Gates are yours:** merge, deploy, release, tag, money, DNS — never
  without your explicit command ([RULES.md](RULES.md)).
- **Comparator screenshots stay private:** never committed (even private
  repos); only clean-room notes enter GitHub; working copies are removed
  after final UI approval.
- **Reuse first:** research open source before building —
  [knowledge/reuse-first.md](knowledge/reuse-first.md) with the verified
  catalogue in [knowledge/open-source-references.md](knowledge/open-source-references.md)
  and the build reference [knowledge/app-engineering.md](knowledge/app-engineering.md).
- **Free-tier services:** [knowledge/free-tier-service-discovery.md](knowledge/free-tier-service-discovery.md)
  uses free-for.dev as a lead index only; current provider terms decide.
- **Web motion:** [webplaybook/knowledge/motion-alive.md](webplaybook/knowledge/motion-alive.md)
  adds the motion contract and aliveness rubric to the web Visual Pass.
- **Quality without device farms:** [knowledge/fast-quality-no-device.md](knowledge/fast-quality-no-device.md)
  — unit + screenshot + lint gates in CI, the next-chat prompt printed at
  every phase end.
- **UI is benchmarked, then designed:** after the comparator handoff,
  [knowledge/ui-reference-site.md](knowledge/ui-reference-site.md) (stacks
  in [knowledge/web-ui-references.md](knowledge/web-ui-references.md)).
- **Security before production:** complete the applicable
  [pre-launch security review](knowledge/pre-launch-security-audit.md);
  verify live Play and AdMob requirements before every release — policies
  change.

## Verification

121 markdown files with **zero broken links** · every website manifest path
exists · site-snapshot simulations clean · all pages fetch and render live ·
workflows tested against the starter page · no secrets in content.

## Contributing · Security · Maintenance

[CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) ·
[MAINTENANCE.md](MAINTENANCE.md) (quarterly review — re-verify every dated
claim). Released bootstrap SHAs: [CHANGELOG.md](CHANGELOG.md).

## License

Prose outside `templates/`: **CC BY 4.0** · `templates/`,
`webplaybook/templates/`, `website/` code, and AppFlow-native plugins:
**MIT** — see [LICENSE](LICENSE).
