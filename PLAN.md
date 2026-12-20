# Plan first — one plan chat, then one phase per chat

> The 1st chat is **plan only**: all research, the selection, and the plan docs
> — like CodeC's `docs/` system, scaled to a small app. Nothing is created in
> it. Execution starts only after the plan gate, and it runs **one phase per
> chat** — a phase is a decent chunk of work (2–4 parts), not a sliver, so v1
> finishes in a bounded run of chats sized by the time budget.
> **Every phase ends with a downloadable APK**
> so progress is visible. Question rule everywhere: **ask less, gate always**
> (§3). AppFlow is frozen reference; the app lives by its own `prompt.md` (§6).

## 1. The two-stage law

| Stage | Chats | Creates | Ends with |
|---|---|---|---|
| **1 · PLAN** | exactly one (P0) | research + the plan docs as chat deliverables | one exit Summary gate (§4), then stop |
| **2 · EXECUTE** | one per phase | bootstrap of the connected repo (phase 0), then one working increment per chat | CI green + **downloadable APK artifact** + docs updated + report; merge gate in [RULES](RULES.md) |

- **One connected repo, never a new one mid-flow.** The owner connects the
  repository the project lives in before work starts (an empty/new repo the
  owner created, or the repo already holding the product). The plan chat
  creates nothing; stage 2 bootstraps and every phase runs **in that same
  connected repository**. No step anywhere authorizes creating a repository —
  if no repo is connected, the agent stops and asks the owner to connect one.
- No repository, no app code, no Play Console/account action in the plan chat.
  The owner may install a free public comparator from its official Google Play
  listing; no payment, account change, or third-party APK/sideload is part of
  this research step.
- After the owner selects an app direction, research the **top 2–3 closest
  Google Play comparables** (India Play listing links, search phrase, check
  date, visible ratings/review themes and evidence limits; never present an
  unverified store rank as fact).
  Recommend one for the owner to install and use; pause for their screenshots
  and observations before finalizing the visual brief. This is a research
  handoff, not another DECIDE-ONCE question batch.
- **Third-party reference handling:** use the owner's screenshots only as
  temporary private design context. Never commit or push them to GitHub (even
  a private app repo); if a working copy is needed, keep it in an ignored
  `design/private-play-reference/` and verify it is ignored before use. Keep
  only clean-room behavior notes, citations, and the app's own tokens/spec in
  `docs/`. Keep ignored local copies available through completion and approval
  of all app UI phases, then remove them from the workspace; do not delete the
  owner's originals. The durable, clean-room UI spec remains in GitHub. Never
  copy competitor code, text, icons, assets, or distinctive screen composition.
- The plan chat also runs the **reuse scan** (`knowledge/reuse-first.md` §2)
  for the whole app — architecture base, ONE UI base sample, data, and
  ads/billing — so the roadmap is priced on reuse, not on writing everything.
  If evidence justifies a hosted provider, record its offer and risks separately
  using `knowledge/free-tier-service-discovery.md`; never infer free terms.
  Hand-building anything the scan has not covered is not planned work.
- **UI is benchmarked, then designed on the web** (`knowledge/ui-reference-site.md`):
  after the app-direction pick, the owner receives 2–3 similar Play listings,
  installs/uses a selected comparator, and supplies screenshots/notes. In
  Phase 0 the disposable phone-shaped app-specific reference site is built,
  **owner-approved in chat, and its tokens frozen** in `docs/UI-REFERENCE.md`
  — before any app UI code beyond the hello screen. Competitor screenshots
  are temporary, private, never committed, and kept locally through all UI
  implementation phases; remove working copies after the final UI approval.
  Only clean-room notes/specification remain in GitHub. No UI phase
  builds against an unapproved reference.
- **The dedicated website (two faces) is a required phase.** Every app this
  playbook ships also has a dedicated website inside the app repo — a rich
  human-facing landing page (images, heavy CSS, animation, filters) and a
  simple AI-facing page (`answers.html` + `llms.txt`) that answers every
  question anyone asks about the app, all together, structured for answer
  engines. Built after bootstrap — typically phase 1 — from the
  page-by-page spec produced at the reference step:
  **`docs/WEBSITE.md`** (every page described — purpose, content, SEO/AI
  notes). The same reference step fully describes the app's screens via
  `docs/UI-REFERENCE.md`. One repo per product — the site lives in
  `website/` in the same app repo, never a second repo. See
  [knowledge/dedicated-website.md](knowledge/dedicated-website.md).
- Phases run in order. A new phase starts only when the previous phase is
  recorded done (or explicitly held by the owner).

## 2. The app docs system — the self-contained set

These files, drafted in the plan chat and committed to the app repo **before
any app code**, make the repo workable **without any other repo**. Skeletons
live in `templates/` (`docs-system/`, `rule-app.md`, `prompt-app.md`,
`readme-app.md`) and are frozen into the repo at bootstrap. App **code**
starts from `templates/native-android/` — a complete Kotlin + Jetpack
Compose starter (wrapper, CI-ready build, zero-permission hello screen,
current pinned versions — anatomy and first-run traps in
`knowledge/native-android.md`) — instead of an empty directory:

| File | Holds |
|---|---|
| `README.md` | what the app is (from `templates/readme-app.md`, provenance line kept) |
| `rule.md` (repo root) | **the app's own operating manual** — laws, merge gate, question policy, work cycle, invariants, definition of done. Self-contained: authoritative even if AppFlow is unreachable (`templates/rule-app.md`) |
| `prompt.md` (repo root) | the **self-contained continuation prompt** — paste it into the next chat; updated at every phase end (§6, `templates/prompt-app.md`) |
| `docs/RESEARCH.md` | 3–5 evidence-backed options (links + check dates), the niche verdict line, **rejected options with reasons**, the pre-written kill test, dated 2–3 Play comparables, and the **reuse map** (`knowledge/reuse-first.md`) |
| `docs/UI-REFERENCE.md` | the **UI design specification**: chosen web reference stack, every screen+state, frozen tokens, web→Compose mapping, owner approval record, deliberate native adaptations, and dated Play comparator/clean-room notes (never competitor screenshots) (`templates/docs-system/UI_REFERENCE.md`; workflow: `knowledge/ui-reference-site.md`) |
| `docs/ROADMAP.md` | numbered **phases** in execution order; one phase = one chat; status 📋 planned · 🚧 in progress · ✅ done · ❌ cancelled (keep the row) |
| `docs/DECISIONS.md` | the dated decision log — **the anti-re-ask register**: owner decisions, law waivers, agent decisions |
| `docs/WEBSITE.md` | the **dedicated website page-by-page spec** — every page of the dedicated website (human face + AI face + any others), its purpose, content, key elements, and SEO/AI notes; required at the reference step |
| `docs/phases/NN-<slug>.md` | one record per phase: its parts, evidence (`file:line`), what shipped, tests, **what the APK shows**; release-readiness records a safe summary of the pre-launch security review |

That is the whole set — nothing else is needed from anywhere.

### Phase sizing (decent chunks, not slivers)

- A phase is **one whole capability** of the app (e.g. "editor with file CRUD",
  "terminal UX", "ads + ad-free purchase"), split into **2–4 parts** listed in
  its phase record. Each part is verifiable; the phase lands as one increment.
- **The phase count is not fixed — it follows the owner's time budget and
  the project's size:**
  - short time budget → **fewer, bigger** phases (merge until the count
    fits the budget);
  - default → **9–12 phases** for a v1, including bootstrap;
  - very big projects (large apps, ambitious scope) → **more than 12**;
    the roadmap grows with the scope, never with a cap.
- Anything smaller than about half a day of work joins a neighboring phase.
  Split a phase only when it genuinely cannot land in one chat, and record why.
- Bugs reported later are their own small fix chats — they don't need phases.

Borrowed from CodeC's culture, kept light:

- Evidence before hypothesis: claims carry `file:line` reads or named sources
  with check dates.
- Rejected options stay recorded so later chats never re-litigate them.
- Cancelled rows stay visible (❌), never deleted.
- Facts (version codes, checksums, CI runs, merge shas) are read from the
  repository by the **next** change — never guessed in the change that causes
  them.
- Docs ride with the code commit they describe.

## 3. Question policy — ask less, gate always

Three classes. When in doubt: decide reversibly and record, don't ask.

### GATE — always ask; never act without an explicit yes

Permanent, external, money, or owner-reserved (this list also restates
[RULES](RULES.md) "GitHub authority and approval gate"):

- confirming the connected repository as this app's product repo (and its
  license if not already fixed)
- app name + package ID — **permanent once published**
- git author identity designated for this repo
- license choice (MIT or GPL-3.0) if not already fixed
- open a PR · merge · push to `main` · release · publish · deploy · submit to
  Play · tag · dispatch an expensive/destructive workflow
- money in any form (ad accounts, paid SDKs or services, any spending)
- legal, tax, store-account actions, and anything with tester personal data
- waiving or rewriting a RULES.md law (any law — the ask names it)
- changing any answer already recorded in `DECISIONS.md`

**How to ask:** one Summary batch at the gate moment, ≤ 4 questions, each
naming its gate ("the gate START.md stage 1 puts in front of any repo"). Never
a second batch for the same gate.

### DECIDE-ONCE — ask during the plan chat only, then record

Product-shaping choices the plan cannot honestly assume: target languages/
locales, monetization model, scope cuts, time budget, design direction.

- Ask them in **one** batch (≤ 4) at the point the plan needs the answer.
- Record every answer in `docs/DECISIONS.md` with its date **the moment it is
  given** (in chat, before the files exist — then paste into the file).
- Later chats read `DECISIONS.md` before asking anything.
  **Re-asking a recorded answer is a defect, not caution.** Changing one is a
  GATE.

### DEFAULT — never ask

- Facts you can research — research, cite source + check date; name the gap if
  evidence is thin instead of asking the owner to fill it.
- Reversible implementation choices — decide, log under "Agent decisions" in
  `DECISIONS.md`, marked reversible on objection.
- Anything already answered in this chat or these docs — record it, use it.
- Taste with an obvious default — take the default, note it.

### Hygiene (all stages)

- Before any question: read `ROADMAP.md` + `DECISIONS.md` (or the plan in
  chat). If the answer is there, use it silently.
- If an answer would not change the plan or the code, it is not a question.
- The owner may say "decide X yourself" — that becomes an agent-decision entry.
- At most one question batch per gate moment per chat.

## 4. The plan chat's exit gate (one Summary, then stop)

1. Plan: approve / revise / hold?
2. Confirm the Arena-connected repository as this app's product repo?
   (license MIT/GPL-3.0 if not yet set — no repository is ever created here)
3. Which git author identity is designated for this repo?
4. Working name + package ID? (package ID is permanent once published; the
   official Play title goes to AppFlow's `APP_LIST.md` only when confirmed)

The DECIDE-ONCE batch is asked earlier in the same chat — not at this gate.
Then stop. No bootstrap, no code until the owner answers this gate.

## 5. Phase chats (one phase per chat, APK every time)

First message of every phase chat is the app's own **`prompt.md`**, pasted as
it stands (§6) — it already carries the rules digest and the state — followed
by the owner's command, e.g. `start phase 3`.

Each phase chat ends with **all** of:

1. every part of the phase implemented; its "Done means" cell in `ROADMAP.md`
   is the acceptance test, and no feature outside this phase may be added;
2. CI green, the **Visual Pass** scored for this phase's UI (six
   dimensions ≥7 each, ≥48/60 against the frozen reference —
   `knowledge/visual-pass.md`; dimension 6 = motion & aliveness per
   `knowledge/motion-alive.md`; fail → fix, re-score; scores
   in the phase record), and the run's **`app-progress-apk` artifact
   downloadable** — the
   owner can sideload it and see this phase's increment (it is progress, not a
   release);
3. `docs/phases/NN-<slug>.md` written (including a line on **what the APK
   shows**), the roadmap row's status updated;
4. `prompt.md` updated in the same commit (state, CI run, APK note, next
   phase);
5. a short report (run id, tip sha, APK artifact name, what is now visible);
6. **the next-chat prompt printed IN CHAT** — one fully-filled copyable
   block from `templates/next-chat-prompt.md` (next phase, its parts and
   "Done means", decisions never to re-ask, CI/APK facts). The owner
   copies the next chat's start from the chat itself; they never have to
   open GitHub, the branch, or any file to get it. `prompt.md` in the
   repo remains only the durable backup if a chat is lost;
7. and a stop at the merge gate.

The release-readiness phase also completes the applicable checks in
[`knowledge/pre-launch-security-audit.md`](knowledge/pre-launch-security-audit.md)
before any production submission. Detailed findings stay in an ignored,
local-only `SECURITY-AUDIT.md` and are deleted after fixes; the phase record
contains only a safe summary. No Critical/High finding may remain open at the
production gate.

Quality is proven **without device tests**: the phase's no-device gate
(`knowledge/fast-quality-no-device.md` §1 — unit + screenshot + lint in
CI) is part of "Done means". The owner's sideload look at
`app-progress-apk` is a look, not a test the phase waits for; the one
short real-device pass happens once, before production (§3 of that file).

## 6. Frozen playbook, self-contained app

- **The app repo depends on nothing.** Its `rule.md` holds the full laws
  (branching, merge gate, question policy, work cycle, invariants), its
  `prompt.md` the living state and continuation instruction, its `docs/` the
  plan and decisions. A later chat works from this repo alone.
- **AppFlow is frozen reference and provenance.** An app pins one full SHA at
  bootstrap; its copied `templates/` + `knowledge/` snapshot is never edited
  in the app repo. App work never waits on an AppFlow change — AppFlow itself
  changes only by deliberate owner review ([MAINTENANCE](MAINTENANCE.md)).
- The owner pastes `prompt.md` into the next chat and says `start phase N`
  — or reports a bug. The pinned playbook SHA stays in the provenance line
  and `rule.md` header for history, not for reading.

## 7. The output amplifier — connected apps

The three stages above are unchanged. With the owner's services connected
(GitHub CLI through Vercel — see [CONNECTIONS.md](CONNECTIONS.md)), the
same phases can **maximize their output**: glanceable mirrors in Sheets and
Notion, an owner-facing brief in Docs, private artifacts in Drive, a per-phase
preview URL in Vercel (web track), a launch deck in Slides at release, a
notification draft in Gmail, and an optional triage board in Linear.

The doctrine is strict and small: the repo stays the single source of truth;
every mirror is owner-approved; nothing sends mail, shares, deploys
production, or merges a PR without an explicit owner command — connectors are
tools, not permission. Facts are read from the service or the repo by the
change that needs them, never guessed. The printed next-chat prompt carries
the mirror locations at every phase end (see CONNECTIONS.md) so the next
chat never has to re-discover them. And everything above runs at
**₹0 — free tiers only**; a paid plan or custom domain is a money GATE,
never a convenience. The amplifier is lean by design: living mirrors updated
in place, stale working files deleted (Drive: the flow's own files only —
never the owner's backups), storage checked before anything is uploaded
(see [CONNECTIONS.md](CONNECTIONS.md)).
