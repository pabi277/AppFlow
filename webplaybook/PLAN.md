# Plan first — one plan chat, then one phase per chat

> The 1st chat is **plan only**: all research, the selection, and the plan
> docs — nothing is created in it. Execution starts only after the plan
> gate and runs **one phase per chat**. **Every phase ends with a deployed
> preview URL** so progress is visible. Question rule everywhere: **ask
> less, gate always** (§3). The playbook is frozen reference; the site
> lives by its own `site-prompt.md` (§6).

## 1. The two-stage law

| Stage | Chats | Creates | Ends with |
|---|---|---|---|
| **1 · PLAN** | exactly one (P0) | research + plan docs as chat deliverables | one exit Summary gate (§4), then stop |
| **2 · EXECUTE** | one per phase | bootstrap of the connected repo (phase 0), then one working increment per chat | green checks + **deployed preview URL** + docs updated + report; merge gate in [RULES](RULES.md) |

- **One connected repo, never a new one mid-flow.** The owner connects the
  repository the site lives in before work starts (an empty/new repo the
  owner created, or the repo already holding the site). The plan chat
  creates nothing; stage 2 bootstraps and every phase runs **in that same
  connected repository**. No step anywhere authorizes creating a repository —
  if no repo is connected, the agent stops and asks the owner to connect one.
- No repository, no site code, no domain purchase, no DNS/hosting action
  in the plan chat.
- After the owner picks a direction, research the **2–3 closest live
  comparable sites**: what they do well, where they fail (slow, confusing,
  inaccessible, ad-choked), the exact search phrases they win for, check
  dates, and evidence limits. Recommend **one to study**; pause for the
  owner's notes/observations before finalizing the design brief. Study
  behavior and structure — **never copy code, text, images, or a
  distinctive layout** (clean-room: notes and citations only).
- The plan chat runs the **reuse scan** (`knowledge/reuse-web.md`) for
  the whole site: stack tier, components/UI base, fonts/icons, forms/
  tooling — so the roadmap is priced on reuse, not on writing everything.
- Design is benchmarked first: the owner approves a design direction
  (reference sites + tokens) **before** build phases, recorded in
  `docs/RESEARCH.md` — the web analog of AppFlow's UI-reference gate,
  kept lighter because a static site has fewer screens. The approved
  direction also records a **motion direction**: the reference sites'
  motion character and this site's motion personality (soft/calm ↔
  cyber/loud), per `knowledge/motion-alive.md` — scored as Visual Pass
  dimension 6.
- The reference step also freezes **`docs/WEBSITE.md`** — the
  page-by-page spec: every page of the site described (purpose, content,
  key elements, SEO/AI notes). Every site built from this playbook ships
  the two-face dedicated website by default — a rich human face (images,
  heavy CSS, animation, filters) and a simple AI face (`answers.html` +
  `llms.txt`, all Q&A together, FAQ JSON-LD) — see
  [knowledge/dedicated-website.md](../knowledge/dedicated-website.md).
- Phases run in order; a new phase starts only when the previous one is
  recorded done (or explicitly held by the owner).

## 2. The site docs system — the self-contained set

Drafted in the plan chat and committed to the site repo **before any site
code**, so the repo works without any other repo. Skeletons:
`webplaybook/templates/` and AppFlow's
[`templates/docs-system/`](../templates/docs-system/) (copied at
bootstrap):

| File | Holds |
|---|---|
| `README.md` | what the site is (from `templates/site-readme.md`, provenance line kept) |
| `site-rule.md` (repo root) | **the site's operating manual** — laws, merge gate, question policy, invariants, definition of done (self-contained; `templates/site-rule.md`) |
| `site-prompt.md` (repo root) | **the self-contained continuation prompt** — pasted into the next chat, updated at every phase end (§6; `templates/site-prompt.md`) |
| `docs/RESEARCH.md` | options + evidence with check dates, rejected options + reasons, the 2–3 comparable sites, the reuse map, hosted-service review if needed, the design direction/tokens + motion direction, the pre-written kill test |
| `docs/ROADMAP.md` | numbered **phases** in execution order; one phase = one chat; status 📋 · 🚧 · ✅ · ❌ (keep the row) |
| `docs/DECISIONS.md` | the dated decision log — the anti-re-ask register: owner decisions, law waivers, agent decisions, shipped licences |
| `docs/WEBSITE.md` | the **page-by-page spec** — every page of the site, described (purpose, content, key elements, SEO/AI notes); required at the reference step |
| `docs/phases/NN-<slug>.md` | one record per phase: parts, evidence (`file:line`), what shipped, checks run, **what the preview URL shows** |

That is the whole set — nothing else is needed from anywhere.

### Phase sizing (decent chunks, not slivers)

- A phase is **one whole capability** (e.g. "home + about pages",
  "component library + responsive nav", "SEO + share cards"), split into
  2–4 parts listed in its phase record.
- **The phase count is not fixed — it follows the owner's time budget and
  the project's size:** short time budget → **fewer, bigger** phases
  (merge until the count fits the budget); default → **9–12 phases** for
  a v1 including bootstrap; very big projects → **more than 12** — the
  roadmap grows with the scope, never with a cap.
- Anything smaller than about half a day joins a neighboring phase.
- Post-launch bugs get their own small fix chats — no phase needed.

Borrowed from AppFlow's culture, kept light:

- Evidence before hypothesis: claims carry `file:line` reads, Lighthouse
  numbers, or named sources with check dates.
- Rejected options stay recorded so later chats never re-litigate them.
- Cancelled rows stay visible (❌), never deleted.
- Facts (check ids, deploy shas, Lighthouse scores) are read from CI/the
  host by the **next** change — never guessed in the change that causes
  them.
- Docs ride with the code commit they describe.

## 3. Question policy — ask less, gate always

Three classes. When in doubt: decide reversibly and record, don't ask.
The class lists (web-shaped) live in [RULES.md](RULES.md) "Question
policy" — same mechanics as AppFlow:

### GATE — always ask; never act without an explicit yes

- confirming the Arena-connected repository as this site's product repo
  (license if not already fixed)
- site name + domain — permanent once publicized
- git author identity designated for this repo
- license choice (MIT or GPL-3.0) if not already fixed
- open a PR · merge · push to `main` · production deploy · tag ·
  dispatch a paid/destructive workflow
- money: domain purchase, paid hosting/tools, anything that spends
- registrar/DNS changes; analytics/tracker install
- legal/privacy decisions; waiving any RULES law (the ask names it)
- changing any answer already recorded in `DECISIONS.md`

**How to ask:** one Summary batch at the gate moment, ≤ 4 questions, each
naming its gate. Never a second batch for the same gate.

### DECIDE-ONCE — ask during the plan chat only, then record

Stack tier · languages/locales · domain strategy (free subdomain vs
purchase) · monetization (or none) · analytics (none is valid) · scope
cuts · time budget · design direction.

- Ask in **one** batch (≤4) at the point the plan needs the answer.
- Record in `docs/DECISIONS.md` with its date **the moment it is given**.
- Later chats read `DECISIONS.md` before asking anything. Re-asking a
  recorded answer is a defect, not caution. Changing one is a GATE.

### DEFAULT — never ask

Facts you can research (cite source + check date; name the gap if thin) ·
reversible implementation choices (log under "Agent decisions", marked
reversible on objection) · anything already answered in chat or docs ·
taste with an obvious default.

### Hygiene (all stages)

- Before any question: read `docs/DECISIONS.md` + `docs/ROADMAP.md` (or
  the plan in chat). If the answer is there, use it silently.
- If an answer would not change the plan or the code, it is not a question.
- At most one question batch per gate moment per chat.

## 4. The plan chat's exit gate (one Summary, then stop)

1. Plan: approve / revise / hold?
2. Confirm the Arena-connected repository as this site's product repo?
   (license MIT/GPL-3.0 if not yet set — no repository is ever created here)
3. Which git author identity is designated for this repo?
4. Site name + domain strategy (subdomain now / buy later — purchase is
   its own money gate when it happens)?

The DECIDE-ONCE batch is asked earlier in the same chat — not at this
gate. Then stop. No bootstrap, no code until the owner answers this gate.

## 5. Phase chats (one phase per chat, preview URL every time)

First message of every phase chat is the site's own **`site-prompt.md`**
pasted as it stands (§6), followed by the owner's command, e.g.
`start phase 2`.

Each phase chat ends with **all** of:

1. every part of the phase implemented; its "Done means" cell in
   `ROADMAP.md` is the acceptance test; no feature outside this phase;
2. CI green on the push, and the **preview deployment of this branch
   (or the host's PR preview / Actions artifact) live** — the owner opens
   a URL and sees this phase's increment (it is progress, not a launch);
3. `docs/phases/NN-<slug>.md` written (including a line on **what the
   preview shows**), the roadmap row's status updated;
4. `site-prompt.md` updated in the same commit (state, check status,
   preview URL, next phase);
5. a short report (run id, tip sha, preview URL, what is now visible);
6. **the next-chat prompt printed IN CHAT** — one fully-filled copyable
   block **opening with the Model request + NOTICE (model) lines verbatim**
   (from `webplaybook` conventions: next phase, its parts and
   "Done means", decisions never to re-ask, check/preview facts); the
   owner copies it from the chat and never opens GitHub to continue;
   `site-prompt.md` remains the durable backup;
7. and a stop at the merge gate.

Quality is proven without a human clicking around: the phase's **checks
gate** (`knowledge/quality-gates.md` — links, HTML validity, budgets) and
the **Visual Pass** (`knowledge/visual-pass.md` — this phase's UI scored
≥7 on each of
six dimensions and ≥48/60 overall against the approved design —
dimension 6 is motion & aliveness per `knowledge/motion-alive.md`;
scores in the phase record; fail → fix, re-score) are part of "Done
means". The
owner's look at the preview URL is a look, not
a test the phase waits for; the final hands-on pass happens once, at the
launch gate.

The launch phase completes [templates/launch-checklist.md](templates/launch-checklist.md)
before any production domain goes live. Detailed review notes stay in an
ignored local file if sensitive; the phase record keeps only a safe
summary.

## 6. Frozen playbook, self-contained site

- **The site repo depends on nothing.** Its `site-rule.md` holds the laws,
  its `site-prompt.md` the living state, its `docs/` the plan and
  decisions. A later chat works from this repo alone.
- **The playbook is frozen reference and provenance.** A site pins one
  full SHA at bootstrap; its copied snapshot is never edited in the site
  repo. Site work never waits on a playbook change — the playbook changes
  only by deliberate owner review ([MAINTENANCE](../MAINTENANCE.md) and
  [webplaybook/MAINTENANCE.md](MAINTENANCE.md)).
- The owner pastes `site-prompt.md` into the next chat and says
  `start phase N` — or reports a bug. The pinned SHA stays in the
  provenance line, for history, not for reading.
