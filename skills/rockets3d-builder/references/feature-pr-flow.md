# Feature PR Flow

Use this for project capabilities, shared UI, shared primitives, validation rules, scripts, or built-in model infrastructure.

Examples:

- Add a two-rocket comparison view.
- Add model filters, timelines, or export tools.
- Change the common camera, label, lighting, or scene behavior.
- Add a new primitive used by many profiles.
- Change validation, local model loading, or contribution rules.

## Workflow

1. Inspect current entry points before editing.
2. Keep the change in tracked source files, not `src/local-models/**`.
3. Preserve existing model quality and behavior unless the user explicitly asks for redesign.
4. Run `npm run lint`, `npm run rocket:check`, and `npm run build`.
5. Browser-check the affected views.
6. If publishing, create a branch, commit only intended source/docs/config files, and open a PR.

## PR description

Include:

- User-facing capability added or changed.
- Main implementation areas.
- Validation commands.
- Browser views checked.
- Known limitations or follow-up work.
