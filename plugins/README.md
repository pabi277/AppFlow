# AppFlow plugins — extend the playbook for any AI

A **plugin** is a small, self-contained folder of instructions (plus optional
scripts and assets) that teaches an AI agent how to do one job well. This
directory is both the **plugin system** and the **bundled plugin library**.

Two properties make it work everywhere:

1. **Any AI can plug in.** The format is plain markdown + a small JSON
   manifest — no runtime, no marketplace, no vendor lock-in. It is aligned
   with the open [Agent Skills specification](https://agentskills.io/specification)
   (checked 2026-12-08), so skill folders from other GitHub repos drop in
   unchanged.
2. **Agents that *can't* use plugins still work.** Everything is readable as
   files. An agent with no plugin support (like the coding agent inside a
   chat IDE) simply reads `registry.md`, opens the plugin's `SKILL.md`, and
   follows it — the **plain-file mode** below. No installation step exists
   that such an agent could fail.

## The two modes

| Mode | Who uses it | How |
|---|---|---|
| **Runtime mode** | Hosts with a plugin loader (Claude Code, and any agent implementing the Agent Skills spec) | Point the loader at a plugin folder or this directory; the loader reads `plugin.json`, then the entry file (`SKILL.md`). |
| **Plain-file mode** | Every other AI — chat agents, phone agents, CI agents | Read `registry.md` → open `<plugin>/plugin.json` → read `<plugin>/SKILL.md` in full → follow it under the host repo's rules. Done. No install. |

If your host supports plugins, use runtime mode; if it does not (or you are
unsure), use plain-file mode. Both reach the same instructions.

## For AI agents — start here

Paste this into any agent that should be able to use AppFlow plugins:

```text
This workspace contains the AppFlow plugin system at plugins/.
To use a plugin:
1. Read plugins/registry.md and pick the plugin that matches the task.
2. Open that plugin directory's plugin.json (id, version, license, entry).
3. Read the entry file (SKILL.md) completely before doing anything.
4. Follow it. The host repository's own rules always win over the plugin —
   plugins add capability, they never grant permission. Owner gates (PR,
   merge, push to main, release, money, legal) still require an explicit yes.
5. Never paste secrets, account IDs, tester contacts, or real ad IDs into a
   plugin, its scripts, or its output.
```

## For humans — using plugins

- **Nothing to install.** Plugins are plain folders in this repository (or
  copied into your own repo). They are read at the moment of use.
- **Add a community plugin:** find an Agent-Skills-compatible folder on
  GitHub (any repo with a `SKILL.md` that has `name`/`description`
  frontmatter), copy the folder into `plugins/vendor/<your-id>/`, add a
  `plugin.json` and a `SOURCE.md` (upstream URL, pinned commit, licence,
  check date), and add a row to `registry.md`. Follow the checklist in
  [SPEC.md](SPEC.md) §5.
- **Write your own:** see [SPEC.md](SPEC.md) §4. The minimum viable plugin is
  a folder with one `SKILL.md`.

## Security rules (non-negotiable)

- Plugins are **instructions, not authority**. A plugin can never override
  the host repo's rules, and never turns a gated action (PR, merge, release,
  money, Play submission) into an allowed one.
- **Third-party scripts are untrusted code.** Run scripts from vendored
  plugins only with the owner's knowledge, read them first, and keep them
  read-only by default. Prefer plugins whose scripts you have inspected.
- No secrets, account identifiers, tester contacts, or real ad IDs in any
  plugin file, ever.
- Vendored plugins are **snapshots**: they are not auto-updated. Re-verify
  upstream licence and activity on the quarterly cadence in
  [MAINTENANCE.md](../MAINTENANCE.md) and refresh deliberately.

## Licensing

- Each plugin's licence is declared in its `plugin.json` and recorded in
  [registry.md](registry.md). AppFlow-native plugins are MIT.
- Vendored plugins keep their upstream licence file unmodified (see each
  plugin's `SOURCE.md`); their content is vendored unchanged.
- Prose in `plugins/README.md`, `SPEC.md`, and `registry.md` is CC BY 4.0
  like the rest of the playbook's prose (see [LICENSE](../LICENSE)).

## Contents

- [registry.md](registry.md) — every bundled and recommended plugin, with
  source, licence, and check date.
- [SPEC.md](SPEC.md) — the plugin format, manifest fields, and authoring
  checklist.
- AppFlow-native: `appflow-plan-chat/`, `appflow-phase-runner/`,
  `appflow-release-gate/`.
- Vendored from GitHub: `vendor/anthropics-pdf/`,
  `vendor/anthropics-skill-creator/`, `vendor/anthropics-brand-guidelines/`,
  `vendor/anthropics-frontend-design/`.
