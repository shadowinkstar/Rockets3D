# Contribution Flow

Use this when a user wants to share a local model or make it part of Rockets3D's built-in library.

## Promotion checklist

1. Confirm the model is intended for contribution.
2. Confirm whether it is real, concept, or fictional.
3. For real rockets, require public sources for dimensions, configuration, and status.
4. For concept or fictional rockets, label it clearly and avoid implying official reality.
5. Run `npm run rocket:check` and `npm run build` before moving files into tracked source.

## Migration

- Move metadata into the built-in data source.
- Move high-fidelity geometry into a tracked profile file.
- Register the profile in the profile registry.
- Keep any temporary `src/local-models/<id>/` files out of the commit.
- Add or update README model lists only for built-in models.

## PR requirements

The PR must include:

- Model name and origin classification.
- Sources or concept-design explanation.
- Modeling approximations.
- Validation commands and results.
- Browser views checked: inspect, lineup, part highlight, exploded view, livery/structure toggle.
