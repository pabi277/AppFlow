# Purpose — web playbook

## Mission

Give one producer a calm, repeatable path from idea to a **live website**:
planned in a single chat, built one phase per chat, proven by automated
checks, and deployed by GitHub Actions — from a phone, with an AI agent, at
₹0 default cost.

This directory is the playbook, not a site. Every new site starts by reading
a pinned playbook commit and importing a frozen snapshot of
`webplaybook/knowledge/` and `webplaybook/templates/` (plus the plan-doc
skeletons) before any site code exists.

## Constraints

- Phone-first: no desktop IDE, no local toolchain required — CI and the
  host's build do the heavy lifting.
- GitHub Actions is the machine: checks run on every push; `main` deploys.
- v1 must be small enough to launch or kill within **two weeks** (a RULES
  law-3 waiver is the recorded exception for larger sites).
- Static-first: HTML/CSS/JS before any framework; no backend, database,
  login, or form backend unless observed need proves it.
- Free-tier hosting by default (GitHub Pages first). Domains, paid tiers,
  and any spend are money gates — never assumed.
- Tools and hosted services change fast: dated claims carry check dates and
  are re-verified quarterly, not trusted forever.
- Keep credentials, domain registrar logins, DNS API tokens, analytics
  IDs you don't want public, and personal data out of this playbook.
- GitHub control is owner-gated: no PR, merge, `main` push, production
  deploy, domain purchase, or DNS change without explicit permission in
  chat (see [RULES.md](RULES.md)).
- For this AppFlow repository, only author addresses listed in `RULES.md`
  are pre-authorized; never use an agent's personal email or account.
- Before any build, the agent researches 2–3 comparable live sites and
  presents reuse options with evidence; the owner selects before code.
- Reuse first: research open-source components, libraries, fonts, and
  themes before writing anything (`knowledge/reuse-web.md`); every shipped
  licence is recorded in the site's `docs/DECISIONS.md`.
- The owner verifies facts, legal claims, offers, prices, and final content.

## Money model

Default: **₹0** — free hosting tier, free subdomain or a domain the owner
already owns, no paid services. Monetization, if any, is a DECIDE-ONCE in
the plan chat and must be honest: ads disclosed, affiliate links labeled,
no fake scarcity, no dark-pattern paywalls. A custom domain is a small,
real purchase — always a money gate, never a surprise.

## Anti-goals

- No doorway-page farms, cookie-cutter site networks, or keyword-spam
  sites (search engines penalize these; so does this playbook).
- No trackers, cookies, or third-party scripts without a recorded need and
  the owner's decision.
- No dark patterns: fake countdowns, forced notifications, scare
  interstitials, pre-checked consents, hidden unsubscribe.
- No bought links, private blog networks, fake reviews, or SEO trickery.
- No claims that a site guarantees income, results, or official status.
- No agent-authored facts, prices, testimonials, or credentials shipped
  without human source-checking.
- No secrets in the shipped bundle: what the browser receives is public.

## Policy sources checked

- [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
  (doorways, cloaking, link schemes) — checked 2026-12-08
- [GDPR ePrivacy / cookie guidance (EDPB)](https://www.edpb.europa.eu/)
  and India's DPDP Act 2023 obligations for consent and trackers — verify
  current guidance before adding any tracker; checked 2026-12-08
- Hosting terms of the chosen provider (free-tier limits, acceptable use)
  — checked at selection time, recorded in `docs/DECISIONS.md`
