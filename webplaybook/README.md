# Web playbook — build a website from scratch

A complete, self-contained playbook for taking a website from nothing to a
live, fast, honest site — planned in one chat, built one phase per chat,
proven in CI, deployed by GitHub Actions. Built for the same producer as
[AppFlow](../README.md): working from a phone with an AI agent, no PC
required, default cost **₹0** (hosting free tier; anything paid is a gate).

It follows AppFlow's laws by design: plan-first two-stage process, ask-less
-gate-always question policy, reuse-first building, one repo per site, and a
frozen snapshot model — so a web project repo works with no other repo
reachable.

## Read in this order

1. [PURPOSE.md](PURPOSE.md) — mission, constraints, anti-goals, money rules
2. [RULES.md](RULES.md) — the 15 laws, GitHub authority, approval gates
3. [PLAN.md](PLAN.md) — the two-stage law, docs system, question policy,
   phase chats (plan-only first chat; one phase per chat; every phase ends
   with a deployed preview URL)
4. [START.md](START.md) — how to actually begin (stage 1 → gate → bootstrap)
5. [PROMPTS.md](PROMPTS.md) — copy-paste prompt library (P0–P4)
6. [common-prompt.md](common-prompt.md) — the once-per-site launcher block

## Knowledge (the why and what with)

- [stack-choice.md](knowledge/stack-choice.md) — zero-build first, when to
  graduate to a static-site generator, when a backend is justified
- [reuse-web.md](knowledge/reuse-web.md) — research components, libraries,
  fonts, and themes before writing anything
- [hosting-deploy.md](knowledge/hosting-deploy.md) — free hosts, domains,
  DNS, HTTPS, previews, rollback (₹0 default; paid = money gate)
- [motion-alive.md](knowledge/motion-alive.md) — safe motion contract and
  the aliveness rules scored in Visual Pass dimension 6
- [quality-gates.md](knowledge/quality-gates.md) — what CI must prove on
  every push: links, validity, performance and accessibility budgets
- [discoverability.md](knowledge/discoverability.md) — SEO, sitemap, share
  cards, honest analytics choices
- [security-privacy.md](knowledge/security-privacy.md) — static-site threat
  model: secrets in JS, scripts, forms, CSP, privacy triggers
- [content-structure.md](knowledge/content-structure.md) — information
  architecture, page types, honest copy, accessibility-first writing
- [web-to-app.md](knowledge/web-to-app.md) — turn the live site into an
  installable app: PWA → TWA/Play → Capacitor ladder with the verified
  GitHub toolbox (PWABuilder, Bubblewrap, Capacitor, Tauri, phone-first
  on-device builders)

## Templates (frozen into the site repo at bootstrap)

- [site-rule.md](templates/site-rule.md) — the site project's own operating
  manual (self-contained)
- [site-prompt.md](templates/site-prompt.md) — the continuation prompt that
  drives every later chat
- [site-readme.md](templates/site-readme.md) — project README skeleton with
  provenance line
- [deploy-pages.yml](templates/deploy-pages.yml) — CI: checks on every push,
  deploy on `main`
- [launch-checklist.md](templates/launch-checklist.md) — the pre-launch gate
- [starter-index.html](templates/starter-index.html) — the zero-build hello
  page (responsive, dark mode, correct meta)
- [robots.txt](templates/robots.txt) · [sitemap.xml](templates/sitemap.xml)
- Web → app: [pwa-manifest.json](templates/pwa-manifest.json) ·
  [service-worker.js](templates/service-worker.js) ·
  [assetlinks.json](templates/assetlinks.json) ·
  [web-to-app-checklist.md](templates/web-to-app-checklist.md)

Plan-doc skeletons (`RESEARCH`, `ROADMAP`, `DECISIONS`, `PHASE_RECORD`) are
reused from AppFlow's [`templates/docs-system/`](../templates/docs-system/)
— one source of truth, copied into the site repo at bootstrap.

## Bootstrap a site from this playbook

Every site built from this playbook ships the **two-face dedicated
website** by default — rich human pages (images, heavy CSS, animation,
filters) and a simple AI face (all Q&A together, FAQ JSON-LD, llms.txt):
see [knowledge/dedicated-website.md](../knowledge/dedicated-website.md).

Paste [common-prompt.md](common-prompt.md) as the first message of a
brand-new chat (once per site), then follow [START.md](START.md). Pin the
full playbook commit SHA; the site repo keeps a frozen snapshot of
`webplaybook/knowledge/` + `webplaybook/templates/` + the plan-doc skeletons
before any site code exists.

## Upkeep

Quarterly: see [MAINTENANCE.md](MAINTENANCE.md). Prose here is CC BY 4.0;
`webplaybook/templates/` files are MIT (SPDX headers, see
[LICENSE](../LICENSE)).
