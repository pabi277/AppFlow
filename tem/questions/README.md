# Arena website capability Q&A archive

This folder is the detailed record of the user's questions and the checks/results discussed in this conversation. It separates verified observations from claims pasted from other chats and from capabilities that are only documented in a connector schema.

## Topic files

- [Conversation history](conversation-history.md) — chronological questions, actions, and outcomes.
- [Website creation, languages, and previews](website-capabilities.md) — what can be authored, run, tested, or previewed in this sandbox versus other reported chats.
- [KaajBondhu / PHP runbook status](kaajbondhu-runbook-status.md) — the provided architecture and QA plan, what was attempted here, and exact blockers.
- [GitHub repositories and test inventory](repository-tests-inventory.md) — all visible non-fork repos under the two named accounts, tests/docs scope, tools, and exclusions.
- [Connector inventory](connector-inventory.md) — enabled apps and the operation categories exposed by their tools; no real resources were changed.
- [Reusable website audit prompt](website-capability-audit-prompt.md) — copyable fresh-chat procedure with unique batch markers.

## Evidence rules used here

- **Installed** does not mean tested; **listed** does not mean exercised on an account resource.
- A successful local HTTP response does not by itself prove Arena surfaced a preview.
- A surfaced live preview does not prove browser automation or screenshot capability.
- Code the agent can generate is not necessarily executable in the current runtime.
- Outputs pasted from other chats remain labeled as reports from those chats, not verified facts about this active session.
- Test commands and recorded PASS counts found in documentation are inventories only. Test suites were not run unless explicitly stated.

The current checkout is `/home/user/AppFlow` on `arena/0f7e913a-appflow`. The notes are uncommitted, and no code project files are changed by this documentation archive.
