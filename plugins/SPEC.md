# Plugin format specification — v1.0

Plain folders, markdown instructions, one small JSON manifest. No build step,
no runtime dependency. Compatible in spirit and layout with the open
[Agent Skills specification](https://agentskills.io/specification)
(checked 2026-12-08): a folder that satisfies that spec satisfies the minimum
of this one.

## 1. Directory layout

```text
plugins/
  registry.md                     # index of all plugins (bundled + external)
  <plugin-id>/
    plugin.json                   # manifest (recommended; see §2)
    SKILL.md                      # the instructions the agent follows (entry file)
    SOURCE.md                     # ONLY for vendored plugins: provenance
    LICENSE.txt                   # ONLY for vendored plugins: upstream licence
    scripts/                      # optional runnable helpers
    assets/                       # optional static resources
```

Rules:

- **`plugin-id`** is lowercase kebab-case: `[a-z0-9]+(-[a-z0-9]+)*`.
  AppFlow-native ids start `appflow-`; vendored ids start `anthropics-` (or
  the upstream owner's prefix) to make provenance obvious at a glance.
- The **entry file** defaults to `SKILL.md`; `plugin.json` may name another
  markdown file (`entry` field).
- Everything a plugin needs must live **inside its folder**. A plugin that
  only works when some other file exists outside it is broken — link to the
  other file instead.

## 2. `plugin.json` manifest

```json
{
  "id": "appflow-plan-chat",
  "name": "AppFlow Plan Chat",
  "version": "1.0.0",
  "description": "Run AppFlow's plan-only first chat: research, selection, plan docs, exit gate.",
  "entry": "SKILL.md",
  "license": "MIT",
  "author": "AppFlow",
  "source": {
    "type": "bundled",
    "repo": "https://github.com/pabi277/AppFlow",
    "commit": null,
    "path": "plugins/appflow-plan-chat"
  },
  "requires": {
    "files": [],
    "commands": [],
    "network": false
  },
  "tags": ["appflow", "plan", "research"],
  "checked": "2026-12-08"
}
```

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Unique folder-matching id (§1). |
| `name` | yes | Human-readable title. |
| `version` | yes | Semver of *this copy* of the plugin. |
| `description` | yes | One or two sentences; what it does and when to use it. |
| `entry` | no | Entry markdown file; defaults to `SKILL.md`. |
| `license` | yes | SPDX id of the plugin content (vendored plugins repeat their upstream id). |
| `author` | yes | Person or project that wrote the plugin. |
| `source` | yes | `type`: `bundled` (written here) · `vendored` (copied from another repo, requires `repo`, `commit`, `path`) · `external` (registry row only, not copied here). |
| `requires` | no | What running the plugin needs: extra files, shell commands (names only — never secrets), or `network: true`. |
| `tags` | no | Free-form discovery tags. |
| `checked` | yes | Date this copy was last verified against its source and licence. |

A manifest must never contain secrets, personal data, account identifiers, or
real ad IDs.

## 3. `SKILL.md` — the entry file

- Starts with YAML frontmatter:

  ```yaml
  ---
  name: plan-chat
  description: Run AppFlow's plan-only first chat — research 3-5 options, selection, plan docs, exit gate. Use when starting a new app idea.
  ---
  ```

  `name` and `description` are the discovery surface (this is what a host
  shows when an agent picks a skill). Write `description` as *when to use it*,
  not marketing.
- Body: imperative instructions for the agent — inputs to gather, ordered
  steps, hard stops (gates), and the expected output. Reference canonical
  playbook docs by relative link (e.g. the two-step form
  `` `[PLAN.md](../../PLAN.md)` `` — a code span, so the example itself
  is not a live link) instead of
  restating them, so the playbook stays the single source of truth.
- A plugin must state its **stop conditions** (when to hand back to the
  owner) and must respect the host repo's question policy and approval
  gates.

## 4. Writing your own plugin

1. Create `plugins/<plugin-id>/`.
2. Write `SKILL.md` with frontmatter (§3). Keep it one job, under ~200
   lines; link out for depth.
3. Add `plugin.json` (§2).
4. If you copied anything from another repository, add `SOURCE.md` and the
   upstream `LICENSE.txt` (§5).
5. Add your row to `registry.md` with today's check date.
6. Validate with the checklist below.

Validation checklist:

- [ ] Folder name = `plugin.json` `id`, lowercase kebab-case.
- [ ] `SKILL.md` begins with `---` frontmatter containing `name` and
      `description`.
- [ ] All relative links inside the plugin resolve.
- [ ] No secrets, account IDs, tester contacts, or real ad IDs anywhere.
- [ ] Licence declared in `plugin.json`; third-party content has
      `SOURCE.md` + `LICENSE.txt`.
- [ ] `checked` date is today; `registry.md` row added.

## 5. Vendoring a third-party plugin from GitHub

1. Confirm the upstream licence permits redistribution (MIT, Apache-2.0,
   BSD, …). If the licence is unclear, do **not** vendor it — add an
   `external` registry row instead.
2. Pin an exact commit: copy the plugin folder **unchanged** from
   `https://github.com/<owner>/<repo>/tree/<commit>/<path>` into
   `plugins/vendor/<owner>-<name>/`.
3. Add `SOURCE.md` next to it:

   ```markdown
   # Source
   - Upstream: <repo URL> · path `<path>` · commit `<full sha>`
   - Licence: <SPDX> (see LICENSE.txt, vendored unmodified)
   - Vendored on: <date> · Last verified: <date>
   - Changes: none (byte-identical to upstream at the pinned commit)
   ```
4. Add a `plugin.json` with `source.type: "vendored"` and the full commit.
5. Add the `registry.md` row.
6. Re-verify on the quarterly cadence in [MAINTENANCE.md](../MAINTENANCE.md);
   refresh by re-pinning a newer commit (a deliberate, reviewed change —
   snapshots are never edited in place).

## 6. Relationship to other formats

- **Agent Skills** (`SKILL.md` + frontmatter): the layout this spec follows.
  Folders from `anthropics/skills` and other spec-compatible repos work here
  as-is.
- **Claude Code plugins / marketplaces**: a marketplace points at folders
  that also satisfy this layout; nothing prevents the same folder from being
  loaded both ways.
- **Host-specific plugin JSON** (`.claude-plugin/`, `.cursor-plugin/`, …):
  out of scope. Those can be added inside a plugin folder later if a host
  needs them; AppFlow itself reads only `plugin.json` + the entry file.
