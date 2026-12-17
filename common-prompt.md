# common-prompt.md — pick your path (start here)

Three products, three prompts. Choose the file for what you want to build,
then paste **that file** as the first message of a brand-new chat — once per
project.

| I want to… | Paste this | You get |
|---|---|---|
| 📱 Build a **native Android app** from scratch | [common-prompt-app.md](common-prompt-app.md) | Plan chat → gate → same connected repo → Kotlin + Compose starter (`templates/native-android/`) → one APK per phase |
| 🌐 Build a **website** from scratch | [common-prompt-web.md](common-prompt-web.md) | Plan chat → gate → same connected repo → live site, preview URL every phase, launch checklist |
| 🔁 Turn a **website into an app** — yours already exists, or you'll build it next | [common-prompt-web-to-app.md](common-prompt-web-to-app.md) | Site assessment → **you pick PWA or native with evidence** → conversion plan → installable result (store gates stay yours) |

Prepare once, for all three:

1. Replace `<SHA>` with this playbook's pinned full commit SHA (40 chars) —
   released SHAs live in [CHANGELOG.md](CHANGELOG.md).
2. Fill `[MY CONTEXT]` — interests, experience, audience, time, anything
   already decided. Better context = better research = fewer questions.
3. The path-specific placeholder (`[AREA, IF ANY]`, `[SITE IDEA, IF ANY]`,
   or `[SITE URL]`) is explained at the top of each file.

Every path is plan-only first: research, the plan file set, one exit gate —
**nothing is created until you answer the gate.** After bootstrap each
project lives from the connected repo's files and never needs these prompts
again.
