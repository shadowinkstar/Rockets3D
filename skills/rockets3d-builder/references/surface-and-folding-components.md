# Surface Livery And Folding Components

Use this reference for high-fidelity exterior work: fairings, paint/wordmarks, grid fins, recovery hooks, landing legs, and other deployable hardware.

## Work From Evidence First

1. Find at least one readable source image for the exact vehicle and configuration.
2. Write down what is actually visible: text, colors, axial position, azimuth, hardware count, deployed/stowed pose, and any uncertainty.
3. Do not turn an ambiguous image into a precise marking. Omit or label the approximation instead.
4. For wordmarks, zoom the source and verify every character before drawing it. Do not substitute a plausible-sounding label.

## Surface Construction

### Rounded fairings

- Use a lathed profile for a rounded cone or ogive. Start from the measured/fitted cylindrical shoulder and preserve a predominantly conical silhouette when the reference is cone-like.
- Do not use a half-ellipse merely because it is smooth: at a short height-to-radius ratio it becomes a spherical cap.
- Keep a visible cylindrical section when the reference has one. Confirm the silhouette from a side view before refining paint.

### Cylindrical livery and text

- Never place a large livery canvas on a flat plane floating over a cylindrical body.
- Build an open-ended cylinder segment with the correct `thetaStart` and `thetaLength`; apply a `CanvasTexture` to its native UVs. Offset the radius only enough to avoid z-fighting.
- Match texture aspect ratio to `arcLength / axialHeight`; otherwise logos and text stretch even though they technically conform to the cylinder.
- Split independent markings into independent curved decals. Keep a white/transparent canvas outside the confirmed marking rather than inventing a full color band.
- Use source colors literally. A color inversion is a factual error, not a stylistic alternative.

### Canonical curved-decal skeleton

Use one curved decal per independently verified marking. This keeps the geometry, source image, and interaction identity explicit:

```tsx
<CylindricalDecal
  angle={azimuth}
  center={axialCenter}
  ctx={ctx}
  height={axialHeight}
  partId="second-stage-dragon"
  radius={bodyRadius + 0.03}
  texture={markingTexture}
  thetaLength={arcRadians}
/>
```

Before rendering, compare `arcRadians * bodyRadius / axialHeight` with the texture's width/height ratio. They should be close; otherwise adjust the arc or canvas dimensions before changing the artwork scale.

## Local Coordinate Contract For Folding Hardware

At one mounting azimuth, define local axes before coding:

| Local axis | Meaning |
| --- | --- |
| `+X` | Radially outward from the cylindrical body |
| `+Y` | Axially upward / toward the rocket nose |
| `+Z` | Circumferential tangent at the mounting point |

Place a parent group at the cylindrical mount and rotate it only to the required azimuth. Put the moving hardware in a nested group. Animate only the nested group around the declared local hinge axis.

This separation prevents a common error: using the rocket's global/axial rotation to fold a component that should rotate around a local tangential hinge.

## Grid Fins And Hooks

### Grid fin geometry

- Model a grid fin as an actual open lattice: outer frame plus two crossed diagonal bar families forming diamond cells when the reference shows a diamond grid. Do not use a solid plate, comb, or a few parallel strips.
- Build each bar from thin boxes or equivalent members; all members must share the grid-fin `partId` so hover, click, and dimming work consistently.
- For the validated horizontal-grid configuration, place the deployed lattice in local `X-Z`; the radial edge extends along `+X` and the cells span the circumferential `Z` direction.

### Tangential-axis folding

- If the hinge runs around the cylinder, it is local `Z`.
- In the validated Rockets3D configuration, rotate the nested group around local `+Z`. A positive quarter-turn maps the radial outer edge (`+X`) toward the nose (`+Y`), producing the required upward stow against the cylindrical surface.
- Keep the azimuth placement on the outer group. Do not animate its `Y` rotation: that spins the component around the rocket instead of folding it.
- Use `useFrame` plus `MathUtils.damp` for the visible transition. Click selection can be the toggle when the part already owns selection behavior: selected means stowed, deselected means deployed.

### Canonical placement-and-hinge skeleton

Keep azimuth placement and folding on different groups. The following hierarchy is the required pattern for hardware that folds upward around a tangential (`Z`) hinge:

```tsx
const hingeRef = useRef<Group>(null)

useFrame((_, delta) => {
  const target = isStowed ? Math.PI / 2 : 0
  hingeRef.current!.rotation.z = MathUtils.damp(
    hingeRef.current!.rotation.z,
    target,
    9,
    delta,
  )
})

return (
  <group position={radial(azimuth, bodyRadius, axialCenter)} rotation={[0, -azimuth, 0]}>
    <group ref={hingeRef}>{/* deployed grid or hook lives in local X-Z */}</group>
  </group>
)
```

With deployed hardware in local `X-Z`, the `rotation.z` quarter-turn carries the outward `+X` edge toward `+Y` (the nose). Do not replace it with `rotation.y`: that changes the mounting azimuth rather than the folded pose.

### Diamond-grid member skeleton

Make lattice topology from members, not a textured plate. For each diagonal, calculate its local `X-Z` midpoint and orient a thin bar within that plane:

```tsx
const dx = endX - startX
const dz = endZ - startZ

<BoxPart
  position={[(startX + endX) / 2, 0, (startZ + endZ) / 2]}
  rotation={[0, -Math.atan2(dz, dx), 0]}
  size={[Math.hypot(dx, dz), barDepth, barWidth]}
/>
```

Use two crossing diagonal families plus an outer frame to form the diamond cells. The bars must be open enough for the background to be visible through the lattice.

### Recovery hooks and landing legs

- Build a recovery hook from a mount, a sufficiently long arm, and a curved capture end. Put the same nested folding transform around the whole assembly.
- Treat a landing leg the same way: identify its hinge direction and target stowed direction first, then model the leg geometry. Reuse the outer-placement/nested-hinge pattern; do not rotate the entire rocket-side placement group.
- For interleaved hardware, declare angular sets separately. Example: four grid fins at `0, 90, 180, 270` degrees and four hooks offset by `45` degrees. Never derive both from one shared angle list unless the source proves they align.

## Correcting A Wrong Interpretation

When a rendered component is wrong, diagnose the transform rather than repeatedly changing dimensions:

1. State the intended deployed plane, hinge axis, and stowed direction using the local axes above.
2. Compare them with the existing parent/child group hierarchy and Euler axis actually being animated.
3. Move azimuth placement to an outer group and hinge motion to an inner group when they are conflated.
4. Rebuild the lattice or hook shape if the topology is wrong; changing scale cannot turn strips into a grid.
5. Validate deployed and folded poses from at least two rotated inspect views, then click each part twice to verify both transitions.

## Verification Gate

- Run `npm run qa`.
- In the app, inspect livery with the livery toggle on and off; check that it hugs the cylinder without floating or stretching.
- Check the folded and deployed states for every interactive exterior assembly.
- Check the exploded view after the normal pose works.
- Keep the source URL and a concise note about any remaining approximation in the rocket metadata or task handoff.
