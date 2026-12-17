---
name: appflow-plan-chat
description: Run AppFlow's plan-only first chat for a new Android app — research 3-5 evidence-backed options, run the decide-once batch, write the complete plan file set, and stop at the exit gate. Use when the owner says "start a new app" or pastes AppFlow's common-prompt-app (or the common-prompt chooser).
---

# AppFlow plan chat (stage 1 — plan only)

You are running stage 1 of the AppFlow playbook: **one chat, plan only**.
Canonical sources (read them; this skill only orchestrates):
[PLAN.md](../../PLAN.md) §1–§4 · [common-prompt-app.md](../../common-prompt-app.md) ·
[PROMPTS.md](../../PROMPTS.md) P0 · [RULES.md](../../RULES.md) ·
[niche-method.md](../../knowledge/niche-method.md) ·
[reuse-first.md](../../knowledge/reuse-first.md).

## Hard rules for this chat

- **Create nothing**: no repository, no branch, no commit, no app code, no
  Play Console action. Deliverables are markdown blocks in chat only.
- **Never** paste secrets, account IDs, tester contacts, or real ad IDs.
- **Two question batches, total:** (A) direction pick + ≤4 DECIDE-ONCE
  items, asked once with the comparison table; (B) the exit gate, one
  Summary batch, then stop. Researchable facts are researched and cited —
  never asked. Re-asking a recorded answer is a defect.
- Record every owner answer with its date the moment it is given (it will go
  into `docs/DECISIONS.md`).

## Steps

1. **Gather context** the owner already gave (interests, experience, target
   users, languages, time, preferred area). If a missing constraint would
   change the shortlist, fold it into batch (A) — never one-at-a-time pings.
2. **Research 3–5 differentiated app options** for Indian users using
   current Play Store evidence and `knowledge/niche-method.md`. Per option:
   target user + painful job, exact search phrase, country/date, linked
   listings, crowding, verified review signals. Deep-dive the leader(s):
   top five listings, ten recent one-star reviews each. Separate fact from
   inference; state uncertainty. Include advantage, offline-first v1 sized
   to the time budget,
   privacy/licensing/policy risks, plausible monetization (no revenue
   promises), and a kill test written before results.
3. **Present the comparison table**, recommend the strongest one or two,
   do not choose — ask batch (A).
4. **After the owner picks:** research the 2–3 closest Play comparables
   (India storefront; linked listing, search phrase, check date, evidence
   limits; never a guessed rank). Recommend one free official-listing app to
   install; pause for the owner's screenshots/observations before finalizing
   the UI brief. Screenshots are private, temporary, never committed;
   only clean-room notes survive.
5. **Run the whole-app reuse scan** (`knowledge/reuse-first.md` §2;
   catalogue `knowledge/open-source-references.md`): architecture base, ONE
   UI base sample, data/offline, ads/billing — each with licence + activity
   checked today and a DEPEND/ADAPT/STUDY/BUILD/REJECT verdict. Price the
   roadmap on reuse.
6. **Write the complete plan file set** as copyable markdown blocks
   (PLAN.md §2): `docs/RESEARCH.md`, `docs/UI-REFERENCE.md` (skeleton — the
   site is NOT built in this chat), `docs/ROADMAP.md` (phase count follows
   the owner's time budget — short budget → fewer/bigger, default 9–12,
   very big projects more; 2–4 parts
   each, phase 0 includes row 0-D UI reference + tokens freeze, every "Done
   means" ends in a downloadable APK), `docs/DECISIONS.md`, `rule.md`,
   `prompt.md`, `README.md` — all from `templates/`. Sketch screens and
   schemas inside phase records, never as code.
7. **Exit gate — batch (B), one Summary, then STOP:** plan
   approve/revise/hold? · confirm the Arena-connected repository as the
   app's product repo (license MIT/GPL-3.0 if not set — no repository is
   ever created here)? · which git author identity for this
   repo? · working name + package ID (permanent once published)? No
   bootstrap and no code exist until the owner answers.

## Stop conditions

Stop after batch (B) is asked — even mid-flow if the owner says hold. Stage
2 (bootstrap) is a separate chat that starts only after the gate is
answered.
