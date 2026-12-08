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
All rows verified against the GitHub API on **2026-12-08** (existence,
licence, activity) — stars are omitted deliberately (weakest signal).

### Skill collections (Agent-Skills compatible)

| Source | What it offers | Licence | Activity (last push) | Checked |
|---|---|---|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | The full upstream of the vendored set above: document skills (docx/pptx/xlsx), design, MCP builder, web testing, plus the Agent Skills spec under `spec/`. | Apache-2.0 (per skill) | 2026-12-04 | 2026-12-08 |
| [obra/superpowers](https://github.com/obra/superpowers) | Large agentic dev methodology: planning, debugging, TDD, review skills; ships manifests for many hosts. Skills reference each other — vendor a set, not a single folder. | MIT | 2026-12-08 | 2026-12-08 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Web-focused skill pack: `web-design-guidelines`, `react-best-practices`, `writing-guidelines`, deploy/optimize skills — a direct fit for the web playbook's design/quality phases. Note: MIT stated in README, no root LICENSE file — attach the README license line if vendoring. | MIT (README) | 2026-11-20 | 2026-12-08 |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Design intelligence: UI styles, colour palettes, font pairings, UX anti-pattern checks. Skills live under `.claude/skills/` (and `cli/assets/skills/`). | MIT | 2026-12-08 | 2026-12-08 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Visual-polish design skill + audit toolkit with scored critiques — pairs with the web playbook's design direction step. | Apache-2.0 | 2026-12-08 | 2026-12-08 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | Google Labs: UI generation from prompts and design→React/shadcn conversion; skills under `plugins/stitch-{build,design,utilities}/skills/`. | Apache-2.0 | 2026-12-07 | 2026-12-08 |
| [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | Technical SEO / schema / content-audit skill pack (`skills/seo-agentic` + per-provider extension skills). | MIT | 2026-12-01 | 2026-12-08 |
| [openai/skills](https://github.com/openai/skills) | 44 skills incl. `security-best-practices`, `security-threat-model`, `playwright`, `screenshot`, `pdf`, deploy skills — licence is **per-skill** (`LICENSE.txt` inside each). Note: contains **no frontend-design skill** despite common claims; check the live list before relying on a name. | Per skill (LICENSE.txt) | 2026-10-28 | 2026-12-08 |

### MCP servers (require an MCP-capable host — plain-file agents cannot run these)

| Source | What it offers | Licence | Activity (last push) | Checked |
|---|---|---|---|---|
| [upstash/context7](https://github.com/upstash/context7) | Live, version-accurate framework docs pulled into the agent's context — reduces hallucinated API usage during build phases. | MIT | 2026-12-08 | 2026-12-08 |
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Official Google MCP: responsive screenshots, console/network errors, performance traces — a browser "look" for the launch gate. | Apache-2.0 | 2026-12-08 | 2026-12-08 |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Official Microsoft MCP: browser automation, form testing, UI-bug reproduction. | Apache-2.0 | 2026-12-07 | 2026-12-08 |

### Directories

| Source | What it offers | Licence | Checked |
|---|---|---|---|
| [agentskills.io directory](https://agentskills.io) | Community index of Agent-Skills-compatible skills from many repos; the fastest way to discover drop-in folders. | varies per skill | 2026-12-08 |
| [skyvanguard/awesome-ai-pentesting](https://github.com/skyvanguard/awesome-ai-pentesting) | Curated directory of AI pentesting agents, security MCP servers, and benchmarks — research pointer for owner-authorized security tooling only (never third-party targets). | MIT | 2026-12-08 |

## How an agent picks a plugin

1. Read this file; match the task against the "What it does" column.
2. Open that folder's `plugin.json` — confirm `license`, `requires`, and
   `checked`.
3. Read the entry `SKILL.md` fully, then follow it.
4. Host rules always win: a plugin never grants a gated action, and never
   overrides `RULES.md` / the repo's `rule.md`.
