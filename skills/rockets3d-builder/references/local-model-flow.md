# Local Model Flow

Use this by default for any request to add, generate, draft, preview, or inspect
a rocket model. This includes real rockets unless the user explicitly asks to
make the model built-in, contribute it upstream, or prepare a PR.

## Rules

- Write local models under `src/local-models/<model-id>/`.
- Keep the directory ignored by git. Do not stage or commit local model files.
- Do not edit `src/data/rockets.ts`, `src/rocket-model/profiles/**`,
  `src/rocket-model/profile-registry.tsx`, `src/types.ts`, or README model lists
  for ordinary model-add requests.
- Prefer TS/TSX over JSON so the model can use types, constants, and custom geometry.
- Use `model.ts` for metadata and `profile.tsx` for high-fidelity geometry.
- If the user does not need a custom shape yet, omit `profile.tsx`; Rockets3D will render a generic fallback from stats.

## Ask the user

Collect the minimum needed information before writing a model:

- Real rocket, concept rocket, or fictional rocket.
- Name, manufacturer/owner, status, and mission role.
- Height, diameter, serial stages, booster count, propellant, engine layout, and approximate LEO payload.
- Visible features: fairing, boosters, grid fins, landing legs, escape tower, paint bands, logos, unusual structure.
- Desired fidelity: quick preview or custom TSX geometry.
- Sources for real rockets. For fictional models, ask for design intent instead.

## File shape

`model.ts` should export a local rocket definition:

```ts
import type { LocalRocketDefinition } from '../../rocket-model/local-model-types'

const rocket = {
  id: 'my-reusable-heavy',
  name: 'My Reusable Heavy',
  manufacturer: 'Local Concept',
  origin: 'local-generated',
  visualProfile: 'my-reusable-heavy',
  // fill the normal RocketDefinition fields
} satisfies LocalRocketDefinition

export default rocket
```

`profile.tsx` is optional and may use the same primitives as built-in models:

```tsx
import type { LocalRocketProfileComponent } from '../../rocket-model/local-model-types'
import { CylinderPart, EngineCluster, white } from '../../rocket-model/primitives'

export const Profile: LocalRocketProfileComponent = ({ ctx }) => (
  <>
    <CylinderPart center={24} color={white} ctx={ctx} height={48} partId="core" radius={2.5} />
    <EngineCluster center={-0.2} ctx={ctx} layout="nine" partId="engines" radius={0.42} ringRadius={1.25} />
  </>
)
```

## Finish

Run `npm run rocket:check`, then `npm run build`. Use browser preview when the user cares about the visual result.
