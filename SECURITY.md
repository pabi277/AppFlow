# Security

## Reporting a vulnerability

- **Preferred:** GitHub → repository **Security** tab → **Report a
  vulnerability** (private disclosure to the maintainers).
- If that is unavailable, open a minimal public issue that contains no
  exploit detail, and the maintainers will move the discussion private.
- Do **not** publish exploit details, working proof-of-concepts, or
  credentials in issues, pull requests, chat, or commits.

## Scope

This repository is documentation, templates, a static website, and a
plugin directory — there is no deployed service, no backend, and no runtime
that processes user data. In scope: malicious or unsafe content in any file
here (especially `templates/`, `plugins/`, `website/`, and workflows under
`.github/`), including scripts that would run when an agent or CI follows
these instructions.

## Hard rules the content must uphold

- No secrets, signing keys, account identifiers, service-account JSON,
  tester contact lists, or real AdMob IDs in any file, commit, or example.
- Workflows least-privilege: `permissions: contents: read` by default;
  publishing and deployment stay manual and owner-gated.
- Vendored third-party content (`plugins/vendor/`) must keep its upstream
  licence and provenance (`SOURCE.md`), be pinned to an exact commit, and
  be re-verified on the quarterly cadence in `MAINTENANCE.md`. Scripts
  inside vendored plugins are untrusted until read — see
  `plugins/README.md`, Security rules.
- The site (`website/`) fetches only markdown from this repository; it
  loads no remote scripts, fonts, or analytics.

## Response expectations

Reports are triaged during the quarterly review (`MAINTENANCE.md`) or
sooner for anything actionable. Fixes land through the normal owner-gated
process: a branch push is not a merge, and a green check is not release
authorization (`RULES.md`).
