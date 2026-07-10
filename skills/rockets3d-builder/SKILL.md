---
name: rockets3d-builder
description: Build, run, extend, and validate the Rockets3D React/Three.js rocket model workbench. Use when Codex needs to start or preview Rockets3D, create flexible local TS/TSX rocket models, add or refine built-in rocket models, implement project features such as rocket comparison views, validate model data/visual profiles, or prepare a model or feature contribution through a GitHub pull request workflow.
---

# Rockets3D Builder

Use this skill to work on the Rockets3D repository as an agent-operated rocket model workbench.

## Choose the workflow

- Default to `references/local-model-flow.md` for any request to add, generate,
  draft, preview, or inspect a rocket model.
- For a user's private or exploratory rocket model, read `references/local-model-flow.md`. Write only under ignored local model paths.
- For project capabilities or UI behavior, read `references/feature-pr-flow.md`. Treat the work as source changes that require validation and a PR.
- For a user who explicitly wants to share a model with the project, add it to
  the built-in library, or prepare a PR for the model, read
  `references/contribution-flow.md`. Promote the local model only after
  validation.
- For model fields, TS/TSX profile contracts, source rules, and real-vs-concept labeling, read `references/model-contract.md`.
- For a real-vehicle livery, a rounded fairing, a grid fin, a recovery hook, a landing leg, or any other foldable exterior hardware, read `references/surface-and-folding-components.md` before writing geometry.
- Before declaring work complete, read `references/validation.md` and run the relevant checks.

## Hard boundaries

- Do not put ordinary generated user models into git-tracked source.
- Do not put a model into git-tracked built-in sources unless the user explicitly
  asks for an upstream contribution, built-in model, or PR.
- Do not run `git add` for `src/local-models/**` or `.rockets3d-runs/**`.
- Do not add a real rocket to the built-in library without public sources.
- Do not present a fictional or speculative vehicle as a real rocket.
- Keep hand-written TSX profiles available for high-quality shapes; do not force complex models into a low-fidelity data format.
- Do not infer markings, colors, hardware orientation, or hinge axes from a vague thumbnail. Use a readable source image, record the observed pose, and model only what the image supports.
