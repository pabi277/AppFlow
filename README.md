# Phone-First Indie Playbook
One source of truth for a phone-first Indian indie developer shipping Android apps.
Build on a phone with CodeC and an AI agent; use GitHub Actions as the build machine.
Keep apps small, offline-first, distinct, respectful, and time-boxed to four weeks.
Every new project starts from a pinned playbook commit—not from code.
Bootstrap: pick your path in the [common-prompt.md](common-prompt.md)
chooser — **direct app** [common-prompt-app.md](common-prompt-app.md) ·
**direct web** [common-prompt-web.md](common-prompt-web.md) ·
**web → app** [common-prompt-web-to-app.md](common-prompt-web-to-app.md)
(PWA or native, asked with evidence; works with an existing site) — paste
the chosen file once per project; then use [START.md](START.md) (app) or
[webplaybook/START.md](webplaybook/START.md) (web); log official Play
names in [APP_LIST.md](APP_LIST.md).

## Three ways to start

| Path | Paste once | Ends with |
|---|---|---|
| **Direct app** — native Android from scratch | [common-prompt-app.md](common-prompt-app.md) | Kotlin + Compose starter → an APK every phase → Play (gated) |
| **Direct web** — a website from scratch | [common-prompt-web.md](common-prompt-web.md) | live site → preview URL every phase → launch checklist |
| **Web → app** — your existing site (or one you build next) becomes an installable app — **PWA or native, asked with evidence** | [common-prompt-web-to-app.md](common-prompt-web-to-app.md) | site assessment → mode pick → installable result; store stays your gate |

All three are plan-only first chats: research + plan files + one exit
gate — nothing is created until you answer the gate.
Read [PURPOSE](PURPOSE.md), [RULES](RULES.md) (approval/identity), [PLAN](PLAN.md)
(plan-only first chat; ask less, gate always), and [PROMPTS](PROMPTS.md).
Browse everything as a website: [website/](website/README.md) is a zero-build
docs site over this repo's own markdown (deployable to GitHub Pages).
Extend the playbook with [plugins/](plugins/README.md) — a plain-folder plugin
system any AI can use, with a plain-file mode for agents without a plugin
runtime, plus community plugins vendored from GitHub in `plugins/vendor/`
(pinned, licensed, attributed). Released bootstrap SHAs live in
[CHANGELOG.md](CHANGELOG.md); see [SECURITY.md](SECURITY.md) for reporting and
[CONTRIBUTING.md](CONTRIBUTING.md) for how changes land.
App code starts from
[templates/native-android/](templates/native-android/README.md) — a
complete Kotlin + Jetpack Compose starter (Gradle wrapper included,
versions pinned from Google's canonical sample) — with the toolchain and
first-run traps explained in
[knowledge/native-android.md](knowledge/native-android.md).
Building a **website** instead of an app? The companion
[webplaybook/](webplaybook/README.md) takes a site from nothing to live:
plan chat → gate → bootstrap → one phase per chat, each ending with a
deployed preview URL, with free hosting, quality gates, and a launch
checklist.
After the app idea is selected, compare 2–3 India Play Store listings and have
the owner use a free official-listing comparator. Its screenshots are temporary
private context: never commit them. Keep only clean-room notes in GitHub and
ignored workspace copies through all UI implementation phases; remove the
copies after final UI approval. Complete the applicable
[pre-launch security review](knowledge/pre-launch-security-audit.md) before
production. Build reuse-first: [knowledge/reuse-first.md](knowledge/reuse-first.md)
(research open source before building anything), the verified catalogue in
[knowledge/open-source-references.md](knowledge/open-source-references.md), and
the best-way build reference [knowledge/app-engineering.md](knowledge/app-engineering.md),
and [knowledge/fast-quality-no-device.md](knowledge/fast-quality-no-device.md)
(quality proven in CI without device tests, fast builds, and the next-chat
prompt printed in chat at every phase end). Design UI on the web after the
comparator handoff: [knowledge/ui-reference-site.md](knowledge/ui-reference-site.md)
(workflow + approval gate) with stacks from
[knowledge/web-ui-references.md](knowledge/web-ui-references.md). Verify live
Play and AdMob requirements before each release; policies change.
Prose outside `templates/`: CC BY 4.0; `templates/`, `webplaybook/templates/`,
`website/` code, and AppFlow-native plugins: MIT (see [LICENSE](LICENSE)).
Review quarterly; see [MAINTENANCE.md](MAINTENANCE.md) for upkeep.
