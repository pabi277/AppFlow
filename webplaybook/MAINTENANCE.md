# Maintenance — web playbook

Keep this playbook short, plain-linked, and build-free — the same upkeep
laws as [AppFlow's MAINTENANCE](../MAINTENANCE.md) apply (owner gates, no
secrets, deliberate changes only). This file lists what is **web-specific**;
the quarterly/annual review covers this directory together with the rest
of the repo.

## Quarterly

- Re-check every dated claim in `knowledge/`: hosting free-tier terms and
  limits, deploy workflow action versions, Lighthouse/validator tooling
  names, SEO/consent guidance links. Update the claim **and** its check
  date and source — never just the wording. The
  `ripienaar/free-for-dev` link in `hosting-deploy.md` is a discovery lead,
  not a provider fact; verify current terms with official sources.
- Open every link in `webplaybook/` (knowledge, templates, prompts);
  confirm internal targets still exist (`templates/docs-system/` included).
- Re-verify `knowledge/reuse-web.md` candidates the way AppFlow's
  MAINTENANCE demands for its catalogues: licence and recent activity by
  opening the repo, not by stars; record archived/licence-changed entries
  with the check date and replace them.
- Confirm the bootstrap snapshot script in `START.md` still runs against
  `main` (paths `webplaybook/knowledge`, `webplaybook/templates`,
  `templates/docs-system/` exist; provenance line unchanged).
- Confirm `templates/deploy-pages.yml` still matches current GitHub Pages
  action versions and remains least-privilege (`permissions` scoped, deploy
  only on `main`).

## Annual

- Dry-run the full path once: plan chat → gate → bootstrap → one phase →
  launch checklist, against a scratch site, and fix whatever friction the
  dry run exposes.
- Re-read the 15 laws for drift against AppFlow's RULES (numbering is
  meant to mirror it); keep each law unchanged unless the owner decides
  otherwise.
- Refresh `PURPOSE.md` policy-source links (search spam policies, consent
  guidance) with new check dates.
- Record any new full commit SHA worth pinning in `CHANGELOG.md`'s
  bootstrap registry (shared with AppFlow).

## Per site, every year (and before any deadline)

Handled by each site repo's own `site-rule.md` and launch checklist:
re-run the checks, re-verify domain/SSL renewal dates, re-audit trackers
against the recorded decision, refresh dependencies pinned in
`docs/DECISIONS.md`, and re-read the privacy policy against the shipped
behaviour.
