# Start a new site

**Law:** stage 1 is a plan-only chat ([PLAN.md](PLAN.md)); nothing is
created in it. Stage 2 bootstraps the **Arena-connected repository** — the
owner always connects the one repo the site lives in; no repository is ever
created mid-flow — and that repo takes its data from the public playbook
BEFORE any site code. Pin a full commit SHA. The copied files are a frozen
snapshot, not a submodule.

## Stage 1 — the plan chat (no repo, no code)

One chat per site — paste [common-prompt.md](common-prompt.md) (the
once-per-site launcher; `PROMPTS.md` P0 is its inline equivalent). It does
all research, presents 2–3 evidence-backed directions or confirms the
owner's idea with comparables, asks the DECIDE-ONCE batch
([PLAN.md](PLAN.md) §3), runs the reuse scan, drafts the complete
self-contained file set (`site-rule.md`, `site-prompt.md`, `docs/`,
README — skeletons in `webplaybook/templates/` +
`templates/docs-system/`), and ends at the exit gate ([PLAN.md](PLAN.md)
§4): plan approval · connected-repo confirmation · git author identity · site name
+ domain strategy. Stage 2 does not start until that gate is answered.

## GitHub authority rule

Same mechanics as AppFlow's [START.md GitHub authority rule](../START.md):
assigned branch only · verify identity with `git var` and inspect commits
before pushing · no PR without an explicit command, no merge without a
separate one · one task at a time · no production deploy, domain purchase,
or DNS change without explicit permission · stop at the approval gate.
Commit identity specifics live in AppFlow's `RULES.md` — never copy those
addresses into a site repo.

## Stage 2 — bootstrap: first message in the next chat (same connected repo)

Paste this exact template as the first message, replacing only `<SHA>`
with the full commit SHA you selected:

```text
Before any code: read the public playbook https://github.com/pabi277/AppFlow at commit <SHA> and follow its webplaybook/START.md.
```

## 2. Snapshot and commit before site code

From the root of the Arena-connected repository (an empty/new repo is
ideal; an existing repo works as long as it has no `knowledge/`,
`templates/`, or `docs/` yet):

```sh
set -eu
PLAYBOOK_URL='https://github.com/pabi277/AppFlow.git'
PLAYBOOK_SHA='<SHA>'
TMP_DIR="$(mktemp -d)"

git clone --quiet "$PLAYBOOK_URL" "$TMP_DIR/playbook"
git -C "$TMP_DIR/playbook" checkout --quiet --detach "$PLAYBOOK_SHA"
test "$(git -C "$TMP_DIR/playbook" rev-parse HEAD)" = "$PLAYBOOK_SHA"

if [ -e knowledge ] || [ -e templates ] || [ -e docs ]; then
  echo 'Refusing to overwrite an existing snapshot.' >&2
  exit 1
fi
cp -R "$TMP_DIR/playbook/webplaybook/knowledge" ./knowledge
cp -R "$TMP_DIR/playbook/webplaybook/templates" ./templates
cp "$TMP_DIR/playbook/knowledge/owner-design-inputs.md" ./knowledge/owner-design-inputs.md
cp "$TMP_DIR/playbook/knowledge/visual-pass.md" ./knowledge/visual-pass.md

if [ ! -f README.md ]; then
  printf '# YOUR_SITE_NAME\n\n' > README.md
fi
if grep -Fq 'Bootstrapped from AppFlow @' README.md; then
  echo 'README already has provenance; do not append it twice.' >&2
  exit 1
fi
printf '\nBootstrapped from AppFlow @ %s on %s (webplaybook)\n' \
  "$PLAYBOOK_SHA" "$(date -u +%F)" >> README.md

git add knowledge templates README.md
git commit -m "Bootstrap web playbook snapshot $PLAYBOOK_SHA"
rm -rf "$TMP_DIR"
```

The README provenance line must read:

```text
Bootstrapped from AppFlow @ <sha> on <date> (webplaybook)
```

Keep it when you later fill the site README. Keep the copied snapshot
unchanged; update it only through a deliberate, documented refresh commit.

## 2.5 Commit the plan docs + site-rule.md + site-prompt.md before any site code

Create `docs/` from AppFlow's `templates/docs-system/` skeletons (copied
in stage 2.5 below) and fill it with the plan chat's deliverables:
`RESEARCH.md`, `ROADMAP.md` (**phases** — 2–4 parts each; count follows
the owner's time budget — short budget → fewer/bigger, default 9–12,
very big projects more —
phase 0 = bootstrap; every "Done means" ends in a preview URL),
`DECISIONS.md` (every gate and decide-once answer already given, with
dates). Create the repo root `site-rule.md` from
`templates/site-rule.md`, and `site-prompt.md` from
`templates/site-prompt.md`. Commit as `Plan docs` — before any site
code, on the same session branch.

To pull the plan-doc skeletons in the same session (after the snapshot
commit above):

```sh
set -eu
TMP_DIR="$(mktemp -d)"
git clone --quiet --depth 1 https://github.com/pabi277/AppFlow.git "$TMP_DIR/playbook"
cp "$TMP_DIR/playbook/templates/docs-system/RESEARCH.md"    docs/RESEARCH.md
cp "$TMP_DIR/playbook/templates/docs-system/ROADMAP.md"     docs/ROADMAP.md
cp "$TMP_DIR/playbook/templates/docs-system/DECISIONS.md"   docs/DECISIONS.md
mkdir -p docs/phases
rm -rf "$TMP_DIR"
```

(`templates/docs-system/PHASE_RECORD.md` was already frozen inside
`templates/` by stage 2 — that is the per-phase skeleton.)

From here the site repo stands alone: `site-rule.md` governs questions,
and the playbook is provenance only.

## 3. Only after the snapshot + plan-docs commits

1. Fill `templates/site-readme.md` and use it as the site's `README.md`,
   keeping the provenance line.
2. Create the site's own root `LICENSE` (MIT or GPL-3.0) before site
   code; do not mistake the playbook's mixed license notice for the
   site's license.
3. Drop in the hello page: `templates/starter-index.html` →
   `index.html`, renamed and rebranded with the site name, description,
   and the frozen seed colors from the design direction. Add
   `templates/robots.txt`. This is the smallest thing that deploys.
4. Copy `templates/deploy-pages.yml` to `.github/workflows/`. Enable the
   host's Pages/deploy integration (owner action for first-time
   accounts). No secrets needed for the default GitHub Pages path.
5. Get CI green (checks run on the push — `knowledge/quality-gates.md`).
   Confirm the **preview/first deployment URL loads** — every later phase
   ends with an updated one.
6. **Later, if the site should become an installable app** (home screen,
   Play listing, native shell): follow `knowledge/web-to-app.md` — PWA
   first with `templates/pwa-manifest.json` + `templates/service-worker.js`,
   then TWA/Capacitor only with evidence; package ID and submission stay
   owner GATEs.
7. From here, run **one phase per chat** ([PLAN.md](PLAN.md) §5): the
   first chat starts from the repo's `site-prompt.md`; every later chat
   starts from the **next-chat prompt the previous chat printed in the
   chat itself**. Each chat ends with green checks, the preview URL, the
   `docs/phases/NN-<slug>.md` record, `site-prompt.md` updated, the
   next-chat prompt printed in chat, and a stop at the merge gate. The
   repo's own `site-rule.md` is the manual — no other repo is needed.

## 4. Pre-code checklist

Any **NO** or unchecked item blocks coding.

- [ ] Plan chat done? Exit gate answered (plan approved, connected repo
      confirmed, git author identity designated, site name + domain strategy
      chosen) before this repository was bootstrapped.
- [ ] Plan docs committed before site code? `docs/RESEARCH.md`,
      `docs/ROADMAP.md`, `docs/DECISIONS.md` present and current.
- [ ] `site-rule.md` present at the repo root, self-contained, with this
      site's identity and any law waivers filled in?
- [ ] `site-prompt.md` present at the repo root, self-contained, to be
      updated at every phase end?
- [ ] Direction selected from evidence? Comparables studied (2–3 live
      sites, dated notes); owner's observations recorded; clean-room
      respected — no copied code/text/assets/layout.
- [ ] Reuse map done? `docs/RESEARCH.md` names, per capability (stack
      tier, UI/components, fonts/icons, forms/tooling), a verified
      candidate with licence + activity check date and a
      DEPEND/ADAPT/STUDY/BUILD/REJECT verdict (`knowledge/reuse-web.md`).
      No hand-building what the scan has not covered.
- [ ] Design direction approved? Reference sites + tokens recorded in
      `docs/RESEARCH.md` before build phases start.
- [ ] Domain strategy recorded? (Free subdomain vs purchase — a purchase
      is a separate money gate later, never assumed.)
- [ ] License chosen? MIT or GPL-3.0, with the site's license ready.
- [ ] Launch gate planned? The roadmap includes a launch phase that walks
      `templates/launch-checklist.md` before the production domain points
      here.
