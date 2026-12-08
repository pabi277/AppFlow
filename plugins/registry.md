# Plugin registry

Every plugin known to AppFlow. **Bundled** folders live in this repository and
work in plain-file mode with zero installation. **External** rows are
recommendations you copy in yourself (see [SPEC.md](SPEC.md) §5).

Check dates follow the quarterly cadence in [MAINTENANCE.md](../MAINTENANCE.md).
Last registry review: **2026-12-08**.

## Bundled — AppFlow-native (MIT)

| Id | What it does | Entry | Version | Checked |
|---|---|---|---|---|
| [`appflow-plan-chat`](appflow-plan-chat/) | Runs the plan-only first chat: 3–5 evidence-backed options, comparison, decide-once batch, complete plan file set, exit gate. No repo, no code. | `SKILL.md` | 1.0.0 | 2026-12-08 |
| [`appflow-phase-runner`](appflow-phase-runner/) | Runs one execution phase per chat exactly per PLAN.md §5: implement parts, CI green, APK artifact, phase record, next-chat prompt, stop at merge gate. | `SKILL.md` | 1.0.0 | 2026-12-08 |
| [`appflow-release-gate`](appflow-release-gate/) | Walks the release-readiness gate: play-checklist, applicable pre-launch security review, tester-gate facts, and the stop-before-submit handoff. | `SKILL.md` | 1.0.0 | 2026-12-08 |

## Bundled — vendored from GitHub (unmodified snapshots)

| Id | What it does | Upstream | Licence | Pinned commit | Checked |
|---|---|---|---|---|---|
| [`anthropics-pdf`](vendor/anthropics-pdf/) | Create, read, merge, split, fill, and inspect PDFs with Python (pypdf, reportlab). | [anthropics/skills](https://github.com/anthropics/skills) · `skills/pdf` | Apache-2.0 | `c82f95bc9d46711013adb11f692bcd915f559ce0` | 2026-12-08 |
| [`anthropics-skill-creator`](vendor/anthropics-skill-creator/) | Authors, validates, and evaluates new skills — the meta-tool for growing this registry. | [anthropics/skills](https://github.com/anthropics/skills) · `skills/skill-creator` | Apache-2.0 | `c82f95bc9d46711013adb11f692bcd915f559ce0` | 2026-12-08 |
| [`anthropics-brand-guidelines`](vendor/anthropics-brand-guidelines/) | Enforces a consistent visual/voice brand across surfaces (useful for store listings and app identity). | [anthropics/skills](https://github.com/anthropics/skills) · `skills/brand-guidelines` | Apache-2.0 | `c82f95bc9d46711013adb11f692bcd915f559ce0` | 2026-12-08 |
| [`anthropics-frontend-design`](vendor/anthropics-frontend-design/) | Distinctive, non-templated visual design direction for UI work (pairs with `knowledge/ui-reference-site.md`). | [anthropics/skills](https://github.com/anthropics/skills) · `skills/frontend-design` | Apache-2.0 | `c82f95bc9d46711013adb11f692bcd915f559ce0` | 2026-12-08 |

Vendored files are byte-identical to upstream at the pinned commit; provenance
and licence live next to each one in its `SOURCE.md` / `LICENSE.txt`.

## External — recommended, not copied in

Add any of these to `plugins/vendor/` when you actually need it
([SPEC.md](SPEC.md) §5); until then this row is documentation only.

| Source | What it offers | Licence | Checked |
|---|---|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | The full upstream of the vendored set above: document skills (docx/pptx/xlsx), design, MCP builder, web testing, plus the Agent Skills spec under `spec/`. | Apache-2.0 (per skill) | 2026-12-08 |
| [obra/superpowers](https://github.com/obra/superpowers) | Large agentic dev methodology: planning, debugging, TDD, review skills; ships manifests for many hosts. Skills reference each other — vendor a set, not a single folder. | MIT | 2026-12-08 |
| [agentskills.io directory](https://agentskills.io) | Community index of Agent-Skills-compatible skills from many repos; the fastest way to discover drop-in folders. | varies per skill | 2026-12-08 |

## How an agent picks a plugin

1. Read this file; match the task against the "What it does" column.
2. Open that folder's `plugin.json` — confirm `license`, `requires`, and
   `checked`.
3. Read the entry `SKILL.md` fully, then follow it.
4. Host rules always win: a plugin never grants a gated action, and never
   overrides `RULES.md` / the repo's `rule.md`.
