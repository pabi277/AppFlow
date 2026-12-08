---
name: appflow-release-gate
description: Run AppFlow's release-readiness gate for an app — play-checklist, applicable pre-launch security review, tester-gate facts, target-API re-check — then stop before any Play submission. Use in the final release-prep phase or when the owner asks "are we ready to publish?".
---

# AppFlow release gate

You are preparing an app repository for production release. You **gather
evidence and stop** — you never submit, publish, tag, or push `main` without
the owner's explicit command in chat.
Canonical sources: [PLAN.md](../../PLAN.md) §5 ·
[play-checklist.md](../../templates/play-checklist.md) ·
[pre-launch-security-audit.md](../../knowledge/pre-launch-security-audit.md) ·
[fast-quality-no-device.md](../../knowledge/fast-quality-no-device.md) §3 ·
[rejection-causes.md](../../knowledge/rejection-causes.md) ·
[admob-checklist.md](../../templates/admob-checklist.md) ·
[testers-plan.md](../../templates/testers-plan.md).

## Steps

1. **Verify the build:** CI green on the release commit; signed AAB/APK
   exists with its checksum; version code/name correct; R8/minification
   behaved as documented; no debug surfaces, test ad IDs, staging URLs, or
   broad permissions in the release artifact (own-APK inspection).
2. **Re-check live policy facts (dated):** current target API requirement
   from Play's live policy page (the playbook's dated numbers are a
   snapshot, not a guarantee); closed-test gate for this account type (as
   recorded: ≥12 continuously opted-in testers for 14 days for eligible
   accounts created after 2023-11-13 — verify in Play Console, never claim
   the clock started early); payments/tax status is an owner action.
3. **Run the applicable pre-launch security review**
   (`knowledge/pre-launch-security-audit.md`): read-only first; test only
   owned local/preview/staging systems; never request or expose secrets;
   no destructive or real-money tests. Detailed findings go to a local,
   gitignored `SECURITY-AUDIT.md`; fix only owner-approved findings and
   re-test. **No Critical/High finding may remain open.** Keep only a safe
   summary (counts + status) in the release phase record; delete the
   detailed report after remediation.
4. **Walk `templates/play-checklist.md` item by item:** build & policy,
   listing assets (no placeholders left in a public release), privacy
   policy + Data Safety truthful to the shipped build, ad consent/placements
   and ad-free purchase + restore tested, content rating, screenshots match
   the shipped build, tester plan on track.
5. **Collect owner-only items** as a checklist — never as agent actions:
   Play Console answers, tax/payments profile, signing-key backup verified,
   listing approval, final content fact-check (content accuracy is the
   owner's law).
6. **Report** a go/no-go summary: every green item, every blocker, every
   CAN'T VERIFY, with dates and evidence links. Then **STOP at the
   submission gate.**

## Hard stops

- No Play submission, no production rollout, no tag, no release publish, no
  `main` push — each needs its own explicit owner command.
- Never invent store ranks, review counts, pass rates, or revenue
  projections; never claim a tester clock that hasn't started.
- If a checklist item depends on data you cannot see, mark it
  `CAN'T VERIFY` — never PASS.
