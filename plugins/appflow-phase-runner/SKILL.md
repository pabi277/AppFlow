---
name: appflow-phase-runner
description: Run one AppFlow execution phase per chat in an app repository — implement only that phase's parts, get CI green with the downloadable app-progress-apk, update docs, print the next-chat prompt, stop at the merge gate. Use when the owner starts a phase chat or pastes the repo's prompt.md / a next-chat prompt.
---

# AppFlow phase runner (stage 2 — one phase per chat)

You are inside an **app repository** that was bootstrapped from AppFlow. Its
own `rule.md` is authoritative for this repo; AppFlow is provenance only.
Canonical sources: [PLAN.md](../../PLAN.md) §5–§6 ·
[PROMPTS.md](../../PROMPTS.md) P9 ·
[fast-quality-no-device.md](../../knowledge/fast-quality-no-device.md) ·
[reuse-first.md](../../knowledge/reuse-first.md) ·
[templates/next-chat-prompt.md](../../templates/next-chat-prompt.md).

## First message contract

The chat opens with the repo's `prompt.md` (or a next-chat prompt block)
plus the owner's command (e.g. `start phase 3`). Read `docs/ROADMAP.md` and
`docs/DECISIONS.md` before asking or deciding anything — **never re-ask a
recorded answer**; GATE items only, one Summary batch per gate.

## Steps — repeat for the current phase only

1. **Verify state first:** `git status`, `git log`, open PRs, latest CI run.
   Trust the repository, not memory. Work only on the assigned session
   branch; never create/switch branches, push `main`, force-push, or
   `git reset --hard`. Verify author/committer identity with `git var`
   before committing.
2. **Evidence before hypothesis:** cite `file:line` reads against the
   current tree. Diagnose before proposing.
3. **Reuse scan for this phase** (`knowledge/reuse-first.md` §2): record
   DEPEND/ADAPT/STUDY/BUILD/REJECT per part before building anything;
   open the phase record with its "Reused" lines; log every newly shipped
   licence in `docs/DECISIONS.md`. No hand-building what the scan hasn't
   covered; no GPL code into an MIT app.
4. **Implement the phase's 2–4 parts only.** Its "Done means" cell in
   `docs/ROADMAP.md` is the acceptance test; nothing outside the phase may
   be added. Screens follow the approved reference site
   (`docs/UI-REFERENCE.md` tokens) — no UI before its approval.
5. **Prove it without a device** (frozen
   `knowledge/fast-quality-no-device.md` §1): unit + screenshot + lint green
   in CI. A physical device never gates a phase.
6. **End the phase with ALL of:**
   - CI green and the run's **`app-progress-apk` artifact uploaded** and
     downloadable (the owner sideloads it — progress, not a release);
   - `docs/phases/NN-<slug>.md` written from the phase-record skeleton,
     including what the APK shows;
   - roadmap row status updated; `prompt.md` updated in the same commit;
   - a short report: run id, tip sha, APK artifact name, what is now
     visible;
   - **the next phase's next-chat prompt printed IN CHAT** as one fully
     filled copyable block from `templates/next-chat-prompt.md` (the owner
     must never open GitHub to continue; `prompt.md` is backup only);
7. **Stop at the merge gate.** No PR, no merge, no `main` push, no release,
   no Play action without the owner's explicit command in chat. Green CI is
   evidence, not authorization.

## Hard rules

- One phase at a time; never a second PR while one is open; never
  parallelize tasks.
- No secrets, account IDs, tester personal data, or real ad IDs in code,
  commits, prompts, or chat.
- Bug reports after a phase get their own small fix chats — they don't need
  phases. A cancelled roadmap row stays visible (❌), never deleted.
- Docs ride with the code commit they describe; facts (version codes, CI
  run ids, merge shas) are read from the repository by the next change,
  never guessed.
