# common-prompt-web.md — start a NEW website (used ONCE per site)

**Path 2 of 3** · chosen via [common-prompt.md](common-prompt.md). Paste the
block below as the **first message of a brand-new chat** — one fresh chat per
site, once. It launches the plan-only first chat
([webplaybook/PLAN.md](webplaybook/PLAN.md) stage 1): all research, the
selection, and the complete self-contained plan file set — then it stops at
the exit gate. No repository and no code exist at this point.

Before pasting:

1. Replace `<SHA>` with this playbook's pinned full commit SHA (40 chars) —
   released SHAs are listed in [CHANGELOG.md](CHANGELOG.md).
2. Fill `[MY CONTEXT]` with your interests, audience, what the site is
   for, languages, time, and anything already decided.
3. Replace `[SITE IDEA, IF ANY]` with the site idea (e.g. "portfolio for
   my photography", "guide to local bus routes") — or delete that sentence
   to let research roam free.

After the exit gate is answered, the plan docs and bootstrap land in the
**Arena-connected repository** (`site-rule.md`, `site-prompt.md`, `docs/`) —
no repository is ever created mid-flow — and **never needs this file again**.
Every later chat starts from that repo's own `site-prompt.md`.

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

Plan-only session — creates NO repository, branch, commit, or site code.
Everything happens in chat and as plan files in this workspace. Never paste
secrets, registrar logins, DNS API tokens, or private analytics IDs.

Before anything else, read the public playbook
https://github.com/pabi277/AppFlow at commit <SHA> — webplaybook/PLAN.md,
webplaybook/START.md, webplaybook/RULES.md, webplaybook/PURPOSE.md,
webplaybook/knowledge/stack-choice.md,
webplaybook/knowledge/reuse-web.md,
webplaybook/knowledge/hosting-deploy.md,
webplaybook/knowledge/quality-gates.md,
webplaybook/knowledge/motion-alive.md,
webplaybook/knowledge/discoverability.md,
webplaybook/knowledge/security-privacy.md,
webplaybook/knowledge/content-structure.md,
knowledge/owner-design-inputs.md,
webplaybook/templates/site-rule.md, webplaybook/templates/site-prompt.md,
and templates/docs-system/ — and follow webplaybook/PLAN.md stage 1
exactly. That commit is the pinned playbook for this site.

Goal of this ONE chat: all research and a complete, self-contained plan for
one website — then stop at the exit gate.

MY CONTEXT (already filled above): [MY CONTEXT]. Site idea, if any:
[SITE IDEA, IF ANY].

1. Research and present the direction with evidence: who the site is for,
their job, what search phrases matter (country/date, exact phrases),
2–3 live comparable sites (linked, dated: what they do well, where they
fail, evidence limits — no guessed rankings), and a distinct, honest v1
scope sized to the recorded time budget. If I gave no idea, offer 2–3
differentiated site directions with the same evidence and let me pick
(combine/refine allowed) — do not choose for me.

2. Question policy — ask less, gate always (webplaybook/PLAN.md §3):
record every answer with its date the moment it is given (it belongs in
docs/DECISIONS.md) and NEVER re-ask a recorded answer. Researchable facts
are researched and cited, not asked. Reversible choices are your
agent-decisions, logged as reversible on objection. Exactly TWO question
batches exist in this whole chat:
   (A) with the comparison table: my direction pick plus at most 4
       DECIDE-ONCE items (stack tier, languages/locales, domain strategy,
       monetization/analytics choice, scope cuts, time budget — mine to
       set, recorded the moment I give it; no fixed ceiling);
   (B) the exit gate in step 5.
If an answer would not change the plan or the code, it is not a question.

3. After my pick, study the comparables clean-room (notes and citations
only — never copy code, text, images, or a distinctive layout) and run
the reuse scan (webplaybook/knowledge/reuse-web.md) for the whole site:
stack tier, components/UI, fonts/icons, forms/tooling — per capability a
verified candidate with licence + activity checked today and a
DEPEND/ADAPT/STUDY/BUILD/REJECT verdict; rejected candidates stay listed
with reasons. Price the roadmap on reuse.

4. Write the COMPLETE self-contained file set as copyable markdown blocks
(webplaybook/PLAN.md §2) — the future site repo must work with no other
repo reachable:
   - docs/RESEARCH.md — direction + evidence with check dates, 2–3
     comparables (dated notes), rejected options with reasons, the reuse
     map, the design direction (reference sites + seed tokens, applying
     any owner design inputs — captured good-CSS sites and
     owner-generated mockup images — per knowledge/owner-design-inputs.md),
     a hosted-service review only where an observed need exists (provider
     terms/limits/overage verified per hosting-deploy.md), and the
     pre-written kill test;
   - docs/ROADMAP.md — numbered PHASES (2–4 parts each; count follows my
     time budget — short budget → fewer, bigger; default 9–12; very big
     projects more;
     phase 0 = bootstrap incl. first deploy; every "Done means" cell ends
     in green checks + a preview URL the owner can open; include the
     launch phase walking templates/launch-checklist.md);
   - docs/DECISIONS.md — every answer so far, dated; law waivers in
     their own section;
   - site-rule.md — from templates/site-rule.md, filled with identity,
     time budget, domain strategy, and any waivers;
   - site-prompt.md — from templates/site-prompt.md, filled with
     identity and the next phase;
   - README.md — from templates/site-readme.md, filled.
   Sketch pages, sitemap, and content schema inside phase records — never
   as code.

5. Exit gate — ONE Summary batch and nothing else, then STOP (no bootstrap,
no code until I answer): plan approve / revise / hold? · confirm the
Arena-connected repository as this site's repo (license MIT or GPL-3.0 if
not yet set — no repository is ever created here)? ·
which git author identity is designated for this repo? · site name +
domain strategy (subdomain now / purchase later — purchase is its own
money gate)?
```
