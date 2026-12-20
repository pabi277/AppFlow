# Copy-paste prompt library — web playbook

Replace bracketed fields before sending. Each prompt assumes the site repo
has already frozen `webplaybook/knowledge/` and `webplaybook/templates/`
from a pinned playbook commit.

**Change-control prefix:** every prompt below assumes the GitHub authority
and approval gates in [RULES.md](RULES.md) (assigned branch only · verify
identity with `git var` · no PR/merge/`main` push/production deploy/
domain purchase/DNS change without an explicit command · one task at a
time · stop at the gate). If your host does not read `RULES.md` with the
repo, prepend that paragraph verbatim; do not paraphrase it per prompt.
Never paste secrets, registrar logins, DNS tokens, or real analytics IDs
into prompts.

Every prompt also assumes the question policy in [PLAN.md](PLAN.md) §3:
**ask less, gate always** — read `docs/DECISIONS.md` before asking
anything; GATE items are asked (one Summary batch), everything else is
researched, defaulted, or recorded once and never re-asked.

## P0 — plan-only first chat (research + plan docs)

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

Plan-only session (webplaybook/PLAN.md stage 1): do NOT create any
repository, branch, commit, or site code. Follow PLAN.md §2 (docs system),
§3 (question policy), §4 (exit gate).
Question policy: record every answer with its date the moment it is given
(docs/DECISIONS.md); never re-ask a recorded answer; researchable facts
are researched and cited; reversible choices are agent-decisions logged as
reversible on objection. Exactly two question batches in this chat:
(A) direction pick + ≤4 DECIDE-ONCE items with the comparison table,
(B) the exit gate. Nothing else is asked.
1. Research the direction with evidence: audience + job, exact search
phrases (country/date), 2-3 live comparable sites (linked, dated — what
they do well, where they fail, evidence limits; no guessed rankings), and
a distinct honest v1 sized to the recorded time budget. If I gave no idea,
offer 2-3 differentiated directions; recommend, never choose for me.
2. Batch (A): my pick + decide-once items (stack tier, languages/locales,
domain strategy, monetization/analytics — none is valid —, scope cuts,
time budget — mine to set, recorded the moment I give it; no fixed ceiling).
3. Clean-room comparable study (notes/citations only — never copy code,
text, images, or a distinctive layout), then the reuse scan
(webplaybook/knowledge/reuse-web.md): per capability (stack tier,
components/UI, fonts/icons, forms/tooling) a verified candidate with
licence + activity checked today and a DEPEND/ADAPT/STUDY/BUILD/REJECT
verdict; rejected candidates stay listed.
4. Write the complete file set as copyable markdown blocks
(webplaybook/PLAN.md §2): docs/RESEARCH.md (evidence + comparables +
reuse map + design direction/seed tokens — applying any owner design
inputs, captured good-CSS sites and owner-generated mockup images, per
knowledge/owner-design-inputs.md — + pre-written kill test),
docs/ROADMAP.md (phases 2-4 parts each; count follows my time budget —
short budget → fewer/bigger, default 9-12, very big projects more; every "Done means"
ends in green checks + preview URL, launch phase walks
templates/launch-checklist.md), docs/DECISIONS.md (dated; waivers
separate), site-rule.md, site-prompt.md, README.md — all filled from
templates. Sketch pages/sitemap/content schema inside phase records,
never as code.
5. Batch (B), one Summary, then STOP: plan approve/revise/hold? ·
confirm the Arena-connected repository as this site's product repo
(license MIT/GPL-3.0 if not set — no repository is ever created here)? ·
git author identity for this repo? · site name + domain strategy? No
bootstrap, no code until I answer.
```

## P1 — bootstrap (stage 2)

```text
Proceed only after I explicitly selected a direction and answered the
plan gate. In the Arena-connected repository (the same repo all along —
nothing is ever created here), before any site code, read the playbook at
pinned commit
[PLAYBOOK_SHA] and follow webplaybook/START.md: copy
webplaybook/knowledge/ + webplaybook/templates/ as a frozen snapshot
(provenance line in README.md, commit "Bootstrap web playbook snapshot
<sha>"), then commit the plan docs (docs/RESEARCH.md, ROADMAP.md,
DECISIONS.md from templates/docs-system/), site-rule.md from
templates/site-rule.md, and site-prompt.md from templates/site-prompt.md
— all before any site code, on the session branch. Then fill
templates/site-readme.md as README.md, create the site LICENSE
(MIT or GPL-3.0), drop in templates/starter-index.html as index.html
(rebranded: name, description, frozen seed colors) and
templates/robots.txt, copy templates/deploy-pages.yml to
.github/workflows/, and get CI green with the first deployment URL live.
No secrets, registrar logins, or real analytics IDs in git. Stop and
report the exact checks that passed and the preview URL; do not merge or
point a production domain without my approval.
```

## P2 — run one phase (ends with a preview URL)

```text
Continue the site plan. This repo is self-contained: obey its own
site-rule.md and read docs/ROADMAP.md and docs/DECISIONS.md before asking
or deciding anything — never re-ask a recorded answer; ask GATE items
only, one Summary batch per gate.
Implement phase [N] ONLY — all its 2-4 parts, no feature outside this
phase; its "Done means" cell is the acceptance test. Evidence before
hypothesis: cite file:line reads (and Lighthouse numbers when relevant)
against the current tree. Reuse first: run the phase's reuse scan
(frozen knowledge/reuse-web.md) before building any part and open the
phase record with its "Reused" verdicts; log newly shipped licences in
DECISIONS.md.
Update docs with the code: phase status in ROADMAP.md, write
docs/phases/NN-<slug>.md from templates/docs-system/PHASE_RECORD.md
(including what the preview URL shows and this phase's Visual Pass scores),
log decisions, and update
site-prompt.md in the same commit. Commit and push the session branch,
get CI green and the Visual Pass (knowledge/quality-gates.md — links,
validity, budgets; plus knowledge/visual-pass.md: score this phase's UI
against the approved
design, six dimensions ≥7 each and ≥48/60 (dimension 6 = motion &
aliveness, knowledge/motion-alive.md), scores in the phase record;
fail → fix, re-score; no human device test gates a phase), and confirm the
preview deployment for
this branch is live with the new content. Then report run id, tip sha,
preview URL, and what is now visible — then PRINT THE NEXT-CHAT PROMPT IN
THIS CHAT as one fully-filled copyable block — opening with the Model
request + NOTICE (model) lines verbatim (as in templates/site-prompt.md)
— (next phase, its parts and
verbatim "Done means", decisions never to re-ask, check/preview facts).
I copy the next chat's start from this chat; do not make me open GitHub.
Then stop at the merge gate.
```

## P3 — launch gate

```text
Release prep only, per docs/ROADMAP.md's launch phase. Walk
templates/launch-checklist.md item by item against the shipped commit:
green CI, links, HTML validity, perf/a11y budgets, HTTPS + headers,
favicon/OG/robots/sitemap, mobile + keyboard pass, privacy truthfulness
(any tracker? — tracker install is a GATE and needs my explicit yes),
contact/ownership visible, content fact-checked by me, domain/DNS plan
(registrar/DNS changes and any purchase are separate GATES). Report
go/no-go: every green item, every blocker, every CAN'T VERIFY, with dates
and evidence. Then STOP — no production deploy, no DNS change, no domain
purchase without my explicit command in chat.
```

## P4 — iterate, measure, or kill

```text
Compare the first [N] weeks of [SITE] against the pre-written kill test
in docs/RESEARCH.md and the anonymized numbers below. Separate observed
facts from interpretation; include visitors, top pages, sources, bounce/
engagement, conversions (if any), with date ranges and denominators and
the tool that produced them (state the tool's limits). Tiny samples and
reporting lag count as uncertainty, not signal. Recommend exactly one:
ship the next site, iterate once on a specific verified blocker, or retire
the site (redirect/halt per site-rule.md). Do not invent thresholds after
seeing results, recommend endless polishing, or add trackers I did not
approve. Cite the kill test and state what evidence would change the
verdict.
[PASTE AGGREGATED NUMBERS ONLY — NO USER-LEVEL DATA]
```
