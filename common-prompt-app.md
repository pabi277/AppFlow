# common-prompt-app.md — start a NEW native Android app (used ONCE per app)

**Path 1 of 3** · chosen via [common-prompt.md](common-prompt.md). Paste the
block below as the **first message of a brand-new chat** — one fresh chat per
app, once. It launches the plan-only first chat ([PLAN.md](PLAN.md) stage 1):
all research, the selection, and the complete self-contained plan file set —
then it stops at the exit gate. No repository and no code exist at this point.

Before pasting:

1. Replace `<SHA>` with this playbook's pinned full commit SHA (40 chars) —
   released SHAs are listed in [CHANGELOG.md](CHANGELOG.md).
2. Fill `[MY CONTEXT]` with your interests, experience, target users,
   languages, time, and anything already decided. Better context = better
   research = fewer questions.
3. Replace `[AREA, IF ANY]` with a domain (e.g. "mess bills, hostels,
   students") — or delete that sentence to let research roam free.

After the exit gate is answered, the plan docs and bootstrap land in the
**Arena-connected repository** (`rule.md`, `prompt.md`, `docs/`) — no
repository is ever created mid-flow — and **never needs this file again**.
Every later chat starts from that repo's own `prompt.md`.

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

Plan-only session — creates NO repository, branch, commit, or app code.
Everything happens in chat and as plan files in this workspace. Never paste
secrets, account IDs, tester contacts, or real ad IDs.

Before anything else, read the public playbook
https://github.com/pabi277/AppFlow at commit <SHA> — PLAN.md, START.md,
RULES.md, PROMPTS.md (P0), templates/rule-app.md, templates/prompt-app.md,
templates/native-android/README.md, knowledge/native-android.md,
knowledge/motion-alive.md, knowledge/niche-method.md, knowledge/reuse-first.md,
knowledge/free-tier-service-discovery.md, knowledge/open-source-references.md,
knowledge/app-engineering.md,
knowledge/ui-reference-site.md, knowledge/pre-launch-security-audit.md,
knowledge/owner-design-inputs.md,
and knowledge/web-ui-references.md — and follow PLAN.md stage 1 exactly. That
commit is the pinned playbook for this app.

Goal of this ONE chat: all research and a complete, self-contained plan for a
new Android app — then stop at the exit gate.

MY CONTEXT (already filled above): [MY CONTEXT]. Preferred area, if any:
[AREA, IF ANY].

1. Research 3–5 differentiated Android app opportunities for Indian users
using current Play Store evidence and knowledge/niche-method.md. For every
option report: the target user and their painful job, the exact search phrase,
country/date, linked Play listings, market crowding, and any verified review
signals. Deep-dive the leading one or two: their top five relevant listings
and ten recent one-star reviews each. Separate observed facts from inference
and state uncertainty. Include my real advantage, a distinct offline-first
v1, privacy/licensing/policy risks, plausible monetization (no revenue
promises), and a measurable kill test written before results.

After I select the app direction, research the 2–3 closest Play Store apps
for that exact idea (dated, linked listings; evidence limits; observed review
signals, no guessed rank). Recommend one for me to install and use. Pause for
my screenshots and observations before finalizing the UI brief; this is a
handoff, not an extra DECIDE-ONCE question batch. Keep screenshots private,
temporary, and never in GitHub (even private). Keep only clean-room notes in
GitHub; retain ignored local copies through all UI implementation phases, then
delete them after final UI approval. Never copy code, text, icons, assets, or
distinctive screen composition.

2. Question policy — ask less, gate always (PLAN.md §3): record every answer
with its date the moment it is given (it belongs in docs/DECISIONS.md) and
NEVER re-ask a recorded answer — that is a defect, not caution. Researchable
facts are researched and cited, not asked. Reversible choices are your
agent-decisions, logged as reversible on objection. Exactly TWO question
batches exist in this whole chat:
   (A) with the comparison table: my direction pick (combine/refine allowed)
       plus at most 4 DECIDE-ONCE items (languages/locales, monetization
       model, scope cuts, time budget — the time budget is mine to set and
       is recorded the moment I give it; no fixed ceiling);
   (B) the exit gate in step 5.
If an answer would not change the plan or the code, it is not a question.

3. Present the comparison table and recommend the strongest one or two — do
not choose for me.

4. After my pick, write the COMPLETE self-contained file set as copyable
markdown (PLAN.md §2) — the future app repo must work with no other repo
reachable:
   - docs/RESEARCH.md — options + evidence with check dates, rejected options
     with reasons, the niche verdict line, the pre-written kill test, and the
     REUSE MAP (knowledge/reuse-first.md §2 scan, whole app: architecture
     base, ONE UI base sample, data/offline, ads/billing — per capability a
     verified candidate with licence + activity checked today, and a
     DEPEND / ADAPT / STUDY / BUILD / REJECT verdict; rejected candidates
     stay listed with reasons); plus the hosted-service review only if an
     observed need exists (`knowledge/free-tier-service-discovery.md`),
     with current provider terms, limits, overage, and privacy evidence.
     Price the roadmap on reuse, not on writing everything from scratch;
   - docs/UI-REFERENCE.md — from templates/docs-system/UI_REFERENCE.md:
     the chosen UI reference stack (knowledge/web-ui-references.md §7,
     default A; DECIDE-ONCE with the design direction; apply any owner
     design inputs — captured good-CSS sites, owner-generated mockup
     images — per knowledge/owner-design-inputs.md), every screen +
     state listed, token placeholders, empty mapping table. Do NOT build
     the site in this plan chat — Phase 0 builds it, I approve it in chat,
     and tokens freeze before any app UI code (knowledge/ui-reference-site.md);
   - docs/ROADMAP.md — numbered PHASES (2–4 parts each; the phase count
     follows my time budget — short budget → fewer, bigger phases;
     default 9–12; very big projects more;
     phase 0 = bootstrap from templates/native-android/ (the Kotlin +
     Compose starter) incl. row 0-D the UI reference site + tokens
     freeze; every "Done means" cell including the downloadable APK
     that shows the phase's increment; include release-readiness security
     checks from knowledge/pre-launch-security-audit.md before production);
   - docs/DECISIONS.md — every answer so far, dated; law waivers in their own
     section;
   - rule.md — from templates/rule-app.md, filled with identity, time budget,
     and any waivers;
   - prompt.md — from templates/prompt-app.md, filled with identity and the
     next phase;
   - README.md — from templates/readme-app.md, filled.
   Record the Play comparator research and clean-room UI observations in
   docs/RESEARCH.md and docs/UI-REFERENCE.md, never the screenshots/assets.
   Make the app's own rule.md explain the temporary-reference and pre-launch
   security-audit rules; include the applicable security-review milestone in
   the roadmap and final Play checklist.
Sketch screens and the asset/data schema inside phase records — never as code.

5. Exit gate — ONE Summary batch and nothing else, then STOP (no bootstrap,
no code until I answer): plan approve / revise / hold? · confirm the
Arena-connected repository as this app's product repo (license MIT or
GPL-3.0 if not yet set — no repository is ever created here)? · which git
author identity is designated for this repo? · working name + package ID
(package ID is permanent once published)?
```
