# website/ — the playbook as a website

A **zero-build documentation site** for AppFlow. It reads the repository's own
markdown files at runtime — the site and the repo can never drift apart,
because the repo *is* the site. No generator, no npm install, no toolchain:
static HTML/CSS/JS plus one vendored renderer.

## What's here

| File | Purpose |
|---|---|
| `index.html` | The shell: top bar, search, sidebar, landing hero, doc pane |
| `app.js` | Hash router, markdown rendering, link rewriting, search |
| `styles.css` | Mobile-first styling, light/dark via `prefers-color-scheme` |
| `pages.json` | Page manifest (path, title, group, nav) — drives the sidebar + search |
| `vendor/marked.umd.js` | [marked](https://github.com/markedjs/marked) 18.4.1 (MIT, see `vendor/MARKED-LICENSE.txt`) |

## Run it locally

Serve the **repository root** (not this folder alone — the site fetches
markdown with `../`):

```sh
cd /path/to/AppFlow
python3 -m http.server 8000
# open http://localhost:8000/website/
```

Any static file server works the same way. Opening `index.html` via `file://`
does **not** work (browsers block local fetches).

## Deploy to GitHub Pages

1. Repository **Settings → Pages → Build and deployment**.
2. Source: **Deploy from a branch** → branch `main`, folder `/ (root)`.
3. The site appears at `https://pabi277.github.io/AppFlow/website/`.

Publishing from the branch root matters: the site must be able to read
`README.md`, `knowledge/`, `templates/`, and `plugins/` next to it.

Alternatively, an owner-authorized maintainer can run the manual
`.github/workflows/pages.yml` workflow (it is `workflow_dispatch` only —
never auto-deploys, per the playbook's approval gates).

## How pages are listed

`pages.json` is the sidebar + search manifest. **When you add, rename, or
retitle a markdown file, update `pages.json`** (this is a quarterly
[MAINTENANCE.md](../MAINTENANCE.md) item). Every `.md` link works even if a
file is missing from `pages.json` — the manifest only affects navigation and
search, never rendering.

Regenerate titles from a shell if you prefer:

```sh
grep -m1 '^# ' <file>.md   # title = first H1
```

## Behavior notes

- Internal `.md` links (including `../`-relative ones) are rewritten to hash
  routes (`#/knowledge/reuse-first.md`), so navigation never leaves the site.
- External links open in a new tab.
- YAML frontmatter (used by plugin `SKILL.md` files) is stripped before
  rendering.
- Headings get stable ids; the `#` affordance copies a deep link.
- Search matches titles and paths; Enter opens the first hit.

## License

`index.html`, `app.js`, `styles.css` are MIT (SPDX headers). `pages.json` is
data derived from the repo's markdown (CC BY 4.0 prose). `vendor/` keeps its
upstream licence verbatim.
