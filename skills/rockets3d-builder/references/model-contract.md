# Model Contract

Rockets3D has two model categories.

## Built-in models

Built-in models are git-tracked and must be reviewed. They use `RocketDefinition` plus a registered visual profile.

Required guarantees:

- `id` is unique.
- `defaultPartId` exists in `parts`.
- `visualProfile` is registered.
- Real rockets include public sources.
- Parts include label, category, description, and facts.

## Local models

Local models live under `src/local-models/<id>/` and are ignored by git.

Allowed files:

- `model.ts`: metadata and parts.
- `profile.tsx`: optional custom geometry.
- `notes.md`: modeling notes, approximations, and user intent.

`model.ts` may omit `visualProfile`; the folder id becomes the profile key. If no matching `profile.tsx` exists, the app renders a generic fallback from stats.

## Origins

Use these values:

- `built-in`: reviewed source model.
- `local-generated`: user-generated local model, not for git.
- `community-candidate`: model being prepared for contribution.

## Geometry

Prefer custom TSX for visual quality. Use primitives from `src/rocket-model/primitives.tsx`:

- `CylinderPart`
- `ConePart`
- `OgivePart`
- `CylindricalDecal`
- `RadialPanel`
- `RingBands`
- `EngineCluster`
- `FoldedLandingLeg`
- `Nozzle`

Keep `partId` values aligned with `parts`. A clickable or highlightable component should use the same `partId` as its metadata entry.

For livery that must conform to an airframe, use `CylindricalDecal` or an equivalent UV-mapped curved segment rather than a flat plane. For compound exterior hardware, compose a dedicated TSX component from primitives instead of flattening it into a generic panel.
