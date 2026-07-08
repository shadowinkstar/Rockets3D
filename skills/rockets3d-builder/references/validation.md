# Validation

Use the smallest validation set that covers the change, but do not skip model checks.

## Commands

- `npm run lint`
- `npm run rocket:check`
- `npm run build`
- `npm run qa` for the full local gate.

## Browser checks

For model work, check:

- Single rocket inspect view.
- Lineup view.
- Part selection and hover highlighting.
- Exploded view.
- Livery/structure toggle.
- Local model origin label if the model is generated locally.

For feature work, check the changed workflow plus one unchanged built-in model.

## Git checks

Before committing or opening a PR:

- Run `git status --short`.
- Ensure `src/local-models/**` and `.rockets3d-runs/**` are not staged.
- Stage only source/docs/config files intended for the feature or contribution.
- Audit `git diff --cached --name-only` before committing.
