# Maintenance

Keep this playbook useful on a phone: short markdown, plain links, no build
step, and no copied credentials or unnecessary personal data. The two owner-
approved author emails in `RULES.md` are the sole intentional personal-email
exception; never repeat them in portable app materials. The owner-approval and
commit-identity gates in `RULES.md` apply to maintenance too: a review, branch
push, or green CI does not authorize a PR, merge, release, publication, or
deployment. For AppFlow commits, use an author address listed in `RULES.md`
and an owner-approved committer identity. Never reuse AppFlow's addresses in
app templates or an app repository.

## Quarterly playbook review

- Re-check links, target API policy, testing gates, store asset rules, ad SDK
  lifecycle, tax/payment notes, and GitHub Actions examples.
- Confirm the frozen-reference model: app repos never edit their
  `templates/`/`knowledge/` snapshot; each app is self-contained with its own
  `rule.md` + `prompt.md` + `docs/`; this playbook changes only here,
  deliberately.
- Search for changed Google Play and AdMob requirements; update dated claims
  and their sources, not just wording.
- Re-verify knowledge/open-source-references.md,
  knowledge/web-ui-references.md, knowledge/reuse-first.md, and
  knowledge/pre-launch-security-audit.md:
  open every catalogue link; record archived, silent, licence-changed, or
  superseded entries with the check date and replace them — never judge by
  stars/forks alone (popularity can be inflated; licence and recent activity
  decide). Re-check the watch list (e.g. agent-driven reverse-engineering
  tools) before promoting anything from it.
- Re-check `knowledge/free-tier-service-discovery.md`: use the pinned
  community index only for leads, and confirm provider terms from official
  sources before refreshing any AppFlow recommendation.
- Review the native and web motion rubrics
  (`knowledge/motion-alive.md` and
  `webplaybook/knowledge/motion-alive.md`) against current accessibility,
  platform, and browser behavior; keep their thresholds and references aligned.
- Verify every internal link and confirm the required files still exist.
- Update `website/pages.json` for any added, renamed, or retitled document,
  and preview the site locally (`python3 -m http.server` from the repo root,
  open `/website/`) — navigation, search, and cross-links must work.
- Re-verify `plugins/registry.md`: every bundled plugin's `plugin.json`
  `checked` date, licence, and (for vendored ones) upstream commit still
  resolving; refresh a vendored snapshot only as a deliberate re-pin, never
  an in-place edit; re-check the external recommendations before promoting
  anything from them.
- Review `webplaybook/` per its own
  [webplaybook/MAINTENANCE.md](webplaybook/MAINTENANCE.md): dated claims in
  its `knowledge/` files (hosting terms, tooling, policy links), internal
  links including `templates/docs-system/` targets, the START.md snapshot
  script paths, and the deploy template's action/pin versions.
- Check `APP_LIST.md` against Play Console/live listings; names, package IDs,
  URLs, statuses, and verification dates must be exact and current.
- Read `RULES.md` for contradictions and keep each law unchanged unless the
  owner deliberately decides otherwise.
- Re-read `PLAN.md` §3: GATE items must still be asked; nothing recorded in a
  `DECISIONS.md` may be re-asked; keep the class lists accurate.
- Record a new full commit SHA in `CHANGELOG.md`'s bootstrap registry for
  future app bootstraps. Existing app repos stay pinned to their frozen
  snapshot until explicitly refreshed.

## Annual full audit

- Re-run the phone-first bootstrap dry run described in `START.md`.
- Preview `website/` locally and click through every sidebar page; confirm
  internal links resolve and `website/pages.json` matches the files on disk.
  Confirm `.github/workflows/pages.yml` is still `workflow_dispatch`-only —
  site deployment stays an owner-gated action.
- Review license boundaries: prose outside `templates/` is CC BY 4.0;
  template files carry the MIT header.
- Inspect every workflow for permission scope, secret handling, action versions,
  signing output paths, and safe behavior on pull requests.
- Re-read privacy, Data Safety, tester, ad, security-audit, and competitor-UI
  reference guidance against current official sources. Remove stale examples
  rather than guessing; keep third-party screenshots out of Git.
- Check that the repository contains no real keys, account IDs, AdMob IDs,
  private tester details, or unnecessary personal data. The only intentional
  personal-email exception is the pair listed in `RULES.md`; do not duplicate it.

## Each app, every year (and before a Play deadline)

- Check the app's target API requirement and migrate early; build, test, and
  publish a signed update before the applicable deadline.
- Update Gradle, AGP, JDK, Android SDK, and libraries deliberately; run unit
  tests and test the release build on real devices.
- Review permissions, offline behavior, privacy policy, Data Safety answers,
  SDK disclosures, content rating, and screenshots against the shipped build.
- Test ad consent, ad placements, ad-free purchase, restore, and offline paths.
- Check signing-key backup/recovery and GitHub secret access without putting
  credentials in Git or chat.
- Keep a short `DECISIONS` log: what changed, why, evidence, owner, and date.
- Reply to recent reviews respectfully; verify facts and never request a
  positive rating.

The Playbook's yearly target is an audit, not permission to wait a year when
Google changes a policy or a security issue needs faster action.
