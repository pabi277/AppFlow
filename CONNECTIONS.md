# Connected apps — the output amplifier

> How the owner's connected services plug into the AppFlow flow **without
> touching the laws**. The repo remains the single source of truth; connected
> apps are mirrors and working surfaces, not second trackers.

AppFlow is built around zero tooling: one plan chat, one phase per chat, a
downloadable APK (app track) or a live preview URL (web track), and a report
plus next-chat prompt at every phase end. With the connections now live (see
early task reports / `list_connector_tools`), each of those phases can
**maximize its output** — more at-a-glance artifacts, more evidence, more
glanceable progress — while the GitHub repo stays the canonical record.

This is a playbook-level document. It is not copied into app repositories at
bootstrap (it lives next to PLAN.md / RULES.md, not in `knowledge/` or
`templates/`), because it is about how the *owner* works, not about the app.

## Ground rules — these do not move when a connector is connected

1. **GitHub markdown is the single source of truth.** Anything in Drive,
   Sheets, Docs, Slides, Notion, Linear, or Vercel remains a *mirror* of the
   repo, or a private working surface. Never treat a service as the tracker
   of record; if it drifts, the repo wins.
2. **Connectors are tools, not permission.** PR/merge/push to main/release/
   deploy production/submit to Play/mail the owner/share externally — all
   remain GATE actions in [PLAN.md](PLAN.md) §3. An app being connected does
   not make its actions allowed. The one named exception: the law-15
   **45-minute chat watchdog** email (below) is pre-authorized.
3. **Phase reports never invent facts.** Facts (CI run ids, APK/preview URLs,
   deploy ids, versions) are read from the service or the repo by the change
   that needs them — never guessed, never carried over from memory.
4. **Private evidence stays out of git.** Competitor screenshots, private
   design reference screenshots, test-build artifacts, and the security
   audit report go to Google Drive (private, owner-owned) — never to GitHub,
   even in a private repo. Drive is the artifact store the repo law
   anticipates; it is not a second repo.
5. **Nothing in a connected service is allowed to promise anything the repo
   would not.** No official titles, no Play links, no release dates — dates
   and statuses are recorded exactly as the repo records them (see
   [APP_LIST.md](APP_LIST.md), [RULES.md](RULES.md)).
6. **No backend without a proven need.** Supabase is deliberately not
   connected (offline-first by law 13). Dropbox is deliberately not connected
   (redundant with Drive). If either is ever added it is a DECIDE-ONCE with
   evidence, never a reflex.

## Zero-cost by design — the 0-subscription rule

The amplifier runs **free, on the owner's existing Google/GitHub/Vercel
identities — no subscription is required** for the flows this playbook uses.
Nothing is bought, upgraded, or moved to a paid tier silently; a paid plan,
custom domain, or any upgrade is a money GATE, asked explicitly, never
assumed. The owner's Google/GitHub/Vercel identities already exist; no
new paid accounts are created just to make the connector layer work.

Free-tier economics (verify current terms at selection time and record the
check date — they change):

| App | Free tier covers | Not covered by free tier (money GATE) |
|---|---|---|
| Google Drive / Docs / Sheets / Slides / Gmail | Full accounts and services, free with any Google account — the mirrors (Sheets, Docs, Slides), private artifacts (Drive), launch notifications (Gmail drafts). Shared 15 GB free storage workspace. | Workspace/Business accounts, extra storage, custom branding |
| Figma | Read-only reference access to files — confirming chosen stacks, verifying tokens against real components, leaving comments. | Design/publish tiers, collaboration features |
| Notion | Free personal workspace — mirrors of the register/decisions/phase records, search, unlimited pages. | Notion Plus/Professional (AI, extra permissions), teams |
| Linear | Free tier — portfolio-level triage boards (issues, projects, milestones) for a small portfolio. | Paid plans beyond the free-tier limits |
| Vercel | Free Hobby tier — personal previews per phase, per-branch deployments, the owner's per-phase URLs. | Commercial-use projects (Vercel Hobby is personal/non-commercial), team seats, Pro-only features |
| GitHub (`gh` CLI) | Public repo, free Actions minutes for public repos, packages, releases, pages (GitHub Pages) — all free. | GitHub Pro/Enterprise, private Pages custom domains |
| Apps under the app track | GitHub Actions for CI (free for public repos), GitHub Pages for the site (free), no backend (offline-first). | Backend services (law 13 — never without proven need), paid hosting |

Anything outside this table — a custom domain, a paid plan, extra storage —
is a **money GATE**: asked explicitly, recorded with a date, never
assumed, never slid in as a "convenience". The playbook's ₹0 default in
the web track ([hosting-deploy.md](webplaybook/knowledge/hosting-deploy.md))
is the same rule the amplifier lives under.

## Resource discipline — the limited-tier rules

Free tiers are capped products (15 GB shared workspace storage for
Drive/Docs/Gmail, Vercel's free deploy/bandwidth limits, Notion and Linear's
free-tier limits). The amplifier treats them as limits it respects, not as
room it fills:

1. **Living mirrors, updated in place — never a new file per phase.** A
   Sheets register, a Docs brief, a Notion page, a Linear issue set: each one
   is a single living artifact that every phase updates from the repo. A
   new file per phase is a bug (it wastes storage and dilutes the register).
2. **Stale artifacts are deleted, not stacked.** A superseded mirror, a
   discarded Gmail draft, an old Slides deck — these are dead weight. The
   flow removes its own stale files (see Drive below; the same
   refresh-out-place rule applies to Gmail drafts, Slides decks, Notion
   pages, and Linear issues — refresh once, delete the old, keep the
   current).
3. **Never accumulate "just in case" files.** If the repo doesn't track it,
   the working surfaces shouldn't hold it either. The repo is the record —
   if anything in a service is cleaned up to save space, the repo still
   holds the fact and the mirror is rebuilt from it.
4. **No duplicated backups by construction.** Only the repo (and additions
   the owner explicitly keeps) holds the durable record; services hold
   temporary, refreshable working artifacts.
5. **Before large mirrors land, check headroom** (the working folder's state,
   storage) — and never upload anything that doesn't earn its bytes.

## Drive — working files: the flow may delete its own, never the owner's backups

There is no background job here: cleanup is a decision the agent makes at a
phase end or stage boundary, working inside the owner's Drive, in the owner's
presence. No file is ever deleted by surprise, and nothing the owner stored
is a candidate.

Drive is the private artifact store. The flow may create and delete files
inside a **dedicated working folder** (suggested: `AppFlow working/`), named
with a clear provenance marker (e.g. `[AppFlow] Working — <phase/artifact>`),
but **never**:

- files the owner uploaded or created (their originals, backups, personal
  copies, anything outside `AppFlow working/`);
- files shared with others or referenced from owner content;
- files with unclear provenance — when unsure, keep, report, and ask;
- anything that is not a replacement/superseded version of the flow's own
  current working artifact — deletions happen when the phase that
  supersedes it has landed (the current, canonical record already exists).

Every deletion is logged in the report ("deleted superseded working file
X" — never the owner's files). The owner's backup policy is the owner's;
the flow deletes only its own working files — a strict, tight definition.

## First-use setup — once, before any mirror is created

The flow never assumes an empty account. Before the first mirror is
created, the agent asks the owner once and records the answer with its
date (in the phase record / `DECISIONS.md`):

1. **Existing or dedicated workspace?** Does the owner want the mirrors
   in their own existing Drive folders / existing Notion page tree /
   existing Sheets / existing Linear issue set (named by the owner) —
   or a dedicated `AppFlow working/` home (new folder, new Notion page
   tree, new register sheet, new Linear project)? Nothing is created
   recklessly in the middle of existing content; nothing is duplicated
   when the owner already has the right home.
2. **Which layers are active?** Sheets register? Notion mirror? Docs
   briefs? Drive artifacts? Linear triage? Vercel preview (web track)?
   The amplifier is not all-on by default — the owner decides, and the
   choice rides in the phase-end report and the next-chat prompt.

## Starting an amplifier session — re-verify, then degrade safely

Before relying on a connector, re-validate it (e.g. `validate_credential`
per connector). If a connector is down, unavailable, rate-limited, or
returns an error: **never stall or fabricate output** — deliver the repo
side (report, next-chat prompt) unchanged, report the degraded layer and
why, retry later. A mirror that can't be written is reported as broken —
never silently faked.

## The next-chat prompt carries the mirrors

The design's whole point is that the owner copies the next chat's start
from the chat, never from GitHub. The amplifier rides that same
discipline: at every phase end, the report and the printed next-chat
prompt carry the mirror locations as explicit facts:

- Sheets register row / metrics row — URL (or: not used)
- Docs brief — URL (or: not used)
- Drive folder / artifacts — URL(s) (plus the deletion line)
- Notion page — URL (or: not used)
- Linear issue/milestone — URL (or: not used)
- Vercel preview URL (web track only) — URL (or: not used)

The next chat reads the mirror locations from the printed prompt, then
updates the mirrors from the repo. Missing a mirror location means the
next chat re-discovers or re-creates one — that is a bug, not a fact.
Mirror locations are never invented: they come from the services (the
URL the service returned) or are reported as absent, never carried over
from memory.

## The stage map — where each connection amplifies output

| Stage | Connection | What it gives the owner | Gate |
|---|---|---|---|
| **PLAN** | Google Sheets | A live, glanceable options-and-comparables table (mirror of `RESEARCH.md`) | Owner-approved create; mirror only |
| | Google Docs | The owner-facing plan brief (mirror of the plan docs) | Owner-approved create; mirror only |
| | Notion | The plan/research mirror the owner can browse without opening GitHub | Owner-approved create/update; mirror only |
| **BOOTSTRAP → PHASE** | GitHub (`gh` CLI) | The canonical record, CI, APK artifact, PRs — unchanged | Unchanged |
| | Google Drive | Private artifact store: screenshots, exports, design handoffs — never committed | Always safe — private owner storage |
| **UI reference site (phase 0-D)** | Figma | Reference-stack and token confirmation against real components (read-only) — nothing copied from Figma into the repo | Read-only; owner-approved reference |
| | Vercel (web track) | A branch/PR preview URL per phase — the owner opens it instead of waiting for the merge | Deploy of `main` stays GATE; branch previews are the phase artifact |
| | Google Sheets | Phase/roadmap progress mirror (mirror of the roadmap row status) | Owner-approved; mirror only |
| **PHASE end** | Gmail | Drafted phase-end/launch notification (owner sends — we never send mail unasked) | Owner sends or the draft is discarded |
| **Any stage (chat watchdog)** | Gmail | Law 15: when any chat passes 45 minutes, ONE status email to `chakraborttypabi2772006@gmail.com` (done / in flight / next / resume point) | Pre-authorized by law 15 — the one mail sent without asking |
| | Google Docs | Owner-facing phase summary (mirror of the phase record) | Owner-approved; mirror only |
| | Google Sheets | Approved register row (mirror of `APP_LIST.md`) and/or metrics row | Owner-approved; mirror only |
| | Slides / Notion / Linear | Milestone demo / cross-app triage (optional, only when the owner wants them) | Owner-approved create/share; never auto-shared |
| **RELEASE / launch** | Google Sheets | Register + metrics row, verified with the date | Owner-approved; mirror only |
| | Google Slides | Launch/demo deck built from the register sheet data | Owner-approved share; nothing shared unasked |
| | Google Docs | Launch brief (mirror of the release phase record) | Owner-approved; mirror only |
| | Gmail | Owner gets a launch notification (draft; the owner sends) | Owner sends |
| | Google Drive | Launch artifacts (final screenshots, checklists, the launch-info bundle) | Owner-approved; private |
| | Vercel | Verified production deployment id + URL, only if the web track uses it | **GATE — production deploy is the merge act** |
| | Notion / Linear | Launch record / milestone / project close (mirror) | Owner-approved; mirror only |
| **MAINTAIN** | Google Sheets | Register watch-list + verification-date checks (mirror of `APP_LIST.md`) | Read-only by default; owner-approved write |
| | Notion | Mirror of the knowledge/decisions the owner reads across apps | Owner-approved; mirror only |
| | Linear | Optional cross-app triage board when the portfolio grows past one repo | Owner-approved create; mirror only |
| | Vercel | Project/deploy/env-var inspection | Owner-approved; read-only by default |
| | Figma | Design-reference re-check as tokens change (read-only) | Read-only |

## Per-app quick reference

- **GitHub (`gh` CLI)** — the backbone: repo, issues, PRs, CI, Pages,
  releases. Already wired; unchanged.
- **Google Drive** — the private artifact store the repo law points to:
  comparator screenshots, design reference files, exports, final launch
  bundles. Never a second repo; nothing it holds is required to build the
  app.
- **Figma** — read-only design/UI reference. Use it to confirm the plan's
  chosen reference stack and to verify tokens against real components —
  but the frozen tokens live in GitHub (`docs/UI-REFERENCE.md`), never in
  Figma, and design exports never enter GitHub as screenshots.
- **Gmail** — owner-facing notifications (phase-end, launch, release
  readiness) as **drafts the owner sends**. Never send mail unasked —
  except the one law-15 **45-minute chat watchdog** email, which is
  pre-authorized (compose and send to the owner, status + resume point,
  once per chat).
- **Google Docs** — owner-facing briefs: the plan brief, phase summaries,
  launch briefs. Mirrors of the repo's docs; not trackers.
- **Google Sheets** — glanceable mirrors of the register (`APP_LIST.md`)
  and of phase/metric rows; SQL-like `query_table` for portfolio-wide
  roll-ups; charts for the owner's at-a-glance view.
- **Google Slides** — launch/demo decks at the release phase, built from
  Sheets data (linked charts); thumbnails/layouts for the phone-first
  owner. Nothing shared by default.
- **Notion** — the cross-app knowledge mirror: decisions, phase records,
  launch links, and owner-facing knowledge the owner browses without
  opening GitHub. Mirrors; never the source of truth.
- **Linear** — optional cross-app triage: project/cycles/issues/milestones
  that outlive a single repo's GitHub issues. GitHub issues remain the
  tracker of record per repo; Linear is the portfolio-wide triage layer
  for owner attention, not a duplicate of the roadmap.
- **Vercel** — web-track live previews: branch/PR deployments give the
  owner a per-phase URL instead of waiting for the merge gate. Production
  deployment is still the GATE the merge gate and the deploy workflow
  exist for — nothing is deployed to production without the owner's
  explicit command. Env vars stay managed in Vercel (never committed).

## What a **maximized phase end** looks like

The repo's own gate (CI green + artifact + docs + next-chat prompt + a
stop at the merge gate) is unchanged. The amplifier layers on top, all of it
owner-gated:

1. the normal chat report (run id, tip sha, artifact/preview URL, what's
   visible) and the next-chat prompt — as today;
2. **Sheets mirror** — a roadmap/phase row or register row, when the owner
   approved the mirror;
3. **Drive, if private artifacts exist** — screenshots, design reference,
   launch bundles go in the private Drive folder, never committed;
4. **Docs brief** — an owner-facing summary (mirror of the phase record)
   when the owner wants one;
5. **Gmail draft** — a phase-end notification the owner sends;
6. **Notion/Linear, if portfolio-level tracking is wanted** — the phase
   record mirrored, an issue linked, the milestone updated;
7. **Slides** — only at the launch/release phase, from the Sheets data,
   only when the owner wants a deck;
8. **Vercel** — the web track's per-phase preview URL, printed in the
   report as the phase's artifact;
9. and a stop at the merge gate, exactly as before.

The owner decides which amplifier layers are active; the default remains
the repo's own flow. Every layer in that list is a mirror or a private
working surface — nothing in the list writes the repo, merges a PR,
deploys production, or sends mail unasked.

## What is explicitly out of bounds

- **Screenshots in GitHub** — even private repos. Private reference
  materials belong in Drive; only clean-room notes enter the repo.
- **Second trackers** — a Sheets/Notion/Linear view must never be the fact
  source. The repo wins on any conflict.
- **Silent mail/share** — no send-to-owner, no share-with-anyone, no public
  link, no deploy-to-production without an explicit owner command in chat.
- **Unrecorded changes to synced services** — mirrors are updated as a
  deliberate act with the owner's go-ahead, never as a background side
  effect of a report.
- **Invented data** — no official Play titles, no `Not set` → fake-value
  "verified" dates; mirrors copy the repo's records verbatim, with the
  same verification dates.

## Out of scope — intentionally not connected

- **Supabase** — the playbook is offline-first by law (RULES law 13). A
  backend arrives only when a niche proves it needs one. If that happens,
  it is a DECIDE-ONCE, with evidence, before any Supabase project exists.
- **Dropbox** — redundant with Google Drive; nothing it does is not done by
  Drive better or more privately.
- **Account-side trackers** — Notion/Linear are mirrors and triage layers,
  not the portfolio register or the roadmap.

## How this doc is kept honest

AppFlow ships with the connectors documented here and **verified enabled**
(see the connected-apps task reports / `list_connector_tools`). This file
is the playbook's doctrine for those apps; it does not authorize any action
nobody asked for. If an app's capabilities change (new tools, retired ones),
update this file and its neighbouring knowledge — not silently inside an
agent's working memory. Connected services are never a reason to weaken
any gate in this repo.
