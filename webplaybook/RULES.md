# Rules — web playbook

The 15 laws. Numbering mirrors [AppFlow's RULES](../RULES.md) on purpose —
same muscle memory, web-shaped.

1. Discuss → decide → build; no edit before permission.
2. Diagnose first; evidence before proposals (open DevTools-equivalent:
   view-source, network, Lighthouse — in chat, with numbers).
3. Ship small: publish inside the owner's recorded time budget — set at
   plan time (a few weeks is the default suggestion, not a fixed ceiling);
   law 4 still kills flat results.
4. Kill fast: flat traffic/engagement after the first weeks → pivot or
   retire the site; don't polish a corpse.
5. One repo per site; no doorway farms or reskin networks; every site must
   be a genuinely distinct, useful property.
6. Modern baseline from day one: HTTPS, responsive, fast on a mid-range
   phone, keyboard-accessible; never inherit a deprecated default
   (mixed content, fixed-width layouts, `target=_blank` without
   `rel=noopener`).
7. Before first launch the site states: who runs it, how to contact them,
   what it uses (assets/libraries with licences), and — if data is
   collected — a truthful privacy policy.
8. Privacy is honest: disclose real data flows; consent before non-
   essential cookies/trackers; no pre-checked boxes; delete-on-request
   works if you claim it.
9. Respectful by design: no dark patterns, fake urgency, forced
   notifications, or surprise interstitials; any ads or affiliate links
   are clearly labeled at the point of action.
10. Accounts, domains, and DNS are crown jewels: one clean registrar/host
    setup; never buy links, run a PBN, fake reviews, or cloak content.
11. **CI is the machine:** nothing goes live without green checks
    (internal links, HTML validity, performance/accessibility budgets —
    `knowledge/quality-gates.md`) on the deploy commit.
12. Docs ride with code: the site repo keeps `docs/DECISIONS.md`.
13. Static-first: no backend, database, login, or third-party form
    backend unless observed need is recorded; default to static files and
    proven off-the-shelf parts.
14. Content accuracy is the human's job — the agent drafts, the owner
    verifies every fact, price, claim, date, and testimonial.
15. Time-box the chat: note this chat's start time at the first message; if
    it passes 45 minutes, compose and send the owner ONE email via the
    connected Gmail — to `chakraborttypabi2772006@gmail.com`, subject
    `[AppFlow] chat over 45 min — <what this chat is>`, body: what's done,
    what's in flight, what's next, where to resume. One email per chat at
    the crossing, then continue. Sending it is pre-authorized by this law —
    not a GATE. Time awareness is approximate: best-effort, never an excuse
    to skip other work.

## Question policy — ask less, gate always

Full policy: [PLAN.md](PLAN.md) §3. Three classes:

- **GATE — always ask, never act without an explicit yes:** confirming the
  connected repo as the product repo ·
  site name + domain (permanent once publicized) · git author identity ·
  license if unfixed · PR / merge / `main` push / production deploy ·
  money in any form (domain purchase, paid hosting, paid tools) · DNS or
  registrar changes · analytics/tracker install (privacy-relevant) ·
  legal/privacy-policy decisions · waiving a law above · changing a
  recorded decision. One Summary batch per gate moment, ≤4 questions.
- **DECIDE-ONCE — ask once in the plan chat, record in
  `docs/DECISIONS.md`:** stack tier, languages/locales, domain choice,
  monetization (or none), scope cuts, time budget, design direction,
  analytics choice (none is a valid answer). Re-asking a recorded answer
  is a defect.
- **DEFAULT — never ask:** researchable facts (research, cite source +
  date) · reversible implementation choices (log under Agent decisions) ·
  anything already answered in chat or docs · taste with an obvious
  default.

## GitHub authority and approval gate

These process rules supplement the 15 laws; they do not change their
wording. They are the web-shaped copy of AppFlow's
[GitHub authority section](../RULES.md) — **commit identity rules live
there and are not repeated here** (including the pre-authorized author
addresses; never copy them into a site repo).

- **Branch discipline:** work only on the assigned session branch. Never
  create or switch branches, push `main`, force-push, or
  `git reset --hard`. Commit and push only the assigned branch when the
  requested work calls for it.
- **Identity:** before committing, verify `git var GIT_AUTHOR_IDENT` and
  `git var GIT_COMMITTER_IDENT`; inspect the commit before pushing. For
  this repository, use only the author addresses listed in AppFlow's
  `RULES.md`; keep committer identity owner-approved. For a site repo, use
  only that owner's designated address; if none is available, stop and
  ask. Never use an agent's personal email or account.
- **PR approval:** no PR without the owner's explicit command in chat; no
  merge without a separate explicit command. "Open a PR" does not mean
  "merge it." Permission to edit, commit, push, or get green checks is
  not permission to deploy.
- **Release approval:** no push to `main`, no production deploy, no tag,
  no domain purchase, no DNS change without explicit owner authorization.
  The deploy job in `templates/deploy-pages.yml` runs on `main` — the
  merge itself is the release act, so it is gated by the merge gate.
- **One task at a time:** no parallel tasks, no second PR while one is
  open; check branch, tree, PRs, and CI before acting; never duplicate a
  run.
- **Expensive/destructive actions:** no dispatching paid workflows,
  deleting hosts/zones, or transferring domains without explicit
  confirmation. A green check is evidence, not release authorization.
- **Stop and report:** provide verified branch/commit/check status and
  stop at the approval gate whenever the next action is not explicitly
  authorized.
