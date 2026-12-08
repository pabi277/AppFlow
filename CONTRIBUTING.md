# Contributing

AppFlow is an owner-gated playbook: it exists to stay small, coherent, and
phone-first. Contributions are welcome, but nothing lands without the
owner's deliberate review — a pull request is a proposal, never a merge.

## Ground rules

1. **Read [RULES.md](RULES.md) first** — especially the GitHub authority
   and approval gates — and [MAINTENANCE.md](MAINTENANCE.md) for how this
   repo is meant to change (quarterly, deliberately, evidence-backed).
2. **One change per pull request**, with the reason and any evidence
   (linked sources with check dates). Docs ride with the change they
   describe.
3. **Never commit secrets**, account identifiers, signing material, tester
   personal data, real ad IDs, or third-party screenshots — anywhere,
   including examples and templates.
4. **Keep the shape:** short markdown, plain links, no build step for the
   prose. `website/` and `plugins/` stay zero-build on purpose. New
   template files carry an `SPDX-License-Identifier: MIT` header like their
   siblings.
5. **Dated claims carry check dates.** Policy numbers, catalogue entries,
   and upstream links must be verifiable on the day they are written; when
   you change one, update its date and source, not just the wording.
6. **Don't restate what already exists.** Prefer linking to the canonical
   section (`PLAN.md`, `RULES.md`, a knowledge file) over copying its
   text — duplicated rules drift.

## Adding or updating a plugin

Follow [plugins/SPEC.md](plugins/SPEC.md) §§4–5: folder + `SKILL.md` +
`plugin.json`, vendored third-party content pinned to an exact commit with
`SOURCE.md` + upstream `LICENSE.txt`, and a row in
[plugins/registry.md](plugins/registry.md). Quarterly re-verification is
part of the deal.

## After you add, rename, or retitle a document

- Check every internal link still resolves.
- Add the page to `website/pages.json` (sidebar + search).
- Mention the change in [CHANGELOG.md](CHANGELOG.md).

## Commit identity

Commit metadata carries attribution. For AppFlow, only the author addresses
listed in [RULES.md](RULES.md) are pre-authorized; committer identity stays
owner-approved. Never use an agent's personal email or account, and never
copy these addresses into app templates or new app repositories.
