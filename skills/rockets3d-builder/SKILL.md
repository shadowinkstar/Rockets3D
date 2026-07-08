---
name: rockets3d-builder
description: Build, run, extend, and validate the Rockets3D React/Three.js rocket model workbench. Use when Codex needs to start or preview Rockets3D, create flexible local TS/TSX rocket models, add or refine built-in rocket models, implement project features such as rocket comparison views, validate model data/visual profiles, or prepare a model or feature contribution through a GitHub pull request workflow.
---

# Rockets3D Builder

Use this skill to work on the Rockets3D repository as an agent-operated rocket model workbench.

## Choose the workflow

- For a user's private or exploratory rocket model, read `references/local-model-flow.md`. Write only under ignored local model paths.
- For project capabilities or UI behavior, read `references/feature-pr-flow.md`. Treat the work as source changes that require validation and a PR.
- For a user who wants to share a model with the project, read `references/contribution-flow.md`. Promote the local model only after validation.
- For model fields, TS/TSX profile contracts, source rules, and real-vs-concept labeling, read `references/model-contract.md`.
- Before declaring work complete, read `references/validation.md` and run the relevant checks.

## Hard boundaries

- Do not put ordinary generated user models into git-tracked source.
- Do not run `git add` for `src/local-models/**` or `.rockets3d-runs/**`.
- Do not add a real rocket to the built-in library without public sources.
- Do not present a fictional or speculative vehicle as a real rocket.
- Keep hand-written TSX profiles available for high-quality shapes; do not force complex models into a low-fidelity data format.
