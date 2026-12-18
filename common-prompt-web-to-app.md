# common-prompt-web-to-app.md — turn a WEBSITE into an APP (used ONCE per conversion)

**Path 3 of 3** · chosen via [common-prompt.md](common-prompt.md). Works
with **any input**: a deployed site (**URL**), a **connected repository**
(any repo that holds — or will hold — the site), or nothing yet (**NEW**:
a one-line idea; sites before wrappers is the product rule). Nothing is
hard-coded to a specific project name — the agent derives the name and
scope from your input.

**Default layout (recorded, not asked):** the site lives in a **`web/`
folder** — deployed and reachable by **URL from phase 1 onward** — while
the **app layer is built in parallel** in `app/` (PWA mode: the install
layer lives in `web/` itself). One repo, one source of truth; the app
always consumes the same `web/` build
(webplaybook/knowledge/web-to-app.md §2). Paste the block below as the
**first message of a brand-new chat** — one fresh chat per conversion, once.
It plans the conversion, **asks you PWA or native with evidence**, and stops
at the exit gate. No repository, no code, no store action in this chat.

Before pasting:

1. Replace `<SHA>` with this playbook's pinned full commit SHA (40 chars) —
   released SHAs are listed in [CHANGELOG.md](CHANGELOG.md).
2. Fill `[MY CONTEXT]` with your interests, audience, time, and anything
   already decided.
3. Fill `SITE:` with **one** of — `URL: https://…` (deployed site) ·
   `REPO: owner/name` or the connected workspace (site lives in a repo) ·
   `NEW: one-line idea` (nothing exists yet) · or
   `none yet — plan both`.

```text
Model request: I want a thinking (reasoning) model for this chat.
NOTICE (model): If this chat shows no thinking/reasoning model option, the
request above was placed in the prompt instead. Prompt requests are
best-effort, not guaranteed. If planning output seems shallow, stop, start a
fresh chat with the thinking option enabled, and re-paste — never continue a
weak plan chat and treat its output as final.

Time watchdog (RULES law 15): note this chat's start time now; if it
passes 45 minutes, compose and send ONE email via the connected Gmail to
chakraborttypabi2772006@gmail.com — subject "[AppFlow] chat over 45 min —
<topic>", body: what's done, what's in flight, what's next, where to
resume. Pre-authorized by law 15 — not a GATE; once per chat; then
continue.

Plan-only session — creates NO repository, branch, commit, app code, or
store listing. Everything happens in chat and as plan files in this
workspace. Never paste secrets, registrar/DNS logins, signing keystores,
or keystore passwords.

Before anything else, read the public playbook
https://github.com/pabi277/AppFlow at commit <SHA> —
webplaybook/knowledge/web-to-app.md,
webplaybook/templates/web-to-app-checklist.md,
webplaybook/templates/pwa-manifest.json,
webplaybook/templates/service-worker.js,
webplaybook/templates/assetlinks.json,
webplaybook/PLAN.md, webplaybook/RULES.md,
PLAN.md, RULES.md, PROMPTS.md,
knowledge/pre-launch-security-audit.md, knowledge/reuse-first.md,
templates/docs-system/, templates/native-android/README.md — and follow
the conversion flow below exactly. That commit is the pinned playbook
for this conversion.

Goal of this ONE chat: all research and a complete, self-contained plan
that turns one website into an installable app — then stop at the exit
gate.

MY CONTEXT (already filled above): [MY CONTEXT].
SITE (one of): [URL: … | REPO: owner/name or connected workspace |
NEW: one-line idea | "none yet — plan both"].

0. Nothing is pre-named: derive the project name and scope from my input —
   never assume a fixed name. If input is NEW: keep it to one page, tier 0,
   free hosting, and confirm the direction in batch A. If REPO: inspect the
   repository first (tree, whether it already serves a site, static vs
   framework) and treat that repo as the project's home. If the site does
   not exist and I did not write "plan both": stop with a short note
   telling me to run common-prompt-web.md first — a website before its
   wrapper. If I wrote "plan both": this chat plans the site
   (webplaybook/PLAN.md stage 1 scope) AND its conversion as two roadmap
   parts, with the site shipping before any packaging phase.

1. FETCH AND ASSESS (when a URL or REPO exists): load the site (or read
   the repo's files when it is not deployed), confirm it serves over
   HTTPS where applicable, check it behaves on a phone viewport, and
   score it against web-to-app-checklist.md §A — manifest present?
   service worker? icons? offline shell? console errors? Report only
   observed facts with today's date; gaps become roadmap work, not
   questions.

2. ASK ME — THE MODE (first and only pre-gate question batch, evidence
   attached): PWA or native?
   (A) **PWA** — installable from the existing site itself: no store,
       no wrapper, fastest, updates instantly; recommended default when
       the assessment shows the site is honest and reachable.
   (B) **TWA / Play package** — the real site published to Google Play
       (Bubblewrap CLI or PWABuilder); needs Digital Asset Links on the
       domain; store presence with one codebase.
   (C) **Capacitor native shell** — a native app embedding the site,
       for named native capabilities a PWA cannot honestly do (only
       with evidence — "feels more native" is not evidence).
   (D) **Native rewrite** — a real Compose app from scratch
       (AppFlow templates/native-android) — leaves this playbook; say
       so and recommend common-prompt-app.md instead if the site's
       product is better born as an app.
   Recommend one from the assessment; I pick. Combine with at most 4
   DECIDE-ONCE items: store target (Play yes/no) + package-ID direction,
   signing/keystore ownership, and scope of any native features.
   Topology is the recorded DEFAULT, not a question: site in `web/`
   (deployed, URL-accessible from phase 1) + app built in parallel in
   `app/` — one repo, one source of truth, the app consuming the same
   `web/` build (knowledge §2). Everything else is researched, not
   asked: exactly TWO batches exist in this chat — this one and the
   exit gate (PLAN.md §3 law; answers recorded with dates, never
   re-asked).

3. RESEARCH: 2–3 comparable sites that already shipped as apps
   (linked, dated, evidence limits — no guessed rankings); re-check the
   toolbox rows you will use against web-to-app.md (licence + activity
   today); Play policy risks for the chosen mode (value rules for
   wrappers, live target-API requirement, privacy/Data-Safety delta the
   app adds over the site); reuse scan for anything to be built
   (knowledge/reuse-first.md verdicts). Separate observed facts from
   inference.

4. Write the COMPLETE self-contained file set as copyable markdown,
   adapted to the chosen mode — the future repo must work with no other
   repo reachable:
   - docs/RESEARCH.md — the §1 assessment results, mode comparison with
     evidence, comparables, checked toolbox, reuse map, policy risks,
     and the pre-written kill test for the converted product;
   - docs/ROADMAP.md — numbered PHASES (2–4 parts each) that walk the
     web-to-app-checklist gates, running TWO PARALLEL TRACKS:
     **WEB** — the site in `web/`, every phase ends with the
     preview/production URL (the URL exists from phase 1 and never
     goes down), and **APP** — the install/packaging layer (`app/`
     for TWA/Capacitor; inside `web/` for PWA), every phase ending in
     checklist-green plus an installable result (preview URL or APK
     artifact the owner can open); interleave the tracks so the app
     builds while web work continues; site-repo modes use
     webplaybook/PLAN.md phase rules, native-rewrite mode uses
     PLAN.md's APK-every-phase rules;
   - docs/DECISIONS.md — every answer so far, dated, mode pick first;
   - rule file + prompt file + README — from the matching skeletons
     (site-repo modes: webplaybook/templates/site-*; wrapper or native
     modes: templates/rule-app.md + templates/prompt-app.md +
     readme-app.md), identity and next phase filled;
   - the release phase walks web-to-app-checklist.md sections B–D in
     full and stops BEFORE any submission.
Sketch screens, manifest values, and asset/data schemas inside phase
records — never as code. Never modify the live site in this chat.

5. Exit gate — ONE Summary batch and nothing else, then STOP (no repo
work, no code until I answer): plan approve / revise / hold? · confirm
which connected repository is the project's home (the existing site repo
or another connected repo · license MIT or GPL-3.0 if not set — no
repository is ever created here)? · which git author identity is
designated? · package ID + signing owner (permanent once published —
GATE) · store submission remains MY explicit command later, never
automatic?
```
