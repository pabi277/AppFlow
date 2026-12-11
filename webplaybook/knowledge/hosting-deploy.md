# Hosting and deploy — ₹0 by default, previews every phase

> GitHub Actions is the build machine; a free static host is the stage.
> Everything here assumes **zero spend** — any payment, domain purchase,
> or plan upgrade is a money GATE, asked explicitly, never assumed.
> Host terms change; verify at selection time and record the choice with
> its date in `docs/DECISIONS.md`. Checked 2026-12-08.

## The default path (Tier 1–3, no backend)

| Piece | Default | Why |
|---|---|---|
| Repo | GitHub, one per site (law 5) | Already the CI machine |
| Checks | `.github/workflows/` (from `templates/deploy-pages.yml`) | Green checks gate every push |
| Host | **GitHub Pages** | Free, no account beyond GitHub, HTTPS included, deploys from the same workflow |
| URL | `<owner>.github.io/<repo>/` subpath, or a free subdomain the host offers | ₹0; subpath needs base-path care (below) |
| Domain | Free subdomain now; purchase later as its own money gate | Never surprise-spend |

### Subpath gotcha (GitHub Pages project sites)

Serving at `/repo/` means every absolute path must include the base
(`href="/repo/style.css"`). Avoid absolute paths entirely: use **relative**
links (`style.css`, `../page/`) and the starter template's
`<base>`-free relative style — then the site works at any base and
locally. Record the base decision in the phase record when first deployed.

## Alternative free hosts (record as DECIDE-ONCE if chosen)

| Host | Shape | Notes to verify at selection time |
|---|---|---|
| **Cloudflare Pages** | Git-integrated, free tier | Custom-domain focus; check free-tier limits and regions |
| **Netlify** | Git-integrated, free tier | Generous free tier; check form/credit limits if forms are used |
| **Vercel** | Git-integrated, free tier (Hobby — personal projects) | Branch/PR previews per phase are the owner's fastest look at a phase; production deploys stay GATE actions ([CONNECTIONS.md](../../CONNECTIONS.md)). Hobby is personal/non-commercial; commercial use needs the Pro plan — a money GATE |
| **GitHub Pages** | Git-integrated (this repo's template) | 1 GB soft limit, build-minute limits for Tier 2 — fine for static v1 |

Selection criteria, in order: (1) ₹0 with headroom, (2) HTTPS +
automatic deploys from `main`, (3) preview deployments per branch/PR
(phase chats use these as the preview URL), (4) rollback story, (5)
acceptable-use terms the site actually satisfies (no scraped content, no
abuse). Record the pick + check date.

## Deploys and previews

- **Phase chats never deploy `main`.** The phase pushes its session
  branch; CI runs the checks; the host's **branch/PR preview URL** (or
  the workflow's uploaded artifact) is the phase's preview. The owner
  opens it and looks — progress, not launch.
- **Merge to `main` is the release act** — gated by the merge gate in
  `site-rule.md`. The deploy job in `templates/deploy-pages.yml` runs
  only on `main` after checks pass.
- **Rollback:** re-run the previous green deploy, or revert the merge
  commit and push `main` (owner-authorized). Keep the last known-good
  deploy id in `docs/phases/` records — facts read from CI, never
  guessed.
- **Never** hand-upload over a live site from a phone as the release
  path; the pipeline is the pipeline.

## Domains, DNS, HTTPS

- Purchase and DNS changes are **always gates** (RULES question policy).
  When they happen: registrar account = owner-controlled, 2FA on, no
  DNS API tokens in git or chat (record *that a token exists* in
  `DECISIONS.md`, never the token).
- HTTPS: use the host's auto-provisioned certificate (all defaults above
  do). No mixed content — law 6; `quality-gates.md` fails the build on it.
- Pointing a custom domain is a launch-checklist item
  (`templates/launch-checklist.md`), not a phase-by-phase chore.

## Limits and honesty

- Free tiers are real products with real caps (bandwidth, builds,
  minutes). Read the current limits before choosing; re-read yearly
  (`webplaybook/MAINTENANCE.md`).
- A spike of traffic is a good problem; know the overage policy before
  it happens — overage billing without a gate is a spend the playbook
  forbids. Prefer hosts that degrade gracefully over ones that invoice.
- Backup: the repo *is* the backup (plus its history). No site content
  may exist only on a host's dashboard.
