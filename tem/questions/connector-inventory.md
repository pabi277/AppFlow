# Enabled connector inventory (tool descriptions only)

The connected-app notice in this conversation says these are enabled: Figma, Gmail, Google Docs, Google Drive, Google Sheets, Google Slides, Linear, Notion, and Vercel. Tool schemas/descriptions were inventoried earlier in the audit. This page describes operation categories; it does **not** claim that every action works for every account/resource. No connected-app resource was read or modified during this website investigation.

| Connector | Documented tool surface | Side-effect categories (not used in this audit) |
|---|---|---|
| **Figma** | Inspect file metadata, document/node tree, node details, versions, comments, team/project libraries and development resources; export selected nodes; manage comments/reactions/webhooks. | Creating comments/reactions or webhooks changes the Figma workspace. |
| **Gmail** | Search/read email and threads, inspect attachments, manage labels, create/edit drafts, send/forward messages, trash/restore messages. | Sending mail, changing labels, trashing/restoring mail. |
| **Google Docs** | Read/create/edit docs, text and formatting, tabs, tables, images, and document structure/comment-related functions. | Creating/editing documents and comments. |
| **Google Drive** | Search/list/read/download/export/upload/copy files; inspect/manage drives, comments, permissions/sharing, trash/restore. | Uploading/copying, permission changes, trash/restore/delete actions. |
| **Google Sheets** | Search/list spreadsheets, read/write cells, formulas, formatting, validation, sheets, filters, tables, charts, comments. | Writing cells, changing structure/format, deleting rows/sheets. |
| **Google Slides** | Read/edit presentations and slides; manipulate text, shapes, tables, images, charts, video, formatting, and page structure. | Editing or deleting presentation contents. |
| **Linear** | Search/read/create/update issues, projects, cycles, labels, users, comments, docs, relations and workflow state. | Creating/updating/deleting work items or changing status. |
| **Notion** | Search/read pages, databases/data sources and blocks; create/edit pages, database schemas, comments, and block content. | Creating/editing/archiving/deleting workspace content. |
| **Vercel** | List/manage projects and deployments; inspect status/details/logs; manage domains, environment variables, teams, flags, and webhooks; deployment operations are exposed. | Creating/deleting/pausing deployments and changing domains, secrets/environment variables, teams, or webhooks. |

## Website-related takeaways

- Vercel can be relevant to website hosting, but a listed deployment tool is not an instruction to deploy. No deployment was made.
- Figma can provide design inspection and exported visual assets, but no design file was read in the audit.
- Google Drive can store/download user-authorized files; no files were accessed in the audit.
- Gmail send/forward tools are documented but were not used.
- A connector schema indicates a tool surface, not confirmed access to all resources, permissions, or operations in the account.

The GitHub connector lookup in the earlier environment audit returned `unsupported`. This is separate from local `git`/`gh` CLI availability; the CLI should not be described as a GitHub connector.
